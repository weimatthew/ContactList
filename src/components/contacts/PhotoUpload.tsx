"use client";

import { useRef } from "react";
import Avatar from "@/components/ui/Avatar";
import { Camera, X } from "lucide-react";

interface PhotoUploadProps {
  firstName: string;
  lastName?: string | null;
  value?: string;
  onChange: (value: string) => void;
}

export default function PhotoUpload({
  firstName,
  lastName,
  value,
  onChange,
}: PhotoUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  };

  return (
    <div className="flex items-center gap-4">
      <div className="relative">
        <Avatar firstName={firstName || "?"} lastName={lastName} photo={value} size="lg" />
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="absolute -bottom-1 -right-1 rounded-full bg-blue-600 p-1.5 text-white shadow hover:bg-blue-700"
        >
          <Camera className="h-3 w-3" />
        </button>
      </div>

      <div className="flex flex-col gap-1">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="text-sm text-blue-600 hover:underline text-left"
        >
          Upload photo
        </button>
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            className="flex items-center gap-1 text-sm text-red-500 hover:underline"
          >
            <X className="h-3 w-3" /> Remove
          </button>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFile}
      />
    </div>
  );
}
