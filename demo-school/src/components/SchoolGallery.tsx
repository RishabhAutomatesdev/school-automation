"use client";

import { useState, useEffect } from "react";

interface GalleryImage {
  id: string;
  title: string;
  url: string;
}

const DEFAULT_IMAGES: GalleryImage[] = [
  { id: "1", title: "Main Campus Building", url: "https://images.unsplash.com/photo-1580582932707-520aed937b7b?w=600&q=80" },
  { id: "2", title: "Science & Computer Lab", url: "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=600&q=80" },
  { id: "3", title: "Annual Sports & Events", url: "https://images.unsplash.com/photo-1577896851231-70ef18881754?w=600&q=80" },
];

export default function SchoolGallery() {
  const [images, setImages] = useState<GalleryImage[]>(DEFAULT_IMAGES);

  useEffect(() => {
    const saved = localStorage.getItem("demo_school_images");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setImages([...parsed, ...DEFAULT_IMAGES]);
        }
      } catch {
        // ignore invalid json
      }
    }
  }, []);

  return (
    <section id="gallery" className="relative z-10 max-w-6xl mx-auto w-full py-10 px-6">
      <h3 className="text-xl font-bold text-white mb-4">School Campus Gallery</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        {images.map((img) => (
          <div
            key={img.id}
            className="bg-slate-800/80 rounded-2xl border border-white/15 overflow-hidden shadow-lg"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={img.url} alt={img.title} className="w-full h-44 object-cover" />
            <p className="p-3.5 text-sm font-medium text-slate-200">{img.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
