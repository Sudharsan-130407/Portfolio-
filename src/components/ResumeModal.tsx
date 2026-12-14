import React, { useEffect, useState } from 'react';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import {
  ACHIEVEMENTS,
  PROFILE,
  PROJECTS,
  RESUME_PDF_PATH,
  SKILL_GROUPS,
} from '../data/resumeData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState<'pdf' | 'structured'>('pdf');

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/65 backdrop-blur-xs p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl h-[90vh] flex flex-col rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800">
          <div className="flex items-center gap-3 min-w-0">
            <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400 shrink-0" />
            <div className="min-w-0">
              <h2
                id="resume-modal-title"
                className="text-base sm:text-lg font-bold tracking-tight truncate"
              >
                Sam Stalin S — Curriculum Vitae
              </h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 truncate">
                {PROFILE.roleSummary} · {PROFILE.institution}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="flex items-center p-1 rounded-lg bg-zinc-100 dark:bg-zinc-800">
              <button
                type="button"
                onClick={() => setViewMode('pdf')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'pdf'
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                PDF Preview
              </button>
              <button
                type="button"
                onClick={() => setViewMode('structured')}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  viewMode === 'structured'
                    ? 'bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100'
                }`}
              >
                Readable View
              </button>
            </div>

            <a
              href={RESUME_PDF_PATH}
              download="Sam_Stalin_S_Resume.pdf"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition-colors whitespace-nowrap shrink-0"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF</span>
            </a>

            <a
              href={RESUME_PDF_PATH}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Open PDF in new tab"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <ExternalLink className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume viewer"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto bg-zinc-50 dark:bg-zinc-950">
          {viewMode === 'pdf' ? (
            <iframe
              src={RESUME_PDF_PATH}
              title="Sam Stalin S Resume PDF"
              className="w-full h-full border-0"
            />
          ) : (
            <div className="max-w-3xl mx-auto p-6 sm:p-10 space-y-8 bg-white dark:bg-zinc-900 my-6 rounded-xl border border-zinc-200 dark:border-zinc-800">
              <div className="pb-6 border-b border-zinc-200 dark:border-zinc-800">
                <h3 className="text-2xl font-bold tracking-tight">{PROFILE.name}</h3>
                <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
                  {PROFILE.location}
                </p>
              </div>

              <section className="space-y-2">
                <h4 className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  Education
                </h4>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                    {PROFILE.institution} — Trichirappalli, Tamil Nadu
                  </p>
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                    Expected Graduation: {PROFILE.graduationYear}
                  </span>
                </div>
                <p className="text-sm text-zinc-700 dark:text-zinc-300">
                  Bachelor of Technology (B.Tech) in Artificial Intelligence and Machine Learning
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
                  Relevant Coursework: {PROFILE.coursework.join(', ')}
                </p>
              </section>

              <section className="space-y-3">
                <h4 className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  Technical Skills
                </h4>
                <div className="space-y-2">
                  {SKILL_GROUPS.map((group) => (
                    <p key={group.id} className="text-sm text-zinc-700 dark:text-zinc-300">
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {group.title}:{' '}
                      </span>
                      {group.items.join(', ')}
                    </p>
                  ))}
                </div>
              </section>

              <section className="space-y-4">
                <h4 className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  Projects
                </h4>
                <div className="space-y-5">
                  {PROJECTS.map((project) => (
                    <div key={project.id} className="space-y-1.5">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <p className="font-semibold text-zinc-900 dark:text-zinc-100">
                          {project.title} — {project.subtitle}
                        </p>
                        <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                          {project.stack.join(' · ')}
                        </span>
                      </div>
                      <ul className="list-disc pl-5 space-y-1 text-sm text-zinc-700 dark:text-zinc-300">
                        {project.highlights.map((hl, i) => (
                          <li key={i}>{hl}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              <section className="space-y-3">
                <h4 className="text-xs font-mono text-blue-600 dark:text-blue-400">
                  Simulations, Hackathons &amp; Certifications
                </h4>
                <ul className="space-y-2.5 text-sm text-zinc-700 dark:text-zinc-300">
                  {ACHIEVEMENTS.map((item) => (
                    <li key={item.id}>
                      <span className="font-semibold text-zinc-900 dark:text-zinc-100">
                        {item.title}
                        {item.timeframe ? ` (${item.timeframe})` : ''}:{' '}
                      </span>
                      {item.description}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
