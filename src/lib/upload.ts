import { supabase } from "@/integrations/supabase/client";
import { compressImage } from "@/lib/image-compression";
import { withImageSources, type ImageSource } from "@/lib/responsive-image";

const TEN_YEARS = 60 * 60 * 24 * 365 * 10;

export async function uploadImage(file: File, options?: { original?: boolean }): Promise<string> {
  const compressed = options?.original ? null : await compressImage(file);
  if (compressed) {
    const id = crypto.randomUUID();
    const sources: ImageSource[] = [];
    for (const image of compressed) {
      const url = await uploadOriginal(new File([image.blob], `${id}-${image.width}.webp`, { type: "image/webp" }));
      sources.push({ url, width: image.width });
    }
    const largest = sources.at(-1);
    if (largest) return withImageSources(largest.url, sources);
  }
  return uploadOriginal(file);
}

async function uploadOriginal(file: File): Promise<string> {
  const nameExt = file.name.includes(".") ? file.name.split(".").pop() : undefined;
  const typeExt = file.type.includes("/") ? file.type.split("/").pop() : undefined;
  const ext = (nameExt ?? typeExt ?? "jpg").toLowerCase();
  const path = `${crypto.randomUUID()}.${ext}`;
  const options: { cacheControl: string; upsert: boolean; contentType?: string } = {
    cacheControl: "31536000",
    upsert: false,
  };
  if (file.type) options.contentType = file.type;
  const { error } = await supabase.storage
    .from("product-images")
    .upload(path, file, options);
  if (error) throw new Error(error.message);

  const { data, error: signError } = await supabase.storage
    .from("product-images")
    .createSignedUrl(path, TEN_YEARS);
  if (signError || !data) throw new Error(signError?.message ?? "Lien image invalide");
  return data.signedUrl;
}
