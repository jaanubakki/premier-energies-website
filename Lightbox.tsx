"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState } from "react";

interface LightboxProps {
  src: string;
  alt: string;
  onClose: () => void;
  isVideo?: boolean;
}

export default function Lightbox({ src, alt, onClose, isVideo = false }: LightboxProps) {
  return (
    <motion.div
      className="fixed inset-0 bg-black bg-opacity-90 z-50 flex items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      {isVideo ? (
        <video src={src} autoPlay loop muted className="max-w-90% max-h-90%" />
      ) : (
        <Image src={src} alt={alt} fill className="object-contain" />
      )}
    </motion.div>
  );
}

// Usage example in pages: Use state to toggle <Lightbox /> conditionally.