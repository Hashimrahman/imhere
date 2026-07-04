import { useEffect, useState } from 'react'

/* ==================================================================
   🤍  HUG ANIMATION — a slow embrace, centre-stage in front.

   Two soft crescent "arms" sweep in from opposite sides of the screen
   and close around a small warm glow in the middle — the one being
   held — then breathe gently: the arms tighten a touch as the glow
   swells. A little warmth rises with them. It sits in front of the
   card (pointer-events are off, so the button underneath still works).

   Everything you might want to change lives in the constants below
   and in the <style> block at the bottom — this component is fully
   self-contained, so tweaking timing or colour won't touch anything
   else in the app.
================================================================== */

// How long after the page loads before the embrace begins (ms).
// Set to 0 for immediate, or raise it for a longer pause before the
// arms sweep in. (See the note at the very bottom of this file if you'd
// rather trigger the hug from the button instead.)
const AUTO_DELAY_MS = 400

// The two arms. Each is a soft crescent — semi-transparent so it stays
// gentle; the blur softens the rest. Any CSS colour works.
const LEFT_ARM = 'rgba(200, 192, 255, 0.78)' // lavender
const RIGHT_ARM = 'rgba(162, 188, 249, 0.78)' // periwinkle

// The warm little glow the arms close around — the one being held.
const CENTER_GLOW =
  'radial-gradient(circle at 50% 45%, rgba(255,225,240,0.80) 0%, rgba(228,192,255,0.38) 46%, rgba(200,180,255,0) 72%)'

// A few motes of warmth that rise while the hug is held.
const PARTICLE_COUNT = 7

export default function HugAnimation() {
  const [hugging, setHugging] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setHugging(true), AUTO_DELAY_MS)
    return () => clearTimeout(t)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 flex items-center justify-center overflow-hidden"
    >
      {hugging && (
        <>
          {/* The warm centre — the one being held */}
          <span
            className="hug-glow absolute h-40 w-40 rounded-full"
            style={{ backgroundImage: CENTER_GLOW }}
          />

          {/* Left arm — a soft "(" crescent, opening toward the centre */}
          <span
            className="hug-arm hug-arm--left absolute h-[280px] w-[212px] rounded-full border-[22px]"
            style={{ borderColor: 'transparent', borderLeftColor: LEFT_ARM }}
          />
          {/* Right arm — a soft ")" crescent, opening toward the centre */}
          <span
            className="hug-arm hug-arm--right absolute h-[280px] w-[212px] rounded-full border-[22px]"
            style={{ borderColor: 'transparent', borderRightColor: RIGHT_ARM }}
          />

          {/* Warmth rising */}
          {Array.from({ length: PARTICLE_COUNT }).map((_, i) => (
            <span
              key={i}
              className="hug-mote absolute bottom-[42%] h-2 w-2 rounded-full bg-indigo-100/70 blur-[2px]"
              style={{
                left: `${44 + (i - PARTICLE_COUNT / 2) * 3.5}%`,
                animationDelay: `${1 + i * 0.5}s`,
              }}
            />
          ))}
        </>
      )}

      {/* ---- The hug's own animations (kept here so it's self-contained) ---- */}
      <style>{`
        .hug-arm, .hug-glow { opacity: 0; }

        /* --sx = where each arm settles, as a % of its own width.
           Negative on the left / positive on the right pushes the arms
           APART (more space around the glow); flip the signs to pull
           them in tighter. Threaded through every transform below so the
           arms never drift when the breathe takes over. */
        .hug-arm--left  { --sx: -6%; }
        .hug-arm--right { --sx: 6%; }

        /* Arms: slow sweep-in (once), then a gentle tightening breathe
           that starts right as the sweep finishes. */
        .hug-arm--left {
          animation:
            hug-in-left 2.2s ease-in-out forwards,
            hug-arm-pulse 8s ease-in-out 2.2s infinite;
        }
        .hug-arm--right {
          animation:
            hug-in-right 2.2s ease-in-out forwards,
            hug-arm-pulse 8s ease-in-out 2.2s infinite;
        }
        /* Glow: fades up as the arms arrive, then breathes in time. */
        .hug-glow {
          animation:
            hug-glow-in 2.2s ease-out forwards,
            hug-glow-pulse 8s ease-in-out 2.2s infinite;
        }

        @keyframes hug-in-left {
          from { transform: translateX(-160%); opacity: 0; }
          to   { transform: translateX(var(--sx)); opacity: 1; }
        }
        @keyframes hug-in-right {
          from { transform: translateX(160%); opacity: 0; }
          to   { transform: translateX(var(--sx)); opacity: 1; }
        }
        @keyframes hug-glow-in {
          from { opacity: 0; transform: scale(0.6); }
          to   { opacity: 0.9; transform: scale(1); }
        }

        /* The arms tighten a little as the glow swells, then ease back —
           holding their settle offset (--sx) the whole time. */
        @keyframes hug-arm-pulse {
          0%, 100% { transform: translateX(var(--sx)) scale(1); }
          50%      { transform: translateX(var(--sx)) scale(0.94); }
        }
        @keyframes hug-glow-pulse {
          0%, 100% { transform: scale(1);    opacity: 0.85; }
          50%      { transform: scale(1.08); opacity: 1; }
        }

        .hug-mote {
          opacity: 0;
          animation: hug-rise 6s ease-out infinite;
        }
        @keyframes hug-rise {
          0%   { transform: translateY(0) scale(0.5); opacity: 0; }
          20%  { opacity: 0.6; }
          100% { transform: translateY(-140px) scale(1); opacity: 0; }
        }

        /* Gentle on people who prefer reduced motion: the arms simply
           rest already-embraced, and the warmth motes stay still. */
        @media (prefers-reduced-motion: reduce) {
          .hug-arm  { animation: none; opacity: 1; transform: translateX(var(--sx)); }
          .hug-glow { animation: none; opacity: 1; transform: none; }
          .hug-mote { animation: none; opacity: 0; }
        }
      `}</style>
    </div>
  )
}

/* ------------------------------------------------------------------
   Prefer to trigger the hug from the "I'm still here" button instead
   of automatically? Two small changes:

   1) Here: accept a prop and use it in place of the timer —
        export default function HugAnimation({ active }) {
          ...
          return ( ...  {active && ( <> ...arms... </> )} ... )
        }
      (delete the useState/useEffect timer block above)

   2) In App.jsx: hold a state flag, flip it in handleStillHere, and
      pass it down —  <HugAnimation active={showHug} />
------------------------------------------------------------------ */
