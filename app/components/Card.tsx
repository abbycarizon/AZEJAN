"use client";

import { useState } from "react";
import Image from "next/image";

interface CardProps {
    name: string;
    img?: string;
    url?: string;
}

export default function Card({ name, img, url }: CardProps) {
    const [zoom, setZoom] = useState(false);

    return (
        <>
            {/* CARD */}
            <div className="bg-black/40 rounded-2xl p-4 shadow-lg flex flex-col items-center text-center border border-white/20">
                {img && (
                    <div
                        className="w-full h-[420px] overflow-hidden rounded-xl cursor-pointer relative"
                        onClick={() => setZoom(true)}
                    >
                        <Image
                            src={img}
                            alt={name}
                            fill
                            className="object-cover transition-transform duration-300 hover:scale-105"
                            sizes="(max-width: 768px) 100vw, 33vw"
                            priority={false}
                        />
                    </div>
                )}

                {url && (
                    <a
                        href={url}
                        target="_blank"
                        className="text-white font-semibold mt-4 underline"
                    >
                        View {name}
                    </a>
                )}

                <p className="mt-4 text-white font-semibold text-lg">{name}</p>
            </div>

            {/* ZOOM OVERLAY */}
            {zoom && img && (
                <div
                    onClick={() => setZoom(false)}
                    className="fixed inset-0 bg-black/80 backdrop-blur-sm flex justify-center items-center z-[9999] cursor-zoom-out"
                >
                    <Image
                        src={img}
                        alt={name}
                        width={1200} // full-size zoom
                        height={800}
                        className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl animate-zoomIn"
                    />
                </div>
            )}
        </>
    );
}
