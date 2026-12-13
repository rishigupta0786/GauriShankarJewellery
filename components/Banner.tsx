"use client";

import { useEffect, useState } from "react";
import JewelleryHero from "./JewelleryHero";
import Image from "next/image";
import leftpeacock from "@/public/16190.png";
import rightpeacock from "@/public/16191.png";
import Particles from "@/components/Particles";

type MetalPrices = {
  gold: Record<string, number>;
  silver: number;
};

export default function Banner() {
  const [prices, setPrices] = useState<MetalPrices | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const fetchPrices = async () => {
      try {
        const res = await fetch("/api/metal-prices");
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        setPrices(await res.json());
        setFailed(false);
      } catch (err) {
        console.error("Failed to fetch metal prices:", err);
        setFailed(true);
      }
    };

    fetchPrices();
    const interval = setInterval(fetchPrices, 300000); // 5 min
    return () => clearInterval(interval);
  }, []);

  const fmt = (n: number) => `₹${Math.round(n).toLocaleString("en-IN")}`;
  const placeholder = failed ? "Unavailable" : "Loading...";

  return (
    <section
      className="
        h-[70vh]        
        lg:h-[80vh]
        sticky 
        top-0
        py-10
        z-10
        flex flex-col
        items-center justify-around
        bg-linear-to-b from-gray-900 to-gray-950
        text-amber-300
        overflow-hidden
      "
    >
      {/* Particles Background */}
      <div className="absolute inset-0 z-0">
        <Particles
          className="w-full h-full"
          particleColors={["#ffca32", "#ffca32"]}
          particleCount={350}
          particleSpread={8}
          speed={0.15}
          particleBaseSize={100}
          moveParticlesOnHover={false}
          alphaParticles={true}
          disableRotation={false}
        />
      </div>

      {/* Main content container */}
      <div className="w-full flex items-center justify-evenly relative z-10 mt-5">
        <div className=" hidden md:flex justify-start">
          <Image src={leftpeacock} alt="left" width={250} />
        </div>
        <div className="flex-none mt-5 mx-4 lg:mx-8 relative z-10">
          <JewelleryHero />
        </div>
        <div className=" hidden md:flex justify-end relative z-10">
          <Image src={rightpeacock} alt="right" width={250} />
        </div>
      </div>

      {/* Prices Container - Pushed to the bottom */}
      <div className="w-full flex flex-col sm:flex-row items-center justify-center gap-4 px-4  -mb-15 relative z-10">
        <div className="group relative flex items-center justify-center px-6 py-3 border border-gray-700 rounded-xl bg-gray-800/70 backdrop-blur-md shadow-lg hover:shadow-[0_0_15px_5px_rgba(255,191,0,0.8)] transition-all duration-300 cursor-default">
          <span className="font-sans text-sm text-amber-400 font-medium">
            GOLD (24K) :- {prices ? `${fmt(prices.gold["24K"])}/g` : placeholder}
          </span>
          {prices && (
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 transition-opacity duration-200 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 w-52 rounded-xl border border-amber-500/40 bg-gray-900/95 backdrop-blur-md p-3 shadow-xl z-20">
              <p className="text-xs text-gray-400 mb-2 text-center">Gold rate per gram (India)</p>
              {Object.entries(prices.gold).map(([k, v]) => (
                <div key={k} className="flex justify-between text-sm text-amber-300 py-0.5">
                  <span>{k}</span>
                  <span className="font-medium">{fmt(v)}/g</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-center px-6 py-3 border border-gray-700 rounded-xl bg-gray-800/70 backdrop-blur-md shadow-lg hover:shadow-[0_0_15px_5px_rgba(192,192,192,0.8)] transition-all duration-300">
          <span className="font-sans text-sm text-gray-300 font-medium">
            SILVER :- {prices ? `${fmt(prices.silver)}/g` : placeholder}
          </span>
        </div>
      </div>
    </section>
  );
}