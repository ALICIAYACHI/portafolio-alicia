"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface DeviceFrameProps {
  type: "laptop" | "phone";
  label: string;
  image?: string;
  images?: string[];
  alt?: string;
  large?: boolean;
}

export default function DeviceFrame({
  type,
  label,
  image,
  images,
  alt,
  large = false,
}: DeviceFrameProps) {
  const slides = images && images.length > 0 ? images : image ? [image] : [];
  const [currentIndex, setCurrentIndex] = useState(0);
  const [failedIndexes, setFailedIndexes] = useState<Record<number, boolean>>({});

  const hasMultiple = slides.length > 1;
  const activeSrc = slides[currentIndex];
  const hasError = failedIndexes[currentIndex];
  const imageAlt = alt || label;

  const handlePrev = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNext = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
  };

  const handleDot = (e: React.MouseEvent, idx: number) => {
    e.preventDefault();
    e.stopPropagation();
    setCurrentIndex(idx);
  };

  if (type === "phone") {
    return (
      <div className="flex flex-col items-center justify-center py-2">
        <div
          className={`relative rounded-[2.2rem] border-[4px] border-slate-900 dark:border-slate-200 bg-slate-900 shadow-lg overflow-hidden transition-all ${
            large ? "w-64 sm:w-72 aspect-[9/19]" : "w-44 sm:w-48 aspect-[9/19]"
          }`}
        >
          {/* Notch superior */}
          <div className="absolute top-2 left-1/2 -translate-x-1/2 w-16 h-3.5 bg-slate-900 rounded-full z-20" />

          {/* Pantalla */}
          <div className="w-full h-full bg-white dark:bg-slate-800 relative overflow-hidden flex items-center justify-center">
            {activeSrc && !hasError ? (
              <img
                src={activeSrc}
                alt={`${imageAlt} - pantalla ${currentIndex + 1}`}
                onError={() =>
                  setFailedIndexes((prev) => ({ ...prev, [currentIndex]: true }))
                }
                className="w-full h-full object-cover object-top transition-opacity duration-300"
              />
            ) : (
              <div className="p-4 text-center">
                <p className="font-bold text-xs text-slate-700 dark:text-slate-200">
                  {label}
                </p>
                <p className="text-[10px] text-slate-400 mt-1">App Móvil</p>
              </div>
            )}

            {hasMultiple && (
              <>
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Pantalla anterior"
                  className="absolute left-1.5 top-1/2 -translate-y-1/2 z-20 p-1 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Siguiente pantalla"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 z-20 p-1 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>

                <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/75">
                  {slides.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => handleDot(e, idx)}
                      aria-label={`Ver pantalla ${idx + 1}`}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === currentIndex
                          ? "w-4 bg-white"
                          : "w-1.5 bg-white/50 hover:bg-white/80"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        {hasMultiple && (
          <span className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
            {currentIndex + 1} / {slides.length}
          </span>
        )}
      </div>
    );
  }

  // Marco Laptop / Web con soporte de carrusel
  return (
    <div className="flex flex-col items-center w-full">
      <div className="w-full rounded-xl border-2 border-slate-900 dark:border-slate-600 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
        <div className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400 truncate">
            {label}
          </span>
        </div>

        <div className="aspect-video w-full relative overflow-hidden bg-slate-50 dark:bg-slate-950">
          {activeSrc && !hasError ? (
            <img
              src={activeSrc}
              alt={`${imageAlt} - vista ${currentIndex + 1}`}
              onError={() =>
                setFailedIndexes((prev) => ({ ...prev, [currentIndex]: true }))
              }
              className="w-full h-full object-cover object-top transition-opacity duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-4 text-center">
              <span className="font-bold text-sm text-slate-600 dark:text-slate-300">
                {label}
              </span>
            </div>
          )}

          {hasMultiple && (
            <>
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Vista anterior"
                className="absolute left-2 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                aria-label="Siguiente vista"
                className="absolute right-2 top-1/2 -translate-y-1/2 z-20 p-1.5 rounded-full bg-slate-900/75 text-white hover:bg-slate-900 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-900/75">
                {slides.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={(e) => handleDot(e, idx)}
                    aria-label={`Ver vista ${idx + 1}`}
                    className={`h-1.5 rounded-full transition-all ${
                      idx === currentIndex
                        ? "w-4 bg-white"
                        : "w-1.5 bg-white/50 hover:bg-white/80"
                    }`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </div>

      {hasMultiple && (
        <span className="mt-2 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
          {currentIndex + 1} / {slides.length}
        </span>
      )}
    </div>
  );
}