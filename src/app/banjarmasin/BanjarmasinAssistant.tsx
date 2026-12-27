"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CarFront,
  Maximize2,
  MessageCircle,
  Minus,
  RotateCcw,
  Send,
  UserRound,
  X,
} from "lucide-react";
import {
  type BanjarmasinVehicle,
} from "./banjarmasin-assistant";
import {
  conversationTurnSchema,
  createInitialConversationState,
  isMeaningfulRentalSummary,
  parseConversationSnapshot,
  type ConversationMessage,
  type ConversationState,
} from "./banjarmasin-conversation-state";
import { createBanjarmasinConversationLeadMessage } from "./banjarmasin-lead";
import { formatRentalDate } from "./banjarmasin-date";
import { createBanjarmasinBookingUrl } from "./banjarmasin-links";
import styles from "./banjarmasin.module.css";

const conversationStorageKey = "vicky-rentcar-banjarmasin-conversation-v1";

const initialMessage: ConversationMessage = {
  id: 0,
  role: "assistant",
  text: "Selamat datang! Saya bisa membantu mencari informasi lokal Banjarmasin yang bersumber atau mencatat kebutuhan rental. Harga dan ketersediaan armada perlu dikonfirmasi admin.",
};

const vehicleNames = {
  TOYOTA_AVANZA: "Toyota Avanza",
  INNOVA_REBORN: "Innova Reborn",
  HIACE_PREMIO: "Hiace Premio",
} as const;

const suggestions = [
  "Cari kuliner Banjar",
  "Butuh mobil untuk 6 orang",
  "Antar jemput Bandara Syamsudin Noor",
  "Apa persyaratan sewa lepas kunci?",
];

export default function BanjarmasinAssistant() {
  const [messages, setMessages] = useState<ConversationMessage[]>([initialMessage]);
  const [conversationState, setConversationState] = useState<ConversationState>(
    () =>
      createInitialConversationState("00000000-0000-4000-8000-000000000000"),
  );
  const [isRestored, setIsRestored] = useState(false);
  const [storageNotice, setStorageNotice] = useState("");
  const [recommendations, setRecommendations] = useState<BanjarmasinVehicle[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const messageSequence = useRef(1);
  const messageEndRef = useRef<HTMLDivElement>(null);
  const conversationStateRef = useRef(conversationState);

  useEffect(() => {
    let restored = false;
    let notice = "";
    try {
      const saved = window.sessionStorage.getItem(conversationStorageKey);
      if (saved) {
        let candidate: unknown;
        try {
          candidate = JSON.parse(saved);
        } catch {
          notice = "Sesi sebelumnya tidak dapat dibaca; percakapan baru dimulai.";
        }
        if (candidate !== undefined) {
          const parsed = parseConversationSnapshot(candidate);
          if (parsed.success) {
            const snapshot = parsed.data;
            conversationStateRef.current = snapshot.state;
            setConversationState(snapshot.state);
            setMessages(snapshot.messages);
            messageSequence.current =
              Math.max(0, ...snapshot.messages.map((message) => message.id)) + 1;
            restored = true;
          } else {
            notice = "Sesi sebelumnya tidak valid; percakapan baru dimulai.";
          }
        }
      }
    } catch (error) {
      console.error("Unable to restore the Banjarmasin assistant session.", error);
      notice = "Penyimpanan sesi tidak tersedia; percakapan ini hanya sementara.";
    }

    if (!restored) {
      const freshState = createInitialConversationState(
        window.crypto.randomUUID(),
      );
      conversationStateRef.current = freshState;
      setConversationState(freshState);
      setMessages([initialMessage]);
      messageSequence.current = 1;
    }
    setStorageNotice(notice);
    setIsRestored(true);
  }, []);

  useEffect(() => {
    if (!isRestored) return;
    try {
      window.sessionStorage.setItem(
        conversationStorageKey,
        JSON.stringify({
          state: conversationState,
          messages: messages.slice(-200),
        }),
      );
    } catch (error) {
      console.error("Unable to persist the Banjarmasin assistant session.", error);
      setStorageNotice("Percakapan ini tidak dapat disimpan di sesi browser.");
    }
  }, [conversationState, isRestored, messages]);

  useEffect(() => {
    messageEndRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages, isTyping]);

  useEffect(() => {
    const openAssistant = () => {
      setIsOpen(true);
      setIsMinimized(false);
    };
    window.addEventListener("banjarmasin-ai-open", openAssistant);
    return () => window.removeEventListener("banjarmasin-ai-open", openAssistant);
  }, []);

  useEffect(() => {
    const viewport = window.visualViewport;
    if (!viewport) return;

    const updateViewportSize = () => {
      document.documentElement.style.setProperty(
        "--banjarmasin-assistant-viewport-height",
        `${viewport.height}px`,
      );
      document.documentElement.style.setProperty(
        "--banjarmasin-assistant-bottom-gap",
        `${Math.max(0, window.innerHeight - viewport.offsetTop - viewport.height)}px`,
      );
    };
    updateViewportSize();
    viewport.addEventListener("resize", updateViewportSize);
    viewport.addEventListener("scroll", updateViewportSize);
    return () => {
      viewport.removeEventListener("resize", updateViewportSize);
      viewport.removeEventListener("scroll", updateViewportSize);
      document.documentElement.style.removeProperty(
        "--banjarmasin-assistant-viewport-height",
      );
      document.documentElement.style.removeProperty(
        "--banjarmasin-assistant-bottom-gap",
      );
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
        setIsMinimized(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  const sendMessage = async (rawMessage: string) => {
    const text = rawMessage.trim();
    if (!text || isTyping || !isRestored) return;

    const userMessage: ConversationMessage = {
      id: messageSequence.current++,
      role: "user",
      text,
    };
    setMessages((current) => [...current, userMessage]);
    setInput("");
    setIsTyping(true);

    try {
      const response = await fetch("/api/banjarmasin-assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          state: conversationStateRef.current,
        }),
      });
      let payload: unknown;
      try {
        payload = await response.json();
      } catch {
        throw new Error("Respons server tidak dapat dibaca.");
      }
      if (!response.ok) {
        const errorMessage =
          typeof payload === "object" &&
          payload !== null &&
          "error" in payload &&
          typeof payload.error === "string"
            ? payload.error
            : "Permintaan tidak berhasil diproses.";
        throw new Error(errorMessage);
      }
      const parsed = conversationTurnSchema.safeParse(payload);
      if (!parsed.success) {
        throw new Error("Respons asisten tidak sesuai format.");
      }
      const result = parsed.data;
      conversationStateRef.current = result.state;
      setConversationState(result.state);
      setRecommendations(result.reply.recommendations);
      setMessages((current) => [
        ...current,
        {
          id: messageSequence.current++,
          role: "assistant",
          text: result.reply.text,
          sources: result.reply.sources,
        },
      ]);
    } catch (error) {
      console.error("Unable to process the Banjarmasin assistant message.", error);
      setMessages((current) => [
        ...current,
        {
          id: messageSequence.current++,
          role: "assistant",
          text: "Maaf, pesan belum dapat diproses. Informasi yang sudah dicatat tetap terbuka di sesi ini; silakan coba lagi.",
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const submitMessage = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    sendMessage(input);
  };

  const clearConversation = () => {
    const freshState = createInitialConversationState(
      window.crypto.randomUUID(),
    );
    conversationStateRef.current = freshState;
    setConversationState(freshState);
    setMessages([initialMessage]);
    setRecommendations([]);
    setInput("");
    setIsTyping(false);
    messageSequence.current = 1;
  };

  const leadUrl = createBanjarmasinBookingUrl(
    createBanjarmasinConversationLeadMessage(conversationState),
  );
  const hasLeadDetails =
    conversationState.humanRequested ||
    isMeaningfulRentalSummary(conversationState.slots);

  return (
    <div className={styles.assistantWidget} id="ai-rental">
      {!isOpen && (
        <button
          className={styles.assistantLauncher}
          type="button"
          onClick={() => setIsOpen(true)}
          aria-expanded={false}
          aria-controls="banjarmasin-ai-panel"
        >
          <span className={styles.launcherIcon}>
            <MessageCircle size={19} aria-hidden="true" />
          </span>
          <span>
            <strong>Vicky Rentcar AI</strong>
            <small>Info lokal &amp; rental</small>
          </span>
        </button>
      )}

      {isOpen && (
        <section
          className={`${styles.assistantPanel} ${
            isMinimized ? styles.assistantPanelMinimized : ""
          }`}
          id="banjarmasin-ai-panel"
          aria-labelledby="assistant-title"
          aria-modal="false"
          role="dialog"
        >
          <header className={styles.assistantHeader}>
            <div className={styles.assistantIdentity}>
              <span className={styles.assistantAvatar}>
                <CarFront size={19} aria-hidden="true" />
              </span>
              <div>
                <strong id="assistant-title">VICKY RENTCAR AI</strong>
                <span><i /> Asisten Banjarmasin</span>
              </div>
            </div>
            <div className={styles.assistantControls}>
              <button
                className={styles.assistantControl}
                type="button"
                onClick={() => setIsMinimized((minimized) => !minimized)}
                aria-label={isMinimized ? "Perbesar panel chat" : "Minimalkan panel chat"}
                title={isMinimized ? "Perbesar" : "Minimalkan"}
              >
                {isMinimized ? (
                  <Maximize2 size={16} aria-hidden="true" />
                ) : (
                  <Minus size={17} aria-hidden="true" />
                )}
              </button>
              <button
                className={`${styles.assistantControl} ${styles.assistantClose}`}
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  setIsMinimized(false);
                }}
                aria-label="Tutup chat"
                title="Tutup"
              >
                <X size={17} aria-hidden="true" />
              </button>
            </div>
          </header>

          {!isMinimized && (
            <>
              <div className={styles.assistantBody}>
                <div className={styles.messageList} aria-live="polite">
                  {messages.map((message) => (
                    <div
                      className={`${styles.chatMessage} ${
                        message.role === "user" ? styles.userMessage : ""
                      }`}
                      key={message.id}
                    >
                      <span className={styles.messageAvatar}>
                        {message.role === "assistant" ? (
                          <Bot size={15} aria-hidden="true" />
                        ) : (
                          <UserRound size={15} aria-hidden="true" />
                        )}
                      </span>
                      <div className={styles.assistantMessageContent}>
                        <p>{message.text}</p>
                        {message.sources && message.sources.length > 0 && (
                          <div className={styles.assistantMessageSources}>
                            <span>Sumber (diperiksa):</span>
                            {message.sources.map((source) => (
                              <a
                                href={source.url}
                                key={source.url}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                {source.title} · {source.checkedAt}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                  {isTyping && (
                    <div
                      className={styles.typingIndicator}
                      role="status"
                      aria-label="Asisten sedang menulis"
                    >
                      <span /><span /><span />
                    </div>
                  )}
                  <div ref={messageEndRef} />
                </div>

                {recommendations.length > 0 && (
                  <div className={styles.assistantRecommendations}>
                    <div className={styles.recommendationTitle}>
                      <CarFront size={16} aria-hidden="true" />
                      <span>Pilihan sesuai kapasitas</span>
                    </div>
                    <div className={styles.recommendationList}>
                      {recommendations.map((vehicle) => (
                        <span key={vehicle.name}>
                          <strong>{vehicle.name}</strong>
                          <small>{vehicle.capacityLabel}</small>
                        </span>
                      ))}
                    </div>
                    <small className={styles.recommendationDisclaimer}>
                      Ketersediaan dikonfirmasi oleh admin.
                    </small>
                  </div>
                )}

                {hasLeadDetails && (
                  <div className={styles.leadSummary}>
                    <div>
                      <strong>Ringkasan kebutuhan</strong>
                      <span>
                        {[
                          conversationState.slots.vehicleModel
                            ? vehicleNames[conversationState.slots.vehicleModel]
                            : null,
                          conversationState.slots.passengerCount &&
                            `${conversationState.slots.passengerCount} penumpang`,
                          conversationState.slots.serviceType,
                          conversationState.slots.rentalDate
                            ? formatRentalDate(conversationState.slots.rentalDate)
                            : null,
                          conversationState.slots.destination,
                        ]
                          .filter(Boolean)
                          .join(" · ") || "Detail percakapan"}
                      </span>
                    </div>
                    <a href={leadUrl} target="_blank" rel="noopener noreferrer">
                      WhatsApp admin <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  </div>
                )}

                {messages.length === 1 && (
                  <div className={styles.suggestedQuestions} aria-label="Pertanyaan saran">
                    {suggestions.map((suggestion) => (
                      <button
                        type="button"
                        key={suggestion}
                        onClick={() => sendMessage(suggestion)}
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <form className={styles.assistantForm} onSubmit={submitMessage}>
                <label className={styles.visuallyHidden} htmlFor="banjarmasin-ai-input">
                  Tulis pertanyaan atau kebutuhan perjalanan
                </label>
                <input
                  id="banjarmasin-ai-input"
                  maxLength={500}
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  placeholder="Tulis kebutuhan lokal atau rental, mis. Hiace untuk 6 orang..."
                  disabled={isTyping || !isRestored}
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping || !isRestored}
                  aria-label="Kirim pesan"
                >
                  <Send size={16} aria-hidden="true" />
                </button>
              </form>
              <div className={styles.assistantFooter}>
                <span>
                  {storageNotice ||
                    "Tanpa harga perkiraan · Konfirmasi ketersediaan ke admin"}
                </span>
                <button
                  className={styles.assistantReset}
                  type="button"
                  onClick={clearConversation}
                  disabled={isTyping}
                >
                  <RotateCcw size={12} aria-hidden="true" />
                  Mulai baru
                </button>
              </div>
            </>
          )}
        </section>
      )}
    </div>
  );
}
