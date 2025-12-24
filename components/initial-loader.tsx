"use client";

import React from "react";
import { useEffect, useState } from "react";

export function InitialLoader({ children }: { children: React.ReactNode }) {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsReady(true);
    }, 1200); // ~1.2s để user kịp thấy animation

    return () => clearTimeout(timer);
  }, []);

  if (!isReady) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-secondary px-6">
        <div className="relative max-w-xl border-4 border-black bg-white p-8 brutalist-shadow-lg overflow-hidden">
          {/* Animated accent blocks */}
          <div className="pointer-events-none">
            <div className="absolute -top-6 -left-6 h-10 w-10 border-4 border-black bg-yellow-500 brutalist-shadow animate-bounce" />
            <div className="absolute -bottom-6 -right-6 h-14 w-14 border-4 border-black bg-primary brutalist-shadow animate-pulse" />
          </div>

          <div className="space-y-6">
            <div className="inline-block border-4 border-black bg-yellow-500 px-4 py-2 brutalist-shadow">
              <p className="text-xs font-black uppercase tracking-[0.2em]">
                Portfolio is loading
              </p>
            </div>

            <h1 className="text-3xl font-black uppercase leading-tight tracking-tighter md:text-4xl">
              Preparing{" "}
              <span className="bg-black px-2 text-primary-foreground">
                Phan Duy Tam
              </span>{" "}
              experience
            </h1>

            <p className="text-sm font-bold text-muted-foreground md:text-base">
              Assembling brutalist interface, performance insights, and case
              studies. Just a moment.
            </p>

            {/* Progress bar style loader */}
            <div className="mt-4 border-4 border-black bg-secondary brutalist-shadow-sm">
              <div className="h-4 w-full overflow-hidden bg-white">
                <div className="h-full w-1/2 bg-black animate-[loading-stripe_1s_linear_infinite]" />
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 text-xs font-black uppercase text-muted-foreground">
              <span className="border-2 border-black bg-secondary px-2 py-1">
                React
              </span>
              <span className="border-2 border-black bg-secondary px-2 py-1">
                Next.js
              </span>
              <span className="border-2 border-black bg-secondary px-2 py-1">
                TypeScript
              </span>
              <span className="border-2 border-black bg-secondary px-2 py-1">
                Portfolio
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
