import { useState } from "react";
import { motion } from "framer-motion";
import { Music, MapPin } from "../components/Icons";
import Reveal, { ParallaxBlock } from "../components/Reveal";
import { wedding } from "../config";

export default function Footer() {
  const [copied, setCopied] = useState(false);

  const copyHashtag = async () => {
    try {
      await navigator.clipboard.writeText(wedding.hashtag);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard unavailable */
    }
  };

  return (
    <footer className="relative overflow-hidden px-6 pb-16 pt-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c59d5f]/40 to-transparent" />

      {/* Soft couple silhouette fade */}
      <ParallaxBlock
        speed={0.15}
        className="pointer-events-none absolute inset-x-0 bottom-0 top-8 opacity-[0.08]"
      >
        <img
          src="/assets/layers/layer-couple.png"
          alt=""
          className="mx-auto h-full max-w-md object-contain object-bottom"
        />
      </ParallaxBlock>

      <div className="relative z-10 mb-10 overflow-hidden py-3">
        <div
          className="flex w-max whitespace-nowrap"
          style={{ animation: "marquee 28s linear infinite" }}
        >
          {[0, 1].map((n) => (
            <span
              key={n}
              className="font-display px-4 text-sm uppercase tracking-[0.36em] text-[#8a7a68]"
            >
              {Array(5)
                .fill(`${wedding.hashtag}  ·  ${wedding.dateLabel}  ·  ${wedding.venue.name}  ·  `)
                .join("")}
            </span>
          ))}
        </div>
      </div>

      <Reveal className="relative z-10 mx-auto flex max-w-md flex-col items-center gap-5 text-center">
        <p className="font-script text-4xl leading-snug text-[#1a1814] sm:text-5xl">
          We eagerly await your gracious presence
        </p>

        <p className="text-[12px] font-medium uppercase tracking-[0.25em] text-[#7a6d60]">
          {wedding.compliments}
        </p>

        <div className="h-px w-28 bg-[#c59d5f]/40" />

        <div className="flex flex-wrap items-center justify-center gap-3">
          <motion.button
            type="button"
            onClick={copyHashtag}
            whileTap={{ scale: 0.96 }}
            className={`rounded-full border px-5 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors duration-500 ${
              copied
                ? "border-[#c59d5f] bg-[#1a1814] text-[#f6f0e6]"
                : "border-[#1a1814]/12 text-[#7a6d60] hover:border-[#1a1814]/25 hover:text-[#2c261f]"
            }`}
          >
            {copied ? "Copied ✓" : `${wedding.hashtag} · tap to copy`}
          </motion.button>

          <a
            href={wedding.venue.mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-1.5 rounded-full border border-[#1a1814]/12 px-5 py-2 text-[10px] uppercase tracking-[0.2em] text-[#7a6d60] hover:border-[#1a1814]/25 hover:text-[#1a1814] transition-colors"
          >
            <MapPin size={11} /> Metro Convention Map
          </a>
        </div>

        {/* Music credit badge */}
        <a
          href={wedding.music.youtubeUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 flex items-center gap-2 rounded-full border border-[#c59d5f]/25 bg-white/40 px-4 py-1.5 text-[10px] tracking-wide text-[#7a6d60] hover:text-[#1a1814] transition-colors"
        >
          <Music size={12} className="text-[#c59d5f]" />
          <span>Music: <strong>{wedding.music.title}</strong> (from 0:45) • {wedding.music.artist}</span>
        </a>
      </Reveal>
    </footer>
  );
}
