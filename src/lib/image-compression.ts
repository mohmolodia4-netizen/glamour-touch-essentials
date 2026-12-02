export const MAX_IMAGE_WIDTH = 1000;
export const TARGET_IMAGE_BYTES = 100_000;
export const IMAGE_QUALITY = 0.75;

export function resizedDimensions(width: number, height: number, limit = MAX_IMAGE_WIDTH) {
  const ratio = Math.min(1, limit / width);
  return { width: Math.max(1, Math.round(width * ratio)), height: Math.max(1, Math.round(height * ratio)) };
}

export type CompressedImage = { blob: Blob; width: number };

/** Browser-only; native decoding preserves iPhone orientation where supported. */
export async function compressImage(file: File): Promise<CompressedImage[] | null> {
  // Preserve animation and vector artwork rather than flattening them.
  if (/image\/(gif|svg\+xml)/i.test(file.type)) return null;
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    // Chrome cannot decode HEIC without an additional decoder. Never reject the upload.
    return null;
  }
  try {
    const widths = [...new Set([Math.min(320, bitmap.width), Math.min(640, bitmap.width), Math.min(MAX_IMAGE_WIDTH, bitmap.width)])];
    const results: CompressedImage[] = [];
    for (const limit of widths) {
      const dimensions = resizedDimensions(bitmap.width, bitmap.height, limit);
      const canvas = document.createElement("canvas");
      canvas.width = dimensions.width;
      canvas.height = dimensions.height;
      const context = canvas.getContext("2d");
      if (!context) return null;
      context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const encode = (quality: number) => new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", quality));
      let blob = await encode(IMAGE_QUALITY);
      if (!blob || blob.type !== "image/webp") return null;
      for (const quality of [0.65, 0.55, 0.45]) {
        if (blob.size < TARGET_IMAGE_BYTES) break;
        const smaller = await encode(quality);
        if (smaller) blob = smaller;
      }
      results.push({ blob, width: dimensions.width });
      // Yield between variants so upload compression doesn't monopolize input handling.
      await new Promise<void>((resolve) => setTimeout(resolve, 0));
    }
    return results;
  } finally {
    bitmap.close();
  }
}