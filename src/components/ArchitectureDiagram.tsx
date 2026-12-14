import React from 'react';
import { ProjectItem } from '../data/resumeData';

interface ArchitectureDiagramProps {
  project: ProjectItem;
  compact?: boolean;
}

export const ArchitectureDiagram: React.FC<ArchitectureDiagramProps> = ({
  project,
  compact = false,
}) => {
  const steps = project.pipeline;

  return (
    <div className="w-full">
      <svg
        viewBox="0 0 640 164"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={`System architecture pipeline for ${project.title}`}
      >
        {/* Subtle technical grid backdrop */}
        <defs>
          <pattern
            id={`grid-${project.id}-${compact ? 'c' : 'f'}`}
            width="24"
            height="24"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 24 0 L 0 0 0 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.6"
              className="text-zinc-200 dark:text-zinc-800"
            />
          </pattern>
        </defs>

        <rect
          x="0"
          y="0"
          width="640"
          height="164"
          rx="10"
          fill={`url(#grid-${project.id}-${compact ? 'c' : 'f'})`}
          className="opacity-70"
        />

        {/* Connecting backbone line */}
        <line
          x1="78"
          y1="82"
          x2="562"
          y2="82"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeDasharray="4 4"
          className="text-zinc-300 dark:text-zinc-700"
        />

        {/* Directional flow chevrons between nodes */}
        {[158, 320, 482].map((cx) => (
          <g key={cx} transform={`translate(${cx}, 82)`}>
            <circle
              r="9"
              className="fill-white dark:fill-zinc-900 stroke-zinc-300 dark:stroke-zinc-700"
              strokeWidth="1"
            />
            <path
              d="M -2 -3 L 2.5 0 L -2 3"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="text-blue-600 dark:text-blue-400"
            />
          </g>
        ))}

        {/* 4 Pipeline stage nodes */}
        {steps.slice(0, 4).map((step, idx) => {
          const x = 14 + idx * 160;
          const isTerminal = idx === 0 || idx === steps.length - 1;
          return (
            <g key={step.label} transform={`translate(${x}, 32)`}>
              <rect
                x="0"
                y="0"
                width="132"
                height="100"
                rx="8"
                className={
                  isTerminal
                    ? 'fill-white dark:fill-zinc-900 stroke-blue-600/40 dark:stroke-blue-500/40'
                    : 'fill-white dark:fill-zinc-900 stroke-zinc-200 dark:stroke-zinc-800'
                }
                strokeWidth="1.25"
              />
              {/* Stage index */}
              <text
                x="12"
                y="24"
                className="fill-blue-600 dark:fill-blue-400 font-mono text-[10px] font-medium"
              >
                {`0${idx + 1}`}
              </text>
              {/* Node label */}
              <text
                x="12"
                y="48"
                className="fill-zinc-900 dark:fill-zinc-100 text-[11px] font-semibold"
              >
                {step.label.length > 18 ? `${step.label.slice(0, 17)}…` : step.label}
              </text>
              {/* Divider */}
              <line
                x1="12"
                y1="62"
                x2="120"
                y2="62"
                stroke="currentColor"
                strokeWidth="0.75"
                className="text-zinc-200 dark:text-zinc-800"
              />
              {/* Detail line */}
              <text
                x="12"
                y="80"
                className="fill-zinc-500 dark:fill-zinc-400 text-[9.5px]"
              >
                {step.detail.length > 21 ? `${step.detail.slice(0, 20)}…` : step.detail}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
