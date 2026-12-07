"use client";

import { Container, Text } from "@resonance/ui";
import { CloseIcon } from "@resonance/ui/icons";
import { ChangeEvent, DragEvent, MouseEvent, useRef, useState } from "react";

const ACCEPTED_TYPES = ["image/svg+xml", "image/png", "image/jpeg"];

interface AgencyLogoUploadProps {
  // A data/object URL for the chosen (or current) logo, if there is one.
  previewUrl?: string;
  onChange: (file: File | null) => void;
  error?: string;
}

// Same dashed brand box as the staff-portal onboarding upload, sized for a
// logo and accepting drag-and-drop as well as a click.
export const AgencyLogoUpload = ({
  previewUrl,
  onChange,
  error,
}: AgencyLogoUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const pick = (file?: File | null) => {
    if (file && ACCEPTED_TYPES.includes(file.type)) onChange(file);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    pick(e.target.files?.[0]);
    e.target.value = "";
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    pick(e.dataTransfer.files?.[0]);
  };

  const handleRemove = (e: MouseEvent) => {
    e.stopPropagation();
    onChange(null);
  };

  return (
    <Container>
      <input
        ref={inputRef}
        type="file"
        accept=".svg,.png,.jpg,.jpeg"
        className="hidden"
        onChange={handleFileChange}
      />
      <Container
        onClick={() => inputRef.current?.click()}
        onDragOver={(e: DragEvent<HTMLDivElement>) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={`relative w-39 h-20 rounded-lg border border-dashed flex flex-col items-center justify-center cursor-pointer transition-colors bg-brand-secondary-bg-light ${
          error
            ? "border-danger-border"
            : isDragging
              ? "border-brand-secondary-text-icons"
              : "border-brand-secondary-border"
        }`}
      >
        {previewUrl ? (
          <>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={previewUrl}
              alt="Agency logo"
              className="max-w-20 max-h-14 object-contain"
            />
            <Container
              as="button"
              type="button"
              onClick={handleRemove}
              className="absolute top-1 right-1 p-0.5 rounded-md bg-surface"
            >
              <CloseIcon size={12} className="text-secondary" />
            </Container>
          </>
        ) : (
          <>
            <Text variant="bodyXSmall" className="text-brand-secondary-text-icons">
              Drop or upload
            </Text>
            <Text variant="bodyXSmall" tone="primary">
              80px x 56px
            </Text>
            <Text variant="bodyXSmall" tone="secondary">
              svg, png, jpeg
            </Text>
          </>
        )}
      </Container>
      {error && (
        <Text variant="bodyXSmall" className="text-danger-text-icons mt-1">
          {error}
        </Text>
      )}
    </Container>
  );
};
