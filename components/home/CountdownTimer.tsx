"use client";

import { useEffect, useState } from "react";

const TARGET_DATE = new Date("2026-07-15T00:00:00").getTime();

function pad(n: number) {
  return String(n).padStart(2, "0");
}

interface TimeLeft {
  d: string;
  h: string;
  m: string;
  s: string;
}

const ZERO: TimeLeft = { d: "00", h: "00", m: "00", s: "00" };

export default function CountdownTimer() {
  const [time, setTime] = useState<TimeLeft>(ZERO);

  useEffect(() => {
    const tick = () => {
      const diff = Math.max(0, TARGET_DATE - Date.now());
      setTime({
        d: pad(Math.floor(diff / 86400000)),
        h: pad(Math.floor((diff % 86400000) / 3600000)),
        m: pad(Math.floor((diff % 3600000) / 60000)),
        s: pad(Math.floor((diff % 60000) / 1000)),
      });
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const units = [
    { label: "Días", value: time.d },
    { label: "Horas", value: time.h },
    { label: "Min", value: time.m },
    { label: "Seg", value: time.s },
  ];

  return (
    <div className="flex items-center gap-3 sm:gap-5">
      {units.map(({ label, value }, i) => (
        <div key={label} className="flex items-center gap-3 sm:gap-5">
          <div className="text-center">
            <div className="font-display text-3xl font-extrabold tabular-nums text-accent sm:text-4xl">
              {value}
            </div>
            <div className="mt-0.5 text-xs font-medium uppercase tracking-wider text-gray-500">
              {label}
            </div>
          </div>
          {i < 3 && (
            <span className="mb-4 text-2xl font-bold text-accent/50">:</span>
          )}
        </div>
      ))}
    </div>
  );
}
