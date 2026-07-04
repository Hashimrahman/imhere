import HugAnimation from './HugAnimation.jsx'

/* ==================================================================
   ✏️  YOUR WORDS
   These are the only lines you'll likely want to change. Edit them
   here — nothing else needs to move.
================================================================== */

// The one sincere line at the top.
const OPENING_LINE = "Hey Pathuuuu.... 🤍"

// The quiet, steady line underneath.
const QUIET_LINE = "Veshmikandaa ttoo 🌚🌙"

// The gentle button. It doesn't do anything when tapped — it's just
// there, a steady presence.
const BUTTON_LABEL = "Njn Ind tto koode.. 🫂🤍"

/* ================================================================== */

export default function App() {
  return (
    <main className="calm-bg flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-6 py-16">
      {/* The embrace — drifts in and settles in front, centre-stage */}
      <HugAnimation />

      {/* Soft glass card */}
      <section className="soft-rise relative z-10 flex w-full max-w-md flex-col items-center rounded-[2rem] border border-white/10 bg-white/[0.04] px-8 py-14 text-center shadow-2xl shadow-black/40 backdrop-blur-xl sm:px-12">
        {/* Opening line */}
        <h1 className="text-xl font-light leading-relaxed tracking-wide text-indigo-50/90 sm:text-2xl">
          {OPENING_LINE}
        </h1>

        {/* Open space where the embrace settles. The hug itself renders
            in front (see HugAnimation.jsx); this just keeps the card's
            calm, airy proportions — roughly the old orb's footprint. */}
        <div className="my-14 h-56" aria-hidden="true" />

        {/* Quiet, steady line */}
        <p className="soft-rise max-w-xs text-sm font-light leading-relaxed text-indigo-100/60 sm:text-base">
          {QUIET_LINE}
        </p>

        {/* Gentle button — present, but does nothing when tapped */}
        <button
          type="button"
          className="mt-10 rounded-full border border-white/10 bg-white/[0.03] px-6 py-2.5 text-sm font-light text-indigo-100/80 transition-all duration-500 hover:bg-white/[0.07] hover:text-indigo-50 focus:outline-none focus-visible:ring-1 focus-visible:ring-indigo-300/40 active:scale-[0.98]"
        >
          {BUTTON_LABEL}
        </button>
      </section>
    </main>
  )
}
