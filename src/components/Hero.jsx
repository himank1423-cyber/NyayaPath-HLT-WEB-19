import { ArrowRight, MapPin, ShieldCheck } from 'lucide-react';
import heroImage from '../assets/hero-courthouse-real.jpg';

export function Hero({ t, onExplore, onOpenDistricts }) {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative bg-[#173B66] overflow-hidden"
    >
      {/* Single semantic hero photograph: stacked above copy on mobile, full-bleed behind scrim on desktop */}
      <div className="relative w-full aspect-[16/10] sm:aspect-[16/8.5] lg:aspect-auto lg:static overflow-hidden bg-[#173B66]">
        <img
          src={heroImage}
          alt={t.hero.imageAlt}
          className="w-full h-full object-cover object-center lg:absolute lg:inset-0 lg:object-[62%_38%]"
        />
        <div
          className="lg:hidden absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#173B66] to-transparent"
          aria-hidden="true"
        />
      </div>
      <div
        className="hidden lg:block absolute inset-0 hero-scrim"
        aria-hidden="true"
      />

      {/* Foreground editorial content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-14 sm:pt-8 sm:pb-16 lg:py-24 xl:py-28">
        <div className="max-w-[36rem]">
          {/* Minimal eyebrow with saffron horizontal rule */}
          <div className="flex items-center gap-3 mb-5">
            <span
              className="w-8 h-[3px] bg-[#D99A32] shrink-0"
              aria-hidden="true"
            />
            <p className="text-xs sm:text-[0.8125rem] font-semibold uppercase tracking-[0.09em] text-[#F4D086]">
              {t.hero.eyebrow}
            </p>
          </div>

          <h1
            id="hero-heading"
            className="text-[2rem] sm:text-[2.5rem] lg:text-[3.05rem] font-bold text-white leading-[1.16] tracking-[-0.015em]"
          >
            {t.hero.headline}
          </h1>

          <p className="mt-5 text-[1.0625rem] sm:text-[1.15rem] text-[#E6EEF6] leading-[1.65] max-w-[33rem]">
            {t.hero.supporting}
          </p>

          {/* Clear, high-contrast, large tap-target CTAs */}
          <div className="mt-8 flex flex-col sm:flex-row sm:items-center gap-3.5">
            <button
              type="button"
              onClick={onExplore}
              className="inline-flex items-center justify-center gap-2.5 min-h-[52px] px-6 py-3 rounded-md bg-white text-[#173B66] font-semibold text-[0.96875rem] hover:bg-[#F7F5F0] transition-colors shadow-sm cursor-pointer"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onOpenDistricts}
              className="inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3 rounded-md border-[1.5px] border-white/80 bg-[#173B66]/45 text-white font-semibold text-[0.96875rem] hover:bg-white/15 hover:border-white transition-colors cursor-pointer"
            >
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t.hero.secondaryCta}</span>
            </button>
          </div>

          {/* Quiet honest privacy note */}
          <p className="mt-6 inline-flex items-center gap-2 text-xs sm:text-[0.8125rem] text-[#DCE5EF]">
            <ShieldCheck
              className="w-4 h-4 shrink-0 text-[#7EC4BF]"
              aria-hidden="true"
            />
            <span>{t.hero.privacyNote}</span>
          </p>
        </div>
      </div>

      {/* Subtle architectural bottom edge */}
      <div className="h-1 bg-[#287C78]" aria-hidden="true" />
    </section>
  );
}
