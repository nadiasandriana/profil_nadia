import {useEffect} from 'react';
import {X, MapPin, Calendar, CheckCircle2} from 'lucide-react';
import type {ExperienceItem} from '../data/portfolioData';
import {ResilientImage} from './ResilientImage';

interface ExperienceModalProps {
  experience: ExperienceItem | null;
  onClose: () => void;
}

export function ExperienceModal({experience, onClose}: ExperienceModalProps) {
  useEffect(() => {
    if (!experience) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [experience, onClose]);

  if (!experience) return null;

  const accentSurface =
    experience.tone === 'sky'
      ? 'bg-[#F0F9FF] border-sky-200 text-sky-950'
      : 'bg-[#FFF7ED] border-orange-200 text-orange-950';

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/50 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-experience-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-slate-200 bg-white shadow-xl sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-slate-200 bg-white/95 px-5 py-4 backdrop-blur-xs sm:px-7">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <span>{experience.categoryLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{experience.year}</span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup detail pengalaman"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-700 transition-colors duration-150 hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-600"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-7">
          <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
            <ResilientImage
              src={experience.imageSrc}
              alt={experience.imageAlt}
              fallbackTitle={experience.title}
              fallbackTone={experience.tone}
              className="aspect-[4/3] w-full object-cover"
            />
          </div>

          <div className="mt-6">
            <h3
              id="modal-experience-title"
              className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              {experience.title}
            </h3>

            <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span className="tabular-nums">{experience.year}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-4 w-4 text-slate-400" aria-hidden="true" />
                <span>{experience.location}</span>
              </span>
            </div>

            <p className="mt-4 text-sm font-semibold text-slate-900 sm:text-base">
              {experience.role}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">
              {experience.summary}
            </p>

            <div className="mt-6 border-t border-slate-200 pt-5">
              <h4 className="font-display text-sm font-semibold text-slate-900">
                Sorotan Aktivitas
              </h4>
              <ul className="mt-3 space-y-2.5">
                {experience.highlights.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={`mt-6 rounded-xl border p-4 ${accentSurface}`}>
              <p className="text-xs font-semibold text-slate-600">
                Pembelajaran Utama
              </p>
              <p className="mt-1 text-sm leading-relaxed">
                {experience.takeaway}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
