import { z } from "zod";
import { normalizeBanjarmasinMessage } from "./banjarmasin-normalize";

export type RentalDateStatus =
  | "incomplete"
  | "needs_confirmation"
  | "valid"
  | "past"
  | "invalid";

export type RentalDateKind =
  | "exact"
  | "day_only"
  | "month_only"
  | "relative";

export type RentalDateValue = {
  raw: string;
  day: number | null;
  month: number | null;
  year: number | null;
  suggestedYear: number | null;
  isoDate: string | null;
  kind: RentalDateKind;
  status: RentalDateStatus;
};

export const rentalDateValueSchema = z
  .object({
    raw: z.string().max(120),
    day: z.number().int().min(0).max(99).nullable(),
    month: z.number().int().min(0).max(99).nullable(),
    year: z.number().int().min(1000).max(9999).nullable(),
    suggestedYear: z.number().int().min(1000).max(9999).nullable(),
    isoDate: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable(),
    kind: z.enum(["exact", "day_only", "month_only", "relative"]),
    status: z.enum([
      "incomplete",
      "needs_confirmation",
      "valid",
      "past",
      "invalid",
    ]),
  })
  .superRefine((value, context) => {
    if (
      (value.status === "valid" || value.status === "past") &&
      !value.isoDate
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "A complete date requires an ISO date.",
      });
    }
    if (value.isoDate) {
      const [year, month, day] = value.isoDate.split("-").map(Number);
      if (!isValidDate(year, month, day)) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "The ISO date must be a calendar date.",
        });
      }
      if (
        value.year !== year ||
        value.month !== month ||
        value.day !== day
      ) {
        context.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Date components must match the ISO date.",
        });
      }
    }
  });

const monthAliases: Array<[number, string[]]> = [
  [1, ["januari", "jan"]],
  [2, ["februari", "feb"]],
  [3, ["maret", "mar"]],
  [4, ["april", "apr"]],
  [5, ["mei"]],
  [6, ["juni", "jun"]],
  [7, ["juli", "jul"]],
  [8, ["agustus", "agu", "ags"]],
  [9, ["september", "sep", "sept"]],
  [10, ["oktober", "okt"]],
  [11, ["november", "nov"]],
  [12, ["desember", "des"]],
];
const weekdayNumbers = new Map([
  ["minggu", 0],
  ["senin", 1],
  ["selasa", 2],
  ["rabu", 3],
  ["kamis", 4],
  ["jumat", 5],
  ["sabtu", 6],
]);

const monthNumbers = new Map(
  monthAliases.flatMap(([month, aliases]) =>
    aliases.map((alias) => [alias, month] as const),
  ),
);
const monthPattern = [...monthNumbers.keys()]
  .sort((left, right) => right.length - left.length)
  .join("|");
const numberWords: Record<string, number> = {
  satu: 1,
  dua: 2,
  tiga: 3,
  empat: 4,
  lima: 5,
  enam: 6,
  tujuh: 7,
  delapan: 8,
  sembilan: 9,
  sepuluh: 10,
  sebelas: 11,
  "dua belas": 12,
  "tiga belas": 13,
  "empat belas": 14,
  "lima belas": 15,
  "enam belas": 16,
  "tujuh belas": 17,
  "delapan belas": 18,
  "sembilan belas": 19,
  "dua puluh": 20,
  "dua puluh satu": 21,
  "dua puluh dua": 22,
  "dua puluh tiga": 23,
  "dua puluh empat": 24,
  "dua puluh lima": 25,
  "dua puluh enam": 26,
  "dua puluh tujuh": 27,
  "dua puluh delapan": 28,
  "dua puluh sembilan": 29,
  "tiga puluh": 30,
  "tiga puluh satu": 31,
};
const numberWordPattern = Object.keys(numberWords)
  .sort((left, right) => right.length - left.length)
  .join("|");

function getJakartaCalendarDate(now: Date) {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Jakarta",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);
  const part = (type: "year" | "month" | "day") =>
    Number(parts.find((entry) => entry.type === type)?.value);
  return { year: part("year"), month: part("month"), day: part("day") };
}

function toIsoDate(year: number, month: number, day: number) {
  return `${String(year).padStart(4, "0")}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
}

function isValidDate(year: number, month: number, day: number) {
  const candidate = new Date(Date.UTC(year, month - 1, day));
  return (
    candidate.getUTCFullYear() === year &&
    candidate.getUTCMonth() === month - 1 &&
    candidate.getUTCDate() === day
  );
}

function parseDay(value: string) {
  const numeric = Number(value);
  if (Number.isInteger(numeric)) return numeric;
  return numberWords[value];
}

function makeDateValue(
  raw: string,
  day: number,
  month: number,
  year: number | null,
  now: Date,
): RentalDateValue {
  if (day < 1 || day > 31 || month < 1 || month > 12) {
    return {
      raw,
      day,
      month,
      year,
      suggestedYear: null,
      isoDate: null,
      kind: "exact",
      status: "invalid",
    };
  }

  if (year !== null) {
    if (!isValidDate(year, month, day)) {
      return {
        raw,
        day,
        month,
        year,
        suggestedYear: null,
        isoDate: null,
        kind: "exact",
        status: "invalid",
      };
    }
    const isoDate = toIsoDate(year, month, day);
    const today = getJakartaCalendarDate(now);
    return {
      raw,
      day,
      month,
      year,
      suggestedYear: null,
      isoDate,
      kind: "exact",
      status: isoDate < toIsoDate(today.year, today.month, today.day) ? "past" : "valid",
    };
  }

  const today = getJakartaCalendarDate(now);
  const dateAlreadyPassed =
    month < today.month || (month === today.month && day < today.day);
  const suggestedYear = dateAlreadyPassed ? today.year + 1 : today.year;
  if (!isValidDate(suggestedYear, month, day)) {
    return {
      raw,
      day,
      month,
      year: null,
      suggestedYear: null,
      isoDate: null,
      kind: "exact",
      status: "invalid",
    };
  }
  return {
    raw,
    day,
    month,
    year: null,
    suggestedYear,
    isoDate: null,
    kind: "exact",
    status: "needs_confirmation",
  };
}

function makeRelativeValue(raw: string, daysFromToday: number, now: Date) {
  const today = getJakartaCalendarDate(now);
  const candidate = new Date(
    Date.UTC(today.year, today.month - 1, today.day + daysFromToday),
  );
  const year = candidate.getUTCFullYear();
  const month = candidate.getUTCMonth() + 1;
  const day = candidate.getUTCDate();
  return {
    raw,
    day,
    month,
    year,
    suggestedYear: null,
    isoDate: toIsoDate(year, month, day),
    kind: "relative" as const,
    status: "valid" as const,
  };
}

function makeWeekdayValue(raw: string, targetWeekday: number, now: Date) {
  const today = getJakartaCalendarDate(now);
  const todayDate = new Date(Date.UTC(today.year, today.month - 1, today.day));
  const todayWeekday = todayDate.getUTCDay();
  const daysUntil = (targetWeekday - todayWeekday + 7) % 7 || 7;
  return makeRelativeValue(raw, daysUntil, now);
}

function makePartialValue(
  raw: string,
  options: Pick<RentalDateValue, "day" | "month" | "kind">,
): RentalDateValue {
  return {
    raw,
    day: options.day,
    month: options.month,
    year: null,
    suggestedYear: null,
    isoDate: null,
    kind: options.kind,
    status: "incomplete",
  };
}

export function parseIndonesianRentalDate(
  message: string,
  now: Date,
  previous?: RentalDateValue | null,
): RentalDateValue | undefined {
  const normalized = normalizeBanjarmasinMessage(message);
  if (!normalized) return undefined;

  const relative = normalized.match(
    /\b(hari ini|besok|lusa|minggu depan|pekan depan|minggu ini|akhir pekan|awal bulan depan|akhir bulan(?: ini)?)\b/,
  );
  if (relative) {
    if (relative[1] === "hari ini") {
      return makeRelativeValue(relative[1], 0, now);
    }
    if (relative[1] === "besok") return makeRelativeValue(relative[1], 1, now);
    if (relative[1] === "lusa") return makeRelativeValue(relative[1], 2, now);
    return {
      raw: relative[1],
      day: null,
      month: null,
      year: null,
      suggestedYear: null,
      isoDate: null,
      kind: "relative",
      status: "incomplete",
    };
  }

  const isoDate = normalized.match(/\b(\d{4})-(\d{2})-(\d{2})\b/);
  if (isoDate) {
    return makeDateValue(
      isoDate[0],
      Number(isoDate[3]),
      Number(isoDate[2]),
      Number(isoDate[1]),
      now,
    );
  }

  const weekday = normalized.match(
    /\b(?:hari\s+)?(senin|selasa|rabu|kamis|jumat|sabtu|minggu)(?:\s+depan)?\b/,
  );
  if (weekday && (normalized.startsWith("hari ") || weekday[0].includes("depan"))) {
    return makeWeekdayValue(
      weekday[0],
      weekdayNumbers.get(weekday[1])!,
      now,
    );
  }

  const slashDate = normalized.match(
    /\b(\d{1,2})[/-](\d{1,2})(?:[/-](\d{2,4}))?\b/,
  );
  if (slashDate) {
    const inputYear = slashDate[3] ? Number(slashDate[3]) : null;
    if (slashDate[3]?.length === 2) {
      return {
        raw: slashDate[0],
        day: Number(slashDate[1]),
        month: Number(slashDate[2]),
        year: null,
        suggestedYear: null,
        isoDate: null,
        kind: "exact",
        status: "needs_confirmation",
      };
    }
    return makeDateValue(
      slashDate[0],
      Number(slashDate[1]),
      Number(slashDate[2]),
      inputYear,
      now,
    );
  }

  const numericMonthName = normalized.match(
    new RegExp(`\\b(\\d{1,2})\\s+(${monthPattern})(?:\\s+(\\d{4}))?\\b`),
  );
  if (numericMonthName) {
    return makeDateValue(
      numericMonthName[0],
      Number(numericMonthName[1]),
      monthNumbers.get(numericMonthName[2])!,
      numericMonthName[3] ? Number(numericMonthName[3]) : null,
      now,
    );
  }

  const wordMonthName = normalized.match(
    new RegExp(`\\b(${numberWordPattern})\\s+(${monthPattern})(?:\\s+(\\d{4}))?\\b`),
  );
  if (wordMonthName) {
    return makeDateValue(
      wordMonthName[0],
      parseDay(wordMonthName[1]),
      monthNumbers.get(wordMonthName[2])!,
      wordMonthName[3] ? Number(wordMonthName[3]) : null,
      now,
    );
  }

  if (previous?.kind === "day_only" && previous.day) {
    const numericMonth = normalized.match(/^(?:bulan\s+)?(\d{1,2})(?:\s+(\d{4}))?$/);
    if (numericMonth && Number(numericMonth[1]) >= 1 && Number(numericMonth[1]) <= 12) {
      return makeDateValue(
        `${previous.day} ${numericMonth[1]}`,
        previous.day,
        Number(numericMonth[1]),
        numericMonth[2] ? Number(numericMonth[2]) : null,
        now,
      );
    }
    const namedMonth = normalized.match(
      new RegExp(`^(?:bulan\\s+)?(${monthPattern})(?:\\s+(\\d{4}))?$`),
    );
    if (namedMonth) {
      return makeDateValue(
        `${previous.day} ${namedMonth[1]}`,
        previous.day,
        monthNumbers.get(namedMonth[1])!,
        namedMonth[2] ? Number(namedMonth[2]) : null,
        now,
      );
    }
  }

  if (previous?.kind === "month_only" && previous.month) {
    const numericDay = normalized.match(/^(?:tanggal\s+|tgl\s+)?(\d{1,2})(?:\s+(\d{4}))?$/);
    if (numericDay) {
      return makeDateValue(
        `${numericDay[1]} ${previous.month}`,
        Number(numericDay[1]),
        previous.month,
        numericDay[2] ? Number(numericDay[2]) : null,
        now,
      );
    }
    const wordDay = normalized.match(
      new RegExp(`^(?:tanggal\\s+|tgl\\s+)?(${numberWordPattern})$`),
    );
    if (wordDay) {
      return makeDateValue(
        `${wordDay[1]} ${previous.month}`,
        parseDay(wordDay[1]),
        previous.month,
        null,
        now,
      );
    }
  }

  if (
    previous?.status === "needs_confirmation" &&
    previous.day &&
    previous.month
  ) {
    const confirmationYear = normalized.match(/\b(1\d{3}|2\d{3}|3\d{3})\b/);
    const confirmsSuggestedYear =
      !confirmationYear && /\b(ya|iya|benar|betul|tepat)\b/.test(normalized);
    if (confirmationYear || confirmsSuggestedYear) {
      return makeDateValue(
        previous.raw,
        previous.day,
        previous.month,
        confirmationYear
          ? Number(confirmationYear[1])
          : previous.suggestedYear,
        now,
      );
    }
  }

  const dayOnlyNumeric = normalized.match(/\b(?:tanggal|tgl)\s+(\d{1,2})\b/);
  if (dayOnlyNumeric) {
    const day = Number(dayOnlyNumeric[1]);
    return {
      ...makePartialValue(dayOnlyNumeric[0], {
        day,
        month: null,
        kind: "day_only",
      }),
      status: day >= 1 && day <= 31 ? "incomplete" : "invalid",
    };
  }

  const dayOnlyWord = normalized.match(
    new RegExp(`\\b(?:tanggal|tgl)\\s+(${numberWordPattern})\\b`),
  );
  if (dayOnlyWord) {
    return makePartialValue(dayOnlyWord[0], {
      day: parseDay(dayOnlyWord[1]),
      month: null,
      kind: "day_only",
    });
  }

  const monthOnly = normalized.match(new RegExp(`\\b(?:bulan\\s+)?(${monthPattern})\\b`));
  if (monthOnly) {
    return makePartialValue(monthOnly[0], {
      day: null,
      month: monthNumbers.get(monthOnly[1])!,
      kind: "month_only",
    });
  }

  return undefined;
}

export function formatRentalDate(value: RentalDateValue) {
  const monthName = value.month
    ? monthAliases.find(([month]) => month === value.month)?.[1][0]
    : undefined;
  const displayMonthName = monthName
    ? `${monthName[0].toLocaleUpperCase("id-ID")}${monthName.slice(1)}`
    : undefined;
  if (value.isoDate && value.kind === "relative") return value.raw;
  if (value.day && displayMonthName) {
    return `${value.day} ${displayMonthName}${value.year ? ` ${value.year}` : ""}`;
  }
  if (value.day) return `tanggal ${value.day}`;
  if (displayMonthName) return `bulan ${displayMonthName}`;
  return value.raw;
}

export function revalidateRentalDate(value: RentalDateValue, now: Date) {
  if (!value.isoDate) return value;
  const today = getJakartaCalendarDate(now);
  return {
    ...value,
    status:
      value.isoDate < toIsoDate(today.year, today.month, today.day)
        ? ("past" as const)
        : ("valid" as const),
  };
}
