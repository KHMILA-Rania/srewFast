import React, { useState } from "react";
import { ArrowRight, Star, X } from "lucide-react";

const HeroSection = () => {
  const [showBanner, setShowBanner] = useState(true);

  const customerImages = [
    "https://i.pravatar.cc/150?img=1",
    "https://i.pravatar.cc/150?img=2",
    "https://i.pravatar.cc/150?img=3",
    "https://i.pravatar.cc/150?img=4",
  ];

  return (
    <section className="relative w-full bg-neutral-100 dark:bg-neutral-900 overflow-hidden">
      <div className="mx-auto max-w-[85rem] px-4 py-16 sm:px-6 lg:px-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl font-bold tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-6xl lg:text-7xl">
                Equip Your Projects with{" "}
                <span className="text-orange-500">ScrewFast</span>
              </h1>
              <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-xl">
                Top-quality hardware tools and expert construction services for every project need.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4">
              <button className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-base font-medium text-white transition hover:bg-orange-600">
                Start Exploring
                <ArrowRight size={20} />
              </button>
              <button className="inline-flex items-center gap-2 rounded-lg bg-neutral-200 px-6 py-3 text-base font-medium text-neutral-800 transition hover:bg-neutral-300 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700">
                Contact Sales Team
              </button>
            </div>

            {/* Social Proof */}
            <div className="flex items-center gap-6">
              {/* Customer Avatars */}
              <div className="flex items-center">
                {customerImages.map((img, index) => (
                  <img
                    key={index}
                    src={img}
                    alt={`Customer ${index + 1}`}
                    className="h-10 w-10 rounded-full border-2 border-white dark:border-neutral-900 -ml-3 first:ml-0"
                  />
                ))}
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-800 dark:bg-neutral-700 border-2 border-white dark:border-neutral-900 -ml-3 text-xs font-semibold text-white">
                  7K+
                </div>
              </div>

              {/* Rating */}
              <div className="border-l border-neutral-300 dark:border-neutral-700 pl-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className={i < 4 ? "fill-orange-500 text-orange-500" : "fill-orange-500 text-orange-500 opacity-50"}
                    />
                  ))}
                </div>
                <p className="mt-1 text-sm font-semibold text-neutral-900 dark:text-neutral-100">
                  4.8 <span className="font-normal text-neutral-600 dark:text-neutral-400">/ 5</span>
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-400">
                  From Over <span className="font-semibold">12.8k</span> Reviews
                </p>
              </div>
            </div>
          </div>

          {/* Right Content - Hero Image */}
          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-neutral-900">
              {/* Decorative lines */}
              <div className="absolute top-0 right-0 w-1/2 h-1/2">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute border-t border-neutral-700"
                    style={{
                      top: `${i * 12}%`,
                      right: 0,
                      width: `${100 - i * 12}%`,
                      transform: 'rotate(-15deg)',
                      transformOrigin: 'top right'
                    }}
                  />
                ))}
              </div>

              {/* Large A Logo */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative">
                  <svg viewBox="0 0 200 200" className="w-64 h-64">
                    {/* Letter A */}
                    <path
                      d="M 60 180 L 100 40 L 140 180 M 75 120 L 125 120"
                      stroke="white"
                      strokeWidth="12"
                      fill="none"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {/* Golden swoosh */}
                    <path
                      d="M 50 110 Q 100 90 150 110"
                      stroke="#f97316"
                      strokeWidth="8"
                      fill="none"
                      strokeLinecap="round"
                    />
                  </svg>
                  
                  {/* Plane icon */}
                  <div className="absolute -top-8 -right-12 text-white transform rotate-45">
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                    </svg>
                  </div>
                </div>
              </div>

              {/* Decorative geometric shapes at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-center gap-2 p-4">
                <div className="w-16 h-16 bg-orange-500 rounded-lg transform rotate-45"></div>
                <div className="w-12 h-12 bg-orange-400 rounded-full"></div>
                <div className="w-20 h-20 bg-orange-600 transform -skew-x-12"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Banner */}
      {showBanner && (
        <div className="relative bg-neutral-800 dark:bg-neutral-950">
          <div className="mx-auto max-w-[85rem] px-4 py-4 sm:px-6 lg:px-16">
            <div className="flex items-center justify-center gap-4">
              <button className="flex items-center gap-2 text-sm font-medium text-white hover:text-orange-500 transition">
                Explore ScrewFast on GitHub
                <ArrowRight size={16} />
              </button>
              <button
                onClick={() => setShowBanner(false)}
                className="absolute right-4 p-1 text-neutral-400 hover:text-white transition"
              >
                <X size={20} />
              </button>
            </div>
          </div>
          
          {/* Decorative pattern */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-10">
            <div className="absolute -right-20 -top-20 w-40 h-40 border-4 border-orange-500 rounded-full"></div>
            <div className="absolute -left-20 -bottom-20 w-60 h-60 border-4 border-orange-500 transform rotate-45"></div>
          </div>
        </div>
      )}
    </section>
  );
};

export default HeroSection;