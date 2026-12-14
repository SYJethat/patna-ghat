import { z } from "zod";

export const complaintCreateSchema = z.object({
  citizenName: z.string().min(2).max(100),
  citizenPhone: z.string().regex(/^[6-9]\d{9}$/, "Valid 10-digit Indian mobile number required"),
  villageName: z.string().min(2).max(100),
  type: z.enum(["COMPLAINT", "SUGGESTION"]),
  category: z.string().min(2).max(80),
  subject: z.string().min(3).max(150),
  description: z.string().min(10).max(2000),
});

export const complaintUpdateSchema = z.object({
  status: z.enum(["SUBMITTED", "UNDER_REVIEW", "IN_PROGRESS", "RESOLVED", "REJECTED"]),
  remarksHi: z.string().min(2).max(500),
  remarksEn: z.string().min(2).max(500),
});

export const noticeSchema = z.object({
  titleHi: z.string().min(2).max(200),
  titleEn: z.string().min(2).max(200),
  descriptionHi: z.string().min(5).max(4000),
  descriptionEn: z.string().min(5).max(4000),
  category: z.enum(["NOTICE", "ANNOUNCEMENT", "CIRCULAR"]).default("NOTICE"),
  attachmentUrl: z.string().optional().nullable(),
  isPinned: z.boolean().optional().default(false),
  isPublished: z.boolean().optional().default(true),
});

export const meetingSchema = z.object({
  titleHi: z.string().min(2).max(200),
  titleEn: z.string().min(2).max(200),
  agendaHi: z.string().min(5).max(4000),
  agendaEn: z.string().min(5).max(4000),
  proceedingsHi: z.string().optional().nullable(),
  proceedingsEn: z.string().optional().nullable(),
  venueHi: z.string().min(2).max(200),
  venueEn: z.string().min(2).max(200),
  meetingDate: z.string().min(4),
  status: z.enum(["UPCOMING", "COMPLETED", "CANCELLED"]).default("UPCOMING"),
  externalUrl: z.string().url().optional().or(z.literal("")).nullable(),
});

export const developmentProjectSchema = z.object({
  titleHi: z.string().min(2).max(200),
  titleEn: z.string().min(2).max(200),
  descriptionHi: z.string().min(5).max(4000),
  descriptionEn: z.string().min(5).max(4000),
  category: z.enum(["ROADS", "WATER", "LIGHTS", "SANITATION", "OTHER"]),
  status: z.enum(["COMPLETED", "ONGOING", "PROPOSED"]),
  locationHi: z.string().optional().nullable(),
  locationEn: z.string().optional().nullable(),
  budgetText: z.string().optional().nullable(),
});

export const galleryMediaSchema = z.object({
  categorySlug: z.string().min(2),
  mediaType: z.enum(["IMAGE", "VIDEO", "YOUTUBE"]),
  url: z.string().min(3),
  thumbnailUrl: z.string().optional().nullable(),
  captionHi: z.string().min(2).max(300),
  captionEn: z.string().min(2).max(300),
});
