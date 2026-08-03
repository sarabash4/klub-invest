"use client";

import { LoaderCircle, UploadCloud } from "lucide-react";
import { useRef, useState } from "react";

import { useSupabaseClient } from "@/hooks/use-supabase-client";
import { requireSupabaseClient } from "@/lib/supabase/require-client";
import { uploadFileToStorageBucket } from "@/services/storage/storage-upload-service";

type FileDropUploadProps = {
  label: string;
  bucket: string;
  folder: string;
  accept?: string;
  onUploaded: (publicUrl: string) => void;
};

export function FileDropUpload({
  label,
  bucket,
  folder,
  accept = "image/*",
  onUploaded,
}: FileDropUploadProps) {
  const supabase = useSupabaseClient();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  async function runUpload(file: File) {
    setIsUploading(true);
    setErrorMessage(null);

    try {
      const publicUrl = await uploadFileToStorageBucket(
        requireSupabaseClient(supabase),
        bucket,
        folder,
        file,
      );

      onUploaded(publicUrl);
    } catch (error) {
      setErrorMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setIsUploading(false);
    }
  }

  return (
    <div className="space-y-2">
      <p className="text-sm font-medium">{label}</p>

      <div
        onDragOver={(event) => {
          event.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={async (event) => {
          event.preventDefault();
          setIsDragging(false);

          const file = event.dataTransfer.files?.[0];
          if (!file) {
            return;
          }

          await runUpload(file);
        }}
        className={`rounded-xl border border-dashed p-4 transition ${
          isDragging ? "border-primary bg-primary/5" : "border-border bg-muted/20"
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <UploadCloud className="size-4" />
            <span>Drag and drop a file, or click browse</span>
          </div>

          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="rounded-md border px-3 py-1.5 text-sm transition hover:bg-muted disabled:opacity-50"
          >
            {isUploading ? (
              <span className="inline-flex items-center gap-1.5">
                <LoaderCircle className="size-4 animate-spin" />
                Uploading
              </span>
            ) : (
              "Browse"
            )}
          </button>
        </div>

        <input
          ref={fileInputRef}
          type="file"
          accept={accept}
          className="hidden"
          onChange={async (event) => {
            const file = event.target.files?.[0];
            if (!file) {
              return;
            }
            await runUpload(file);
            event.target.value = "";
          }}
        />
      </div>

      {errorMessage ? <p className="text-xs text-destructive">{errorMessage}</p> : null}
    </div>
  );
}
