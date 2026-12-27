import { z } from "zod";
import { KnowledgeItemSchema } from "@/data/knowledge/types";
import { rentalDateValueSchema } from "./banjarmasin-date";

export const conversationTopicSchema = z.enum([
  "rental",
  "food",
  "restaurant",
  "hotel",
  "tourism",
  "local",
  "other",
]);

export const pendingSlotSchema = z.enum([
  "vehicleModel",
  "rentalDate",
  "rentalDuration",
  "pickupLocation",
  "destination",
  "passengerCount",
  "serviceType",
]);

export const vehicleModelSchema = z.enum([
  "TOYOTA_AVANZA",
  "INNOVA_REBORN",
  "HIACE_PREMIO",
]);

export const rentalSlotsSchema = z.object({
  vehicleModel: vehicleModelSchema.nullable(),
  passengerCount: z.number().int().min(1).max(99).nullable(),
  rentalDate: rentalDateValueSchema.nullable(),
  rentalDuration: z.string().max(80).nullable(),
  pickupTime: z.string().max(40).nullable(),
  pickupLocation: z.string().max(120).nullable(),
  destination: z.string().max(120).nullable(),
  serviceType: z.enum(["dengan sopir", "lepas kunci"]).nullable(),
});

export const conversationResultRefSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("vehicle"),
    id: z.string().max(100),
  }),
  z.object({
    type: z.literal("knowledge"),
    id: z.string().max(100),
  }),
]);

export const conversationStateSchema = z.object({
  version: z.literal(1),
  conversationId: z.string().uuid(),
  currentTopic: conversationTopicSchema.nullable(),
  activeIntent: z.string().max(64).nullable(),
  pendingSlot: pendingSlotSchema.nullable(),
  lastAssistantQuestion: z.string().max(500).nullable(),
  lastResults: z.array(conversationResultRefSchema).max(10),
  rentalFlowActive: z.boolean(),
  humanRequested: z.boolean(),
  slots: rentalSlotsSchema,
});

export const conversationMessageSchema = z.object({
  id: z.number().int().nonnegative(),
  role: z.enum(["assistant", "user"]),
  text: z.string().max(6000),
  sources: z
    .array(
      z.object({
        title: z.string().max(300),
        url: z.string().url(),
        checkedAt: z.string().max(40),
      }),
    )
    .max(20)
    .optional(),
});

export const conversationSnapshotSchema = z.object({
  state: conversationStateSchema,
  messages: z.array(conversationMessageSchema).max(200),
});

export const conversationRequestSchema = z.object({
  message: z.string().trim().min(1).max(500),
  state: conversationStateSchema,
});

export const conversationTurnSchema = z.object({
  state: conversationStateSchema,
  reply: z.object({
    text: z.string().max(6000),
    intent: z.string().max(64),
    intents: z.array(z.string().max(64)).max(20),
    confidence: z.number().min(0).max(1),
    needsClarification: z.boolean(),
    recommendations: z.array(
      z.object({
        name: z.string().max(120),
        capacity: z.number().positive(),
        capacityLabel: z.string().max(80),
      }),
    ),
    knowledgeItems: z.array(KnowledgeItemSchema).max(10),
    sources: z.array(
      z.object({
        title: z.string().max(300),
        url: z.string().url(),
        checkedAt: z.string().max(40),
      }),
    ),
  }),
});

export type ConversationTopic = z.infer<typeof conversationTopicSchema>;
export type PendingSlot = z.infer<typeof pendingSlotSchema>;
export type VehicleModel = z.infer<typeof vehicleModelSchema>;
export type RentalSlots = z.infer<typeof rentalSlotsSchema>;
export type ConversationState = z.infer<typeof conversationStateSchema>;
export type ConversationResultRef = z.infer<
  typeof conversationResultRefSchema
>;
export type ConversationMessage = z.infer<typeof conversationMessageSchema>;
export type ConversationSnapshot = z.infer<typeof conversationSnapshotSchema>;
export type ConversationTurn = z.infer<typeof conversationTurnSchema>;

export function createInitialConversationState(
  conversationId: string,
): ConversationState {
  return {
    version: 1,
    conversationId,
    currentTopic: null,
    activeIntent: null,
    pendingSlot: null,
    lastAssistantQuestion: null,
    lastResults: [],
    rentalFlowActive: false,
    humanRequested: false,
    slots: {
      vehicleModel: null,
      passengerCount: null,
      rentalDate: null,
      rentalDuration: null,
      pickupTime: null,
      pickupLocation: null,
      destination: null,
      serviceType: null,
    },
  };
}

export function isMeaningfulRentalSummary(slots: RentalSlots) {
  return Boolean(
    slots.vehicleModel &&
      (slots.rentalDate?.status === "valid" ||
        slots.passengerCount ||
        slots.rentalDuration ||
        slots.pickupLocation ||
        slots.destination),
  );
}

export function parseConversationSnapshot(value: unknown) {
  return conversationSnapshotSchema.safeParse(value);
}
