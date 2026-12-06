"use client";

import Image from "next/image";
import { ChangeEvent, useEffect, useRef, useState } from "react";

type Props = {
  onChange: (file: File | null) => void;
};

const MAX_IMAGE_BYTES = 10 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ImagePicker({ onChange }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const objectUrlRef = useRef<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
      }
    };
  }, []);

  function selectImage(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0] ?? null;

    if (file && !ALLOWED_IMAGE_TYPES.includes(file.type)) {
      clearImage();
      setError("JPEG・PNG・WebP形式の画像を選択してください。");
      return;
    }

    if (file && file.size > MAX_IMAGE_BYTES) {
      clearImage();
      setError("画像は1枚10MB以内にしてください。");
      return;
    }

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    const nextUrl = file ? URL.createObjectURL(file) : null;
    objectUrlRef.current = nextUrl;
    setPreviewUrl(nextUrl);
    setError(null);
    onChange(file);
  }

  function clearImage() {
    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }

    objectUrlRef.current = null;
    setPreviewUrl(null);
    setError(null);
    onChange(null);

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  }

  return (
    <div>
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif"
        onChange={selectImage}
        className="w-full rounded border px-3 py-2"
      />
      <p className="mt-2 text-xs leading-5 text-stone-500">
        JPEG / PNG / WebP、最大10MB。画像の説明を入れると、投稿後に画像の下へ小さく表示されます。
      </p>
      {error ? <p className="mt-2 text-sm text-red-700">{error}</p> : null}
      {previewUrl ? (
        <div className="mt-3 rounded-lg border border-stone-300 bg-stone-50 p-3">
          <Image
            src={previewUrl}
            alt="投稿前の画像プレビュー"
            width={900}
            height={675}
            unoptimized
            className="max-h-80 w-full rounded object-contain"
          />
          <button
            type="button"
            onClick={clearImage}
            className="mt-3 min-h-11 w-full rounded-full border border-stone-400 px-4 py-2 text-sm sm:w-auto"
          >
            画像を取り消す
          </button>
        </div>
      ) : null}
    </div>
  );
}
