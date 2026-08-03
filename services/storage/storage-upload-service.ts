import type { SupabaseClient } from "@supabase/supabase-js";

import type { Database } from "@/types/database";

function getFileExtension(fileName: string) {
  const parts = fileName.split(".");
  const extension = parts.at(-1);

  if (!extension) {
    return "bin";
  }

  return extension.toLowerCase();
}

export async function uploadFileToStorageBucket(
  client: SupabaseClient<Database>,
  bucket: string,
  folder: string,
  file: File,
) {
  const extension = getFileExtension(file.name);
  const objectPath = `${folder}/${Date.now()}-${crypto.randomUUID()}.${extension}`;

  const { error } = await client.storage.from(bucket).upload(objectPath, file, {
    cacheControl: "3600",
    upsert: false,
    contentType: file.type || undefined,
  });

  if (error) {
    throw new Error(`Upload failed: ${error.message}`);
  }

  const { data } = client.storage.from(bucket).getPublicUrl(objectPath);
  return data.publicUrl;
}
