import { z } from "zod";

export const knowledgeCategories = [
  "vehicle",
  "geography",
  "food",
  "restaurant",
  "hotel",
  "attraction",
  "cultural-site",
  "shopping",
  "business",
  "destination",
  "transportation",
  "education",
  "healthcare",
  "public-service",
  "local-condition",
  "travel-guide",
  "local-area",
  "itinerary",
] as const;

export const verificationStatuses = [
  "VERIFIED",
  "SOURCE_LISTED",
  "NEEDS_VERIFICATION",
  "NEEDS_CONTENT",
  "OUTDATED",
  "DRAFT",
] as const;

export const KnowledgeItemSchema = z
  .object({
    id: z.string().min(1),
    name: z.string().min(1),
    slug: z.string().min(1),
    category: z.enum(knowledgeCategories),
    description: z.string(),
    city: z.string().nullable(),
    region: z.string().nullable(),
    administrative_area: z.string().nullable(),
    address: z.string().nullable(),
    coordinates: z.tuple([z.number(), z.number()]).nullable(),
    facilities: z.array(z.string()),
    recommended_for: z.array(z.string()),
    highlights: z.array(z.string()),
    image: z.string().nullable(),
    details: z.array(z.object({ label: z.string(), value: z.string() })),
    status_note: z.string(),
    sources: z.array(
      z.object({
        title: z.string(),
        url: z.string().url(),
        published_at: z
          .string()
          .regex(/^\d{4}-\d{2}-\d{2}$/)
          .nullable()
          .optional(),
        checked_at: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
      }),
    ),
    last_verified: z
      .string()
      .regex(/^\d{4}-\d{2}-\d{2}$/)
      .nullable(),
    verification_status: z.enum(verificationStatuses),
    capacity: z.number().optional(),
    capacity_label: z.string().optional(),
    usage: z.string().optional(),
    alt: z.string().optional(),
    origin_label: z.string().nullable().optional(),
  })
  .passthrough();

export type KnowledgeItem = z.infer<typeof KnowledgeItemSchema>;
export type KnowledgeCategory = (typeof knowledgeCategories)[number];
export type VerificationStatus = (typeof verificationStatuses)[number];
