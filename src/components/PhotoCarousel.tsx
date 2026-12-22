"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";

const photos = [
    { src: "/IMG_9113.JPG", alt: "Asim Shirinov smiling in front of autumn trees at night" },
    { src: "/IMG_8766.JPG", alt: "Hands typing at a desk with code on the monitor and network cables around the keyboard" },
    { src: "/IMG_0156.JPG", alt: "Sign for the Hilles building at Harvard, 59 Shepard St." },
    { src: "/skating.jpg", alt: "Asim Shirinov smiling in a fur hat and black jacket on a snowy night" },
    { src: "/IMG_8544.JPG", alt: "Google office building seen from the street" },
    { src: "/IMG_8596.JPG", alt: "Sunset at the end of an alley beside an ivy-covered wall" },
    { src: "/IMG_9538.JPG", alt: "Orchestra performing on stage in a concert hall" },
    { src: "/IMG_9721.JPG", alt: "Log bridge over a stream in a snowy forest" },
];

export default function PhotoCarousel() {
    const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

    const handleClick = () => {
        setCurrentPhotoIndex((prevIndex) => (prevIndex + 1) % photos.length);
    };

    const currentPhoto = photos[currentPhotoIndex];

    const getNextPhotos = (count: number) => {
        return Array.from({ length: count }, (_, i) => {
            const index = (currentPhotoIndex + i + 1) % photos.length;
            return photos[index];
        });
    };

    const nextPhotos = getNextPhotos(3);

    return (
        <div className="shrink-0 relative">
            <button
                type="button"
                aria-label={`${currentPhoto.alt}. Show next photo`}
                className="relative block w-28 h-28 sm:w-40 sm:h-40 cursor-pointer group"
                onClick={handleClick}
            >
                {nextPhotos.map((photo, index) => (
                    <span
                        key={`fan-${index}`}
                        className={`absolute inset-0 w-full h-full rounded-2xl bg-neutral-200 overflow-hidden transition-all duration-300 pointer-events-none ${index === 0
                            ? "opacity-0 group-hover:opacity-60 group-hover:rotate-[-6deg] group-hover:-translate-x-1 group-hover:-translate-y-1"
                            : index === 1
                                ? "opacity-0 group-hover:opacity-60 group-hover:rotate-[6deg] group-hover:translate-x-1 group-hover:-translate-y-1"
                                : "opacity-0 group-hover:opacity-60 group-hover:rotate-[-3deg] group-hover:-translate-x-0.5 group-hover:translate-y-1"
                            }`}
                        style={{ zIndex: index + 1 }}
                    >
                        <Image
                            src={photo.src}
                            alt=""
                            fill
                            className="object-cover"
                            sizes="(max-width: 640px) 112px, 160px"
                            draggable={false}
                        />
                    </span>
                ))}

                <span className="relative z-10 block w-full h-full rounded-2xl bg-neutral-200 overflow-hidden shadow-[0_0_0_4px_#f5f5f5,0_16px_32px_-4px_rgb(0_0_0/0.25)]">
                    <Image
                        src={currentPhoto.src}
                        alt={currentPhoto.alt}
                        fill
                        className="object-cover"
                        priority
                        sizes="(max-width: 640px) 112px, 160px"
                        draggable={false}
                    />
                </span>

                <span className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-black/0 group-hover:bg-black/10 transition-all duration-200">
                    <ChevronRight className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/40 rounded-full p-0.5 w-6 h-6 sm:w-8 sm:h-8" strokeWidth={2.5} />
                </span>
            </button>
            <p className="mt-3 w-28 sm:w-40 text-center text-sm text-neutral-600 tabular-nums" aria-live="polite">
                {currentPhotoIndex + 1}/{photos.length}
            </p>
        </div>
    );
}
