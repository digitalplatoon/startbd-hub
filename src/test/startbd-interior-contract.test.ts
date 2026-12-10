import { describe, expect, it } from "vitest";
import {
  hasSupportedInteriorImageSignature,
  interiorDesignRequestSchema,
  isSupportedInteriorImage,
  MAX_INTERIOR_IMAGE_BYTES,
} from "@/lib/startbd-interior-contract";

describe("BanglaInterior request validation", () => {
  it("accepts JPEG, PNG, and WebP uploads up to 10 MB", () => {
    expect(isSupportedInteriorImage("image/jpeg", MAX_INTERIOR_IMAGE_BYTES)).toBe(true);
    expect(isSupportedInteriorImage("image/png", 1)).toBe(true);
    expect(isSupportedInteriorImage("image/webp", 1)).toBe(true);
    expect(isSupportedInteriorImage("image/jpeg", MAX_INTERIOR_IMAGE_BYTES + 1)).toBe(false);
    expect(isSupportedInteriorImage("image/gif", 1)).toBe(false);
  });

  it("checks image file signatures against the declared image type", () => {
    expect(
      hasSupportedInteriorImageSignature("image/jpeg", Uint8Array.from([0xff, 0xd8, 0xff])),
    ).toBe(true);
    expect(
      hasSupportedInteriorImageSignature("image/png", Uint8Array.from([0xff, 0xd8, 0xff])),
    ).toBe(false);
    expect(
      hasSupportedInteriorImageSignature(
        "image/webp",
        Uint8Array.from([0x52, 0x49, 0x46, 0x46, 0, 0, 0, 0, 0x57, 0x45, 0x42, 0x50]),
      ),
    ).toBe(true);
  });

  it("accepts all three room styles and caps custom instructions at 700 characters", () => {
    for (const style of ["bangla-modern", "natural-bangla", "calm-minimal"] as const) {
      expect(interiorDesignRequestSchema.safeParse({ style, prompt: "Keep the current layout" }).success)
        .toBe(true);
    }
    expect(
      interiorDesignRequestSchema.safeParse({ style: "bangla-modern", prompt: "x".repeat(701) })
        .success,
    ).toBe(false);
  });
});