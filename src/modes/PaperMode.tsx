import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Printer, Copy, Check, Mail, Code, MapPin } from 'lucide-react';
import { useSound } from '../context/SoundContext';
import { siteConfig } from '../config/site';

export const PaperMode: React.FC = () => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState<boolean>(false);
  const sound = useSound();

  const emailDisplay = siteConfig.email || 'Add your email in src/config/site.ts';

  const handleCopyEmail = () => {
    if (!siteConfig.email) return;
    sound.playClick();
    navigator.clipboard.writeText(siteConfig.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    sound.playClick();
    window.print();
  };

  return (
    <div
      id="main-content"
      className="min-h-0 flex-1 overflow-y-auto bg-gray-100 p-4 text-black font-sans select-text sm:p-10 pb-24"
    >
      <div className="no-print mx-auto mb-6 flex max-w-4xl flex-wrap items-center justify-between gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-md">
        <div>
          <h1 className="text-lg font-bold text-gray-900">{t('paper.title')}</h1>
          <p className="text-xs text-gray-600">
            Printable layout with clear headings and high contrast. Update copy in{' '}
            <code className="rounded bg-gray-100 px-1">PaperMode.tsx</code> and{' '}
            <code className="rounded bg-gray-100 px-1">site.ts</code>.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            disabled={!siteConfig.email}
            className="flex items-center gap-1.5 rounded-lg border border-gray-300 bg-gray-100 px-3 py-2 text-xs font-bold text-gray-800 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copied ? <Check className="h-4 w-4 text-green-700" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? t('paper.copied') : t('paper.copyEmail')}</span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded-lg border border-blue-950 bg-blue-900 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-blue-800"
          >
            <Printer className="h-4 w-4" />
            <span>{t('paper.print')}</span>
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-4xl space-y-8 rounded-xl border border-gray-200 bg-white p-8 leading-relaxed shadow-2xl sm:p-12">
        <header className="flex flex-col items-start justify-between gap-4 border-b-2 border-black pb-6 sm:flex-row">
          <div>
            <h1 className="text-3xl font-extrabold tracking-tight text-gray-900">{siteConfig.displayName}</h1>
            <p className="mt-1 text-base font-semibold text-blue-900">{siteConfig.role}</p>
          </div>

          <div className="space-y-1 text-xs font-medium text-gray-700 sm:text-right">
            {siteConfig.location && (
              <p className="flex items-center gap-1 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-gray-500" />
                <span>{siteConfig.location}</span>
              </p>
            )}
            <p className="flex items-center gap-1 sm:justify-end">
              <Mail className="h-3.5 w-3.5 text-gray-500" />
              <span>{emailDisplay}</span>
            </p>
            {siteConfig.githubUrl && (
              <p className="flex items-center gap-1 sm:justify-end">
                <Code className="h-3.5 w-3.5 text-gray-500" />
                <span>{siteConfig.githubUrl.replace(/^https?:\/\//, '')}</span>
              </p>
            )}
          </div>
        </header>

        <section aria-labelledby="sec-summary">
          <h2
            id="sec-summary"
            className="mb-3 border-b-2 border-gray-200 pb-1.5 text-sm font-extrabold uppercase tracking-wider text-blue-950"
          >
            {t('paper.summary')}
          </h2>
          <p className="text-sm leading-relaxed text-gray-800">
            {siteConfig.role} building web apps with React, TypeScript, and Python backends. This site
            doubles as a portfolio: explore projects in the Game Library view and skills in the inventory
            screen. Replace this paragraph with your own summary when you&apos;re ready.
          </p>
        </section>

        <section aria-labelledby="sec-exp">
          <h2
            id="sec-exp"
            className="mb-4 border-b-2 border-gray-200 pb-1.5 text-sm font-extrabold uppercase tracking-wider text-blue-950"
          >
            {t('paper.experience')}
          </h2>
          <p className="text-sm text-gray-600 italic">
            Add roles, dates, and a few bullets per job here. Keeping it blank beats inventing history.
          </p>
        </section>

        <section aria-labelledby="sec-skills">
          <h2
            id="sec-skills"
            className="mb-3 border-b-2 border-gray-200 pb-1.5 text-sm font-extrabold uppercase tracking-wider text-blue-950"
          >
            {t('paper.skills')}
          </h2>
          <div className="grid grid-cols-1 gap-3 text-xs text-gray-800 sm:grid-cols-2">
            <div>
              <strong className="text-black">Frontend:</strong> React, TypeScript, Next.js, Tailwind CSS
            </div>
            <div>
              <strong className="text-black">Backend:</strong> Django, Node.js, NestJS
            </div>
            <div>
              <strong className="text-black">Data:</strong> Python, Pandas
            </div>
            <div>
              <strong className="text-black">Tools:</strong> Git, Docker, Figma
            </div>
          </div>
          <p className="mt-3 text-xs text-gray-500">Matches the Skills inventory view — edit both if you change stacks.</p>
        </section>
      </main>
    </div>
  );
};
