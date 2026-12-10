import { z } from "zod";

export const MAX_INTERIOR_IMAGE_BYTES = 10 * 1024 * 1024;
export const INTERIOR_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"] as const;

export const interiorDesignRequestSchema = z.object({
  prompt: z.string().trim().max(700).default(""),
  style: z.enum(["bangla-modern", "natural-bangla", "calm-minimal"]),
});

export type InteriorDesignRequest = z.infer<typeof interiorDesignRequestSchema>;

export function isSupportedInteriorImage(type: string, size: number) {
  return INTERIOR_IMAGE_TYPES.includes(type as (typeof INTERIOR_IMAGE_TYPES)[number]) &&
    size > 0 &&
    size <= MAX_INTERIOR_IMAGE_BYTES;
}

export function hasSupportedInteriorImageSignature(type: string, bytes: Uint8Array) {
  if (type === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }

  if (type === "image/png") {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      bytes[1] === 0x50 &&
      bytes[2] === 0x4e &&
      bytes[3] === 0x47 &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }

  return (
    type === "image/webp" &&
    bytes.length >= 12 &&
    bytes[0] === 0x52 &&
    bytes[1] === 0x49 &&
    bytes[2] === 0x46 &&
    bytes[3] === 0x46 &&
    bytes[8] === 0x57 &&
    bytes[9] === 0x45 &&
    bytes[10] === 0x42 &&
    bytes[11] === 0x50
  );
}