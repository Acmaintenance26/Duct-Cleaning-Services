import { z } from "zod";
import { PROPERTY_TYPES, BOOKING_STATUSES, ENQUIRY_STATUSES, PRICING_METHODS } from "@duct/shared-types";

/** UAE-friendly phone: optional +, 8 to 15 digits, spaces/dashes allowed. */
export const phoneSchema = z
  .string()
  .trim()
  .regex(/^\+?[0-9][0-9\s-]{7,17}$/, "Enter a valid phone number");

export const propertyTypeSchema = z.enum(PROPERTY_TYPES);

export const estimateInputSchema = z.object({
  serviceSlug: z.string().min(1).max(100),
  propertyType: propertyTypeSchema,
  rooms: z.number().int().min(0).max(100).optional(),
  vents: z.number().int().min(0).max(500).optional(),
  areaSqm: z.number().int().min(0).max(100000).optional(),
  systems: z.number().int().min(1).max(50).default(1),
  locationSlug: z.string().max(100).optional(),
  addOnIds: z.array(z.string()).max(20).default([]),
});
export type EstimateInput = z.infer<typeof estimateInputSchema>;

export const enquirySchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: phoneSchema,
  email: z.string().trim().email().max(200).optional().or(z.literal("").transform(() => undefined)),
  serviceSlug: z.string().max(100).optional(),
  locationSlug: z.string().max(100).optional(),
  message: z.string().trim().max(2000).optional(),
  source: z.string().max(50).optional(),
  turnstileToken: z.string().max(2000).optional(),
});
export type EnquiryInput = z.infer<typeof enquirySchema>;

export const bookingSchema = z.object({
  name: z.string().trim().min(2).max(100),
  phone: phoneSchema,
  email: z.string().trim().email().max(200).optional().or(z.literal("").transform(() => undefined)),
  propertyType: propertyTypeSchema,
  locationSlug: z.string().max(100).optional(),
  address: z.string().trim().max(300).optional(),
  scheduledAt: z.string().datetime(),
  customerNotes: z.string().trim().max(2000).optional(),
  items: z
    .array(
      z.object({
        serviceSlug: z.string().min(1).max(100),
        quantity: z.number().int().min(1).max(50).default(1),
        vents: z.number().int().min(0).max(500).optional(),
        rooms: z.number().int().min(0).max(100).optional(),
        areaSqm: z.number().int().min(0).max(100000).optional(),
      }),
    )
    .min(1)
    .max(10),
  turnstileToken: z.string().max(2000).optional(),
});
export type BookingInput = z.infer<typeof bookingSchema>;

export const contactSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200).optional(),
  phone: phoneSchema.optional(),
  message: z.string().trim().min(5).max(3000),
  turnstileToken: z.string().max(2000).optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email().max(200),
  password: z.string().min(8).max(200),
});

export const bookingUpdateSchema = z.object({
  status: z.enum(BOOKING_STATUSES).optional(),
  scheduledAt: z.string().datetime().optional(),
  technicianId: z.string().nullable().optional(),
  internalNotes: z.string().max(4000).optional(),
});

export const enquiryUpdateSchema = z.object({ status: z.enum(ENQUIRY_STATUSES) });

export const pricingRuleSchema = z.object({
  serviceId: z.string(),
  propertyType: propertyTypeSchema.nullable().optional(),
  method: z.enum(PRICING_METHODS),
  unitPriceAed: z.number().min(0).max(1_000_000),
  minimumAed: z.number().min(0).max(1_000_000).nullable().optional(),
  isAddOn: z.boolean().default(false),
  label: z.string().max(100).optional(),
  isActive: z.boolean().default(true),
});

export const serviceUpsertSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/).max(100),
  name: z.string().min(2).max(150),
  summary: z.string().min(2).max(300),
  description: z.string().min(2).max(10000),
  scene3d: z.string().max(50).nullable().optional(),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(170).optional(),
  isActive: z.boolean().default(true),
  sortOrder: z.number().int().default(0),
});

export const blogUpsertSchema = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/).max(120),
  title: z.string().min(2).max(200),
  excerpt: z.string().max(400).optional(),
  body: z.string().min(1).max(100000),
  status: z.enum(["DRAFT", "PUBLISHED"]).default("DRAFT"),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(170).optional(),
});

export const paginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
});

export const portalRegisterSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(200),
  password: z.string().min(12, "Use at least 12 characters").max(200),
});
export const portalLoginSchema = z.object({ email: z.string().trim().email().max(200), password: z.string().min(1).max(200) });
export const portalLinkSchema = z.object({ reference: z.string().trim().min(6).max(40), phone: phoneSchema });
