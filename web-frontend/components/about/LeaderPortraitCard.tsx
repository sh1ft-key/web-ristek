"use client";

import { useState } from "react";
import { Image as ImageIcon } from "lucide-react";

interface LeaderPortraitCardProps {
  role: string;
  name: string;
  isPrimary?: boolean;
  image?: string | null;
  major?: string;
  quote?: string;
}

export default function LeaderPortraitCard({
  role,
  name,
  isPrimary = false,
  image,
}: LeaderPortraitCardProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);
  const hasImage = image && failedImage !== image;

  return (
    <article
      className={`group relative aspect-[4/5] overflow-hidden rounded-2xl bg-ristek-void border-2 transition-all duration-500 hover:-translate-y-2 shadow-2xl ${
        isPrimary
          ? "border-ristek-gold ring-4 ring-ristek-gold/15"
          : "border-ristek-deep hover:border-ristek-gold"
      }`}
    >
      {hasImage ? (
        <img
          src={image}
          alt={`${role}: ${name}`}
          className="absolute inset-0 h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
          onError={() => setFailedImage(image)}
        />
      ) : (
        <div className="absolute inset-0 flex items-center justify-center bg-ristek-deep">
          <ImageIcon className="h-12 w-12 text-surface/20" aria-hidden="true" />
        </div>
      )}
    </article>
  );
}
