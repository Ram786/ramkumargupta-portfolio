'use client';

import React, { useEffect, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { EVENT_SEQUENCE_STEPS } from '@/content/portfolio';

interface EventOrderFigureProps {
  showBenchmarkLink?: boolean;
}

function SolidCarton({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(0.79)`}
      stroke="var(--carton-stroke)"
      strokeWidth="1.6"
      strokeLinejoin="round"
    >
      <path fill="var(--carton-left)" d="M-54-51 0-21 0 30 -54 0Z" />
      <path fill="var(--carton-right)" d="M0-21 54-51 54 0 0 30Z" />
      <path fill="var(--carton-top)" d="M-54-51 0-81 54-51 0-21Z" />
      <path
        fill="var(--carton-tape)"
        stroke="none"
        d="M-33-64 L-20-71 35-41 23-34 Z M23-34 L35-41 35-20 23-13 Z"
      />
      <path d="M-44-12l18 10m-18 -4 12 7" strokeWidth="2" />
      <path d="M-53-50L0-21 53-50" fill="none" />
    </g>
  );
}

function GhostCarton({ x, y }: { x: number; y: number }) {
  return (
    <g
      transform={`translate(${x} ${y}) scale(0.79)`}
      stroke="var(--fig-ghost-stroke)"
      strokeWidth="1.6"
      strokeLinejoin="round"
      strokeDasharray="5 4"
      opacity="0.86"
    >
      <path fill="var(--fig-ghost-fill)" d="M-54-51 0-21 0 30 -54 0Z" />
      <path fill="var(--fig-ghost-fill)" d="M0-21 54-51 54 0 0 30Z" />
      <path fill="var(--fig-ghost-fill)" d="M-54-51 0-81 54-51 0-21Z" />
    </g>
  );
}

export function EventOrderFigure({
  showBenchmarkLink = true,
}: EventOrderFigureProps) {
  // Default to step 3 (final state) so initial SSR and no-JS view show the complete example.
  const [step, setStep] = useState<number>(3);
  const [hasInteracted, setHasInteracted] = useState<boolean>(false);
  const [isReplaying, setIsReplaying] = useState<boolean>(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const rawId = useId();
  const gridPatternId = `grid-${rawId.replace(/[^a-zA-Z0-9_-]/g, '')}`;

  const current = EVENT_SEQUENCE_STEPS[step] ?? EVENT_SEQUENCE_STEPS[3];

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, []);

  const stopReplay = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setIsReplaying(false);
  };

  const selectStep = (nextStep: number) => {
    stopReplay();
    setHasInteracted(true);
    setStep(nextStep);
  };

  const handleReplay = () => {
    setHasInteracted(true);
    if (isReplaying) {
      stopReplay();
      return;
    }

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setStep((prev) => (prev >= 3 ? 0 : prev + 1));
      return;
    }

    setStep(0);
    setIsReplaying(true);
    let cursor = 0;
    timerRef.current = setInterval(() => {
      cursor += 1;
      if (cursor >= 3) {
        setStep(3);
        stopReplay();
      } else {
        setStep(cursor);
      }
    }, 1050);
  };

  const totalLabel =
    current.totalPicked === 1
      ? '1 carton'
      : `${current.totalPicked} cartons`;

  return (
    <figure className="plate" aria-label="Synthetic event order example">
      <div className="figlabel">
        <span>Fig. 01 / Synthetic example</span>
        <span>Event order</span>
      </div>

      <svg
        aria-hidden="true"
        focusable="false"
        className="pic"
        viewBox="0 0 540 201"
        fill="none"
      >
        <defs>
          <pattern
            id={gridPatternId}
            width="15"
            height="15"
            patternUnits="userSpaceOnUse"
          >
            <circle
              cx="7.5"
              cy="7.5"
              r="0.95"
              fill="var(--fig-grid-dot)"
              opacity="var(--fig-grid-opacity)"
            />
          </pattern>
        </defs>
        <rect y="14" width="540" height="150" fill={`url(#${gridPatternId})`} />
        <g stroke="var(--fig-axis)" strokeWidth="1.2">
          <path d="M7 183H532l-8-5m8 5-8 5M90 156v28M270 156v28M450 156v28" />
        </g>

        <g className={`pic-step${step < 1 ? ' pic-step--inactive' : ''}`}>
          <SolidCarton x={90} y={126} />
          <SolidCarton x={90} y={85.7} />
          <circle cx="90" cy="183" r="5" fill="var(--fig-dot-accept)" />
        </g>

        <g className={`pic-step${step < 2 ? ' pic-step--inactive' : ''}`}>
          <GhostCarton x={270} y={126} />
          <GhostCarton x={270} y={85.7} />
          <circle
            cx="270"
            cy="183"
            r="6"
            fill="var(--fig-dot-retry-fill)"
            stroke="var(--fig-dot-retry-stroke)"
            strokeWidth="2"
          />
        </g>

        <g className={`pic-step${step < 3 ? ' pic-step--inactive' : ''}`}>
          <SolidCarton x={450} y={126} />
          <circle cx="450" cy="183" r="5" fill="var(--fig-dot-accept)" />
        </g>
      </svg>

      <div className="eventrow">
        <div
          className={`eventcol${step < 1 ? ' eventcol--inactive' : ''}${
            hasInteracted && step === 1 ? ' eventcol--active' : ''
          }`}
        >
          <b>A · +2</b>
          <small>Seq 42 · 4 °C</small>
        </div>
        <div
          className={`eventcol eventcol--retry${
            step < 2 ? ' eventcol--inactive' : ''
          }${hasInteracted && step === 2 ? ' eventcol--active' : ''}`}
        >
          <b>A retry · +0</b>
          <small>Seq 42 · 4 °C</small>
        </div>
        <div
          className={`eventcol${step < 3 ? ' eventcol--inactive' : ''}${
            hasInteracted && step === 3 ? ' eventcol--active' : ''
          }`}
        >
          <b>B late · +1</b>
          <small>Seq 41 · 6 °C</small>
        </div>
      </div>

      <div className="result">
        <div>
          <span className="caption">Total picked</span>
          <b>{totalLabel}</b>
        </div>
        <div>
          <span className="caption">Latest reading</span>
          <b>{current.latestTemp}</b>
        </div>
      </div>

      <figcaption className="plate-caption" aria-live="polite">
        {current.statusNote}
      </figcaption>

      <div
        className="plate-controls"
        role="group"
        aria-label="Step through synthetic event sequence"
      >
        {EVENT_SEQUENCE_STEPS.map((item) => (
          <button
            key={item.stepIndex}
            type="button"
            className={`plate-btn${
              step === item.stepIndex ? ' plate-btn--active' : ''
            }`}
            aria-pressed={step === item.stepIndex}
            aria-label={`Step ${item.stepIndex}: ${item.eventTitle}`}
            onClick={() => selectStep(item.stepIndex)}
          >
            {item.shortLabel}
          </button>
        ))}
        <button
          type="button"
          className="plate-btn plate-btn--replay"
          onClick={handleReplay}
        >
          {isReplaying ? 'Stop' : 'Replay'}
        </button>
      </div>

      {showBenchmarkLink && (
        <Link className="read" href="/lab/event-order">
          <span className="read-label">Read the benchmark</span>
          <span className="arr" aria-hidden="true">
            →
          </span>
        </Link>
      )}
    </figure>
  );
}
