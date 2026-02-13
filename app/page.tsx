"use client";

import { useMemo, useState } from "react";

type PromptStep = {
  question: string;
  noText: string;
  yesText: string;
};

const PROMPTS: PromptStep[] = [
  {
    question: "Will you be my Valentine?",
    noText: "No",
    yesText: "Yes",
  },
  {
    question: "Are you sure? My heart already picked you.",
    noText: "Still no",
    yesText: "Okay yes",
  },
  {
    question: "Plot twist: saying yes unlocks unlimited hugs.",
    noText: "No hugs",
    yesText: "Need hugs",
  },
  {
    question: "Final offer: flowers, snacks, and me being extra nice.",
    noText: "Tiny no",
    yesText: "Deal",
  },
  {
    question:
      "I lied you have no choice but to say yes. (let's how good your eyes are)",
    noText: "No",
    yesText: "I give up",
  },
];

const CELEBRATION_COLORS = [
  "#ef476f",
  "#ffd166",
  "#06d6a0",
  "#118ab2",
  "#f78c6b",
  "#f9c74f",
  "#ff6b6b",
  "#ff4d8d",
];

const GIF_URL =
  "https://media.giphy.com/media/v1.Y2lkPWVjZjA1ZTQ3NGtjeDFseXB4MzQ5NTYydHF1cDM0d3Nmb3RidXY3ZHpzcG96NmJ2ZCZlcD12MV9naWZzX3NlYXJjaCZjdD1n/oDzZcpDm6AYKI/giphy.gif";

function seededValue(index: number, min: number, max: number, salt: number) {
  const normalized =
    Math.abs(Math.sin(index * 12.9898 + salt) * 43758.5453) % 1;
  return min + normalized * (max - min);
}

function ConfettiOverlay() {
  const pieces = useMemo(
    () =>
      Array.from({ length: 120 }, (_, index) => ({
        id: index,
        left: seededValue(index, 0, 100, 1.1),
        delay: seededValue(index, 0, 1.2, 2.2),
        duration: seededValue(index, 2.6, 4.8, 3.3),
        drift: seededValue(index, -11, 11, 4.4),
        rotate: seededValue(index, 0, 720, 5.5),
        size: seededValue(index, 8, 16, 6.6),
        color: CELEBRATION_COLORS[index % CELEBRATION_COLORS.length],
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {pieces.map((piece) => (
        <span
          key={piece.id}
          className="absolute -top-10 rounded-sm"
          style={{
            left: `${piece.left}%`,
            width: `${piece.size}px`,
            height: `${piece.size * 0.6}px`,
            backgroundColor: piece.color,
            animation: `confetti-fall ${piece.duration}s ease-in ${piece.delay}s forwards`,
            transform: `translateX(${piece.drift}px) rotate(${piece.rotate}deg)`,
          }}
        />
      ))}

      <style>{`
        @keyframes confetti-fall {
          0% {
            opacity: 0;
            transform: translate3d(0, -10vh, 0) rotate(0deg);
          }
          8% {
            opacity: 1;
          }
          100% {
            opacity: 0.95;
            transform: translate3d(0, 110vh, 0) rotate(700deg);
          }
        }
      `}</style>
    </div>
  );
}

function HeartsOverlay() {
  const hearts = useMemo(
    () =>
      Array.from({ length: 28 }, (_, index) => ({
        id: index,
        left: seededValue(index, 5, 95, 7.1),
        delay: seededValue(index, 0, 1.6, 8.2),
        duration: seededValue(index, 2.8, 5.2, 9.3),
        size: seededValue(index, 16, 34, 10.4),
        sway: seededValue(index, -26, 26, 11.5),
        opacity: seededValue(index, 0.5, 0.95, 12.6),
      })),
    [],
  );

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {hearts.map((heart) => (
        <span
          key={heart.id}
          className="absolute -bottom-10 select-none text-pink-500"
          style={{
            left: `${heart.left}%`,
            opacity: heart.opacity,
            fontSize: `${heart.size}px`,
            animation: `heart-rise ${heart.duration}s ease-out ${heart.delay}s infinite`,
            transform: `translateX(${heart.sway}px)`,
          }}
        >
          ♥
        </span>
      ))}

      <style>{`
        @keyframes heart-rise {
          0% {
            opacity: 0;
            transform: translate3d(0, 12vh, 0) scale(0.8);
          }
          10% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translate3d(0, -115vh, 0) scale(1.15);
          }
        }
      `}</style>
    </div>
  );
}

export default function Home() {
  const [noCount, setNoCount] = useState(0);
  const [accepted, setAccepted] = useState(false);

  const step = PROMPTS[Math.min(noCount, PROMPTS.length - 1)];
  const yesScale = Math.min(1 + noCount * 0.17, 2.8);
  const noScale = Math.max(1 - noCount * 0.12, 0.25);

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-linear-to-b from-rose-50 via-pink-100 to-rose-200 px-4 py-12">
      <div className="pointer-events-none absolute inset-0 opacity-50 [background:radial-gradient(circle_at_top,#ffffff_0%,transparent_60%)]" />

      {accepted && <ConfettiOverlay />}
      {accepted && <HeartsOverlay />}
      {accepted && (
        <div className="pointer-events-none absolute h-lg w-lg rounded-full bg-radial-[at_center] from-pink-300/55 via-rose-200/20 to-transparent blur-2xl animate-pulse" />
      )}

      <section className="relative z-10 w-full max-w-xl rounded-3xl border border-rose-200/80 bg-white/80 p-6 text-center shadow-2xl backdrop-blur-sm sm:p-8">
        <img
          src={GIF_URL}
          alt="Cute valentine gif"
          className="mx-auto mb-6 h-56 w-56 rounded-2xl object-cover shadow-lg sm:h-64 sm:w-64"
        />

        {!accepted ? (
          <>
            <h1 className="text-2xl font-bold text-rose-700 sm:text-4xl">
              {step.question}
            </h1>

            <div className="mt-8 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setAccepted(true)}
                className="rounded-full bg-rose-600 px-7 py-3 font-semibold text-white shadow-md transition hover:bg-rose-500"
                style={{ transform: `scale(${yesScale})` }}
              >
                {step.yesText}
              </button>

              <button
                type="button"
                onClick={() => setNoCount((current) => current + 1)}
                className="rounded-full border border-rose-300 bg-white px-6 py-3 font-medium text-rose-700 transition hover:bg-rose-50"
                style={{
                  transform: `scale(${noScale})`,
                  opacity: Math.max(noScale, 0.35),
                }}
              >
                {step.noText}
              </button>
            </div>
          </>
        ) : (
          <div className="space-y-4 py-3">
            <p className="mx-auto w-fit rounded-full bg-pink-100 px-4 py-1 text-xs font-semibold tracking-[0.2em] text-pink-700 uppercase">
              Date Locked In
            </p>
            <h1 className="animate-bounce text-3xl font-extrabold text-rose-700 sm:text-5xl">
              Yessss! You just made my day.
            </h1>
            <p className="text-base text-rose-700 sm:text-lg">
              Valentine&apos;s date officially confirmed.
            </p>
            <p className="text-sm font-medium text-pink-600 sm:text-base">
              I owe you flowers, chocolate, and my best outfit.
            </p>
          </div>
        )}
      </section>
    </main>
  );
}
