import { motion } from "framer-motion";
import Reveal, { ParallaxBlock } from "../components/Reveal";
import { wedding } from "../config";

export default function InviteMessage() {
  return (
    <section className="relative overflow-hidden px-6 py-28">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#c59d5f]/40 to-transparent" />

      {/* Soft floating bouquet watermark */}
      <ParallaxBlock
        speed={0.22}
        className="pointer-events-none absolute -right-8 top-10 opacity-[0.07] sm:right-8"
      >
        <img
          src="/assets/layers/layer-05-bouquet.png"
          alt=""
          className="w-40 rotate-12 sm:w-52"
        />
      </ParallaxBlock>

      <Reveal className="mx-auto flex max-w-xl flex-col items-center text-center">
        {/* Bismillah Calligraphy */}
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="font-arabic text-2xl md:text-3xl leading-relaxed tracking-wider text-[#6e6256]"
        >
          {wedding.verse.arabic}
        </motion.p>

        <p className="mt-2 font-display text-xs italic tracking-wider text-[#8a7a68]">
          {wedding.bismillahTranslation}
        </p>

        {/* Divider with golden diamond */}
        <div className="mt-6 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-[#c59d5f]/40" />
          <span className="text-xs text-[#c59d5f]">✦</span>
          <div className="h-px w-16 bg-[#c59d5f]/40" />
        </div>

        {/* Guardianship & Blessings */}
        <div className="mt-7 flex flex-col gap-2 rounded-2xl border border-[#c59d5f]/20 bg-[#fffaf4]/60 p-6 shadow-[0_10px_30px_rgba(40,30,20,0.04)] backdrop-blur-sm">
          <p className="font-display text-sm md:text-base font-medium tracking-wide text-[#2c261f]">
            {wedding.guardianship}
          </p>

          <div className="mx-auto my-1 h-px w-12 bg-[#1a1814]/10" />

          <p className="font-display text-xs md:text-sm text-[#6e6256]">
            {wedding.blessings}
          </p>

          <p className="mt-1 font-display text-base font-semibold tracking-widest text-[#9e2a2b]">
            {wedding.salawat}
          </p>
        </div>

        {/* Host Parents */}
        <div className="mt-8 flex flex-col gap-1.5">
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#8a7a68]">
            {wedding.groomParents}
          </p>
          <span className="font-script text-base text-[#c59d5f]">&</span>
          <p className="text-[11px] uppercase tracking-[0.25em] text-[#8a7a68]">
            {wedding.brideParents}
          </p>
        </div>

        {/* Invitation Solicitation */}
        <p className="mt-8 font-display text-lg md:text-xl leading-relaxed text-[#3d342c]">
          {wedding.verse.invitation}
        </p>

        {/* Bride & Groom Feature Card */}
        <div className="mt-8 w-full rounded-[1.75rem] border border-[#c59d5f]/30 bg-[#fffaf4]/85 p-8 shadow-[0_20px_50px_rgba(60,45,30,0.08)]">
          <p className="font-script text-4xl sm:text-5xl text-[#1a1814]">
            {wedding.groomFull}
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest text-[#7a6d60]">
            ({wedding.groomDegree})
          </p>

          <div className="my-4 flex items-center justify-center gap-3">
            <div className="h-px w-14 bg-[#c59d5f]/40" />
            <span className="font-script text-2xl text-[#c59d5f]">with</span>
            <div className="h-px w-14 bg-[#c59d5f]/40" />
          </div>

          <p className="font-script text-4xl sm:text-5xl text-[#1a1814]">
            {wedding.brideFull}
          </p>
          <p className="mt-1 text-xs uppercase tracking-widest text-[#7a6d60]">
            ({wedding.brideDegree})
          </p>

          <p className="mt-5 font-display text-sm tracking-[0.3em] uppercase text-[#9e2a2b]">
            Insha Allah
          </p>
        </div>

        {/* Reception Date & Venue Summary */}
        <div className="mt-9 flex flex-col items-center gap-1.5 font-display text-base text-[#2c261f]">
          <p className="font-semibold text-lg text-[#1a1814]">
            {wedding.dateLabel}
          </p>
          <p className="text-xs uppercase tracking-widest text-[#7a6d60]">
            ({wedding.hijriDate})
          </p>
          <p className="mt-1 font-medium text-[#1a1814]">
            {wedding.timeLabel}
          </p>
          <p className="mt-1 text-xs max-w-sm text-[#5c5146]">
            {wedding.venue.name}, {wedding.venue.address}
          </p>
        </div>

        {/* Best Compliments */}
        <div className="mt-10 rounded-full border border-[#1a1814]/10 bg-white/40 px-6 py-2.5">
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#7a6d60]">
            {wedding.compliments}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
