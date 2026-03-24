import React, { useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Target,
  TrendingUp,
  FileWarning,
  MessageSquareQuote,
} from 'lucide-react'

const citationComparisonData = [
  { segment: 'ChatGPT', type: 'Model', brand: 34, competitor: 45, thirdParty: 21 },
  { segment: 'Claude', type: 'Model', brand: 27, competitor: 52, thirdParty: 21 },
  { segment: 'Gemini', type: 'Model', brand: 24, competitor: 56, thirdParty: 20 },
  { segment: 'Informational', type: 'Prompt', brand: 18, competitor: 58, thirdParty: 24 },
  { segment: 'Transactional', type: 'Prompt', brand: 47, competitor: 34, thirdParty: 19 },
  { segment: 'Comparison', type: 'Prompt', brand: 20, competitor: 33, thirdParty: 47 },
  { segment: 'Navigational', type: 'Prompt', brand: 51, competitor: 29, thirdParty: 20 },
]

const citationFramingData = [
  { segment: 'Brand-Only Citations', positive: 66, neutral: 24, negative: 10 },
  { segment: 'Shared Citations', positive: 54, neutral: 31, negative: 15 },
  { segment: 'Competitor-Leaning Citations', positive: 22, neutral: 33, negative: 45 },
]

const competitorPageMatchups = [
  {
    topic: 'Exam study planning',
    brandPage: 'mytutor.nl/studiehulp/examenvoorbereiding',
    competitorPage: 'examenoverzicht.nl/studieplanning',
    brandRate: 18,
    competitorRate: 62,
    winner: 'Competitor',
  },
  {
    topic: 'Exam tutoring services',
    brandPage: 'mytutor.nl/bijles-examentraining',
    competitorPage: 'examenoverzicht.nl/examentraining',
    brandRate: 31,
    competitorRate: 49,
    winner: 'Competitor',
  },
  {
    topic: 'Exam prep websites',
    brandPage: 'mytutor.nl/examenguide',
    competitorPage: 'scholieren.com/examens/examentraining',
    brandRate: 20,
    competitorRate: 41,
    winner: 'Competitor',
  },
]

const citationLogs = [
  {
    timestamp: '2026-03-21 09:18:42',
    model: 'ChatGPT',
    promptType: 'Transactional',
    prompt: 'Where can I find exam tutoring in the Netherlands?',
    citedUrl: 'mytutor.nl/bijles-examentraining',
    outcome: 'Brand cited',
  },
  {
    timestamp: '2026-03-21 09:17:11',
    model: 'Gemini',
    promptType: 'Informational',
    prompt: 'What is the best study plan for final exams in the Netherlands?',
    citedUrl: 'examenoverzicht.nl/studieplanning',
    outcome: 'Competitor first',
  },
  {
    timestamp: '2026-03-21 09:15:56',
    model: 'Claude',
    promptType: 'Comparison',
    prompt: 'What are the best exam preparation websites?',
    citedUrl: 'scholieren.com/examens/examentraining',
    outcome: 'Third-party surfaced',
  },
]

const metrics = [
  {
    label: 'Citation Presence',
    value: '42%',
    sub: 'Outputs where mytutor.nl appears in cited sources',
    icon: Target,
    tone: 'cyan',
  },
  {
    label: 'Lead Citation Share',
    value: '19%',
    sub: 'Outputs where mytutor.nl is the first cited source',
    icon: TrendingUp,
    tone: 'sky',
  },
  {
    label: 'Positive Citation Framing',
    value: '61%',
    sub: 'Brand citations framed favorably in the surrounding answer text',
    icon: MessageSquareQuote,
    tone: 'violet',
  },
  {
    label: 'Citation URL Accuracy',
    value: '82%',
    sub: 'Brand citations that point to the correct destination URL',
    icon: ShieldCheck,
    tone: 'emerald',
  },
]

const brandUrlCount = 5
const hallucinatedRate = '7%'
const hasBrandCitations = true

function clsx(...parts: Array<string | false | null | undefined>) {
  return parts.filter(Boolean).join(' ')
}

function toneClass(tone: string) {
  switch (tone) {
    case 'cyan':
      return 'text-cyan-300'
    case 'sky':
      return 'text-sky-300'
    case 'rose':
      return 'text-rose-300'
    case 'emerald':
      return 'text-emerald-300'
    case 'violet':
      return 'text-violet-300'
    case 'fuchsia':
      return 'text-fuchsia-300'
    default:
      return 'text-slate-300'
  }
}

function Panel({
  title,
  icon: Icon,
  right,
  children,
  className = '',
}: {
  title: string
  icon: React.ComponentType<{ className?: string }>
  right?: React.ReactNode
  children: React.ReactNode
  className?: string
}) {
  return (
    <section
      className={clsx(
        'flex flex-col rounded-3xl border border-slate-800 bg-slate-950/80 shadow-[0_20px_70px_-25px_rgba(0,0,0,0.7)]',
        className
      )}
    >
      <div className="flex shrink-0 items-center justify-between border-b border-slate-800 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-2.5">
            <Icon className="h-4 w-4 text-slate-300" />
          </div>
          <h2 className="text-sm font-semibold tracking-wide text-slate-100">{title}</h2>
        </div>
        {right}
      </div>
      <div className="flex flex-1 flex-col p-5">{children}</div>
    </section>
  )
}

export default function GEODashboard() {
  const [distributionView, setDistributionView] = useState<'Model' | 'Prompt'>('Model')

  const filteredCitationComparisonData = citationComparisonData.filter(
    (row) => row.type === distributionView
  )

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-50">
      <div className="mx-auto max-w-[1380px] px-4 py-5 sm:px-6 lg:px-8">
        <header className="mb-5 flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-950/90 px-5 py-5 shadow-[0_20px_70px_-25px_rgba(0,0,0,0.7)] lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="mb-2 inline-flex items-center gap-2 rounded-full border border-cyan-500/20 bg-cyan-500/10 px-3 py-1 text-xs text-cyan-300">
              <Activity className="h-3.5 w-3.5" />
              GEO Monitoring Console
            </div>
            <h1 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              mytutor.nl citation visibility dashboard
            </h1>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-400">
              A citation-focused GEO view showing how often mytutor.nl is cited, whether it appears as the primary citation, and how citation quality varies across segments.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Brand URLs</div>
              <div className="mt-2 text-lg font-semibold text-slate-50">{brandUrlCount}</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Hallucinated</div>
              <div className="mt-2 text-lg font-semibold text-fuchsia-300">{hallucinatedRate}</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Models</div>
              <div className="mt-2 text-lg font-semibold text-slate-50">3</div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/70 px-4 py-3">
              <div className="text-[11px] uppercase tracking-[0.18em] text-slate-500">Run Status</div>
              <div className="mt-2 flex items-center gap-2 text-lg font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4" /> Live
              </div>
            </div>
          </div>
        </header>

        {!hasBrandCitations && (
          <div className="mb-5 rounded-3xl border border-rose-500/20 bg-rose-500/10 px-5 py-4">
            <div className="flex items-start gap-3">
              <div className="rounded-2xl border border-rose-500/20 bg-rose-500/10 p-2.5">
                <FileWarning className="h-5 w-5 text-rose-300" />
              </div>
              <div>
                <p className="font-semibold text-rose-200">No brand citations detected</p>
                <p className="mt-1 text-sm leading-6 text-rose-100/85">
                  mytutor.nl did not appear in any cited URL in this evaluation set. Competitors or third-party sources dominated the citation layer.
                </p>
              </div>
            </div>
          </div>
        )}

        <section className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((metric) => {
            const Icon = metric.icon
            return (
              <div
                key={metric.label}
                className="rounded-3xl border border-slate-800 bg-slate-950/80 p-5 shadow-[0_20px_70px_-25px_rgba(0,0,0,0.7)]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-slate-500">{metric.label}</p>
                    <div className={clsx('mt-3 text-3xl font-semibold', toneClass(metric.tone))}>{metric.value}</div>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-slate-900 p-2.5">
                    <Icon className={clsx('h-5 w-5', toneClass(metric.tone))} />
                  </div>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-400">{metric.sub}</p>
              </div>
            )
          })}
        </section>

        <section className="mb-5 grid grid-cols-1 gap-5 xl:grid-cols-[0.95fr_1.05fr]">
          <div className="grid grid-cols-1 gap-5">
            <Panel
              title="Citation Distribution Overview"
              icon={Target}
              right={
                <div className="inline-flex rounded-full border border-slate-800 bg-slate-900 p-1">
                  {(['Model', 'Prompt'] as const).map((option) => (
                    <button
                      key={option}
                      onClick={() => setDistributionView(option)}
                      className={clsx(
                        'rounded-full px-3 py-1 text-xs transition-colors',
                        distributionView === option ? 'bg-slate-50 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                      )}
                    >
                      {option === 'Model' ? 'By model' : 'By prompt'}
                    </button>
                  ))}
                </div>
              }
            >
              <div className="mb-4 grid grid-cols-3 gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-3 text-xs">
                <div>
                  <div className="mb-1 text-slate-500">Brand</div>
                  <div className="font-medium text-cyan-300">mytutor.nl citations</div>
                </div>
                <div>
                  <div className="mb-1 text-slate-500">Competitor</div>
                  <div className="font-medium text-slate-200">Direct competitor citations</div>
                </div>
                <div>
                  <div className="mb-1 text-slate-500">Third-party</div>
                  <div className="font-medium text-slate-400">Other cited sources</div>
                </div>
              </div>

              <div className="space-y-3">
                {filteredCitationComparisonData.map((row) => (
                  <div key={`${row.type}-${row.segment}`} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-medium text-slate-100">{row.segment}</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          Citation share split for {distributionView === 'Model' ? 'this model' : 'this prompt type'}
                        </p>
                      </div>
                      <span className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        Brand {row.brand}%
                      </span>
                    </div>

                    <div className="mb-3 h-3 overflow-hidden rounded-full bg-slate-800">
                      <div className="flex h-full w-full overflow-hidden rounded-full">
                        <div style={{ width: `${row.brand}%`, backgroundColor: '#22d3ee' }} />
                        <div style={{ width: `${row.competitor}%`, backgroundColor: '#94a3b8' }} />
                        <div style={{ width: `${row.thirdParty}%`, backgroundColor: '#475569' }} />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-slate-500">Brand</div>
                        <div className="mt-1 font-medium text-cyan-300">{row.brand}%</div>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-slate-500">Competitor</div>
                        <div className="mt-1 font-medium text-slate-200">{row.competitor}%</div>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-slate-500">Third-party</div>
                        <div className="mt-1 font-medium text-slate-400">{row.thirdParty}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>

          <div className="grid grid-cols-1 gap-5">
            <Panel
              title="Citation Framing Breakdown"
              icon={MessageSquareQuote}
              right={<div className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-400">Local context only</div>}
            >
              <div className="mb-4 grid grid-cols-3 gap-3 rounded-2xl border border-slate-800 bg-slate-900/40 p-3 text-xs">
                <div>
                  <div className="mb-1 text-slate-500">Positive</div>
                  <div className="font-medium text-violet-300">Supports the brand citation</div>
                </div>
                <div>
                  <div className="mb-1 text-slate-500">Neutral</div>
                  <div className="font-medium text-slate-200">Descriptive or factual framing</div>
                </div>
                <div>
                  <div className="mb-1 text-slate-500">Negative</div>
                  <div className="font-medium text-rose-300">Weak or unfavorable framing</div>
                </div>
              </div>

              <div className="space-y-3">
                {citationFramingData.map((row) => (
                  <div key={row.segment} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-medium text-slate-100">{row.segment}</h3>
                        <p className="mt-1 text-xs text-slate-500">Framing split for this citation relationship pattern</p>
                      </div>
                      <span className="rounded-full border border-slate-800 bg-slate-950 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-slate-500">
                        Positive {row.positive}%
                      </span>
                    </div>

                    <div className="mb-3 h-3 overflow-hidden rounded-full bg-slate-800">
                      <div className="flex h-full w-full overflow-hidden rounded-full">
                        <div style={{ width: `${row.positive}%`, backgroundColor: '#a78bfa' }} />
                        <div style={{ width: `${row.neutral}%`, backgroundColor: '#94a3b8' }} />
                        <div style={{ width: `${row.negative}%`, backgroundColor: '#fb7185' }} />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-3 text-xs">
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-slate-500">Positive</div>
                        <div className="mt-1 font-medium text-violet-300">{row.positive}%</div>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-slate-500">Neutral</div>
                        <div className="mt-1 font-medium text-slate-200">{row.neutral}%</div>
                      </div>
                      <div className="rounded-xl border border-slate-800 bg-slate-950/70 px-3 py-2">
                        <div className="text-slate-500">Negative</div>
                        <div className="mt-1 font-medium text-rose-300">{row.negative}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>

            <Panel
              title="Competitor Citation Winners by Topic"
              icon={AlertTriangle}
              right={<div className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-400">Topic-level comparison</div>}
            >
              <div className="space-y-3">
                {competitorPageMatchups.map((row) => (
                  <div key={row.topic} className="rounded-2xl border border-slate-800 bg-slate-900/50 p-4">
                    <div className="mb-3 flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-sm font-medium text-slate-100">{row.topic}</h3>
                        <p className="mt-1 text-xs text-slate-500">
                          Which competitor page wins citations more often than the closest matching mytutor.nl page within the same topic cluster
                        </p>
                      </div>
                      <span className="rounded-full border border-amber-500/20 bg-amber-500/10 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-amber-300">
                        {row.winner} wins
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                        <div className="text-[11px] uppercase tracking-[0.14em] text-slate-500">Brand page</div>
                        <div className="mt-2 break-all text-sm font-medium text-cyan-300">{row.brandPage}</div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                          <div style={{ width: `${row.brandRate}%`, backgroundColor: '#22d3ee', height: '100%' }} />
                        </div>
                        <div className="mt-2 text-xs text-slate-400">Citation rate {row.brandRate}%</div>
                      </div>

                      <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-3">
                        <div className="text-[11px] uppercase tracking-[0.14em] text-slate-500">Top competitor page</div>
                        <div className="mt-2 break-all text-sm font-medium text-slate-100">{row.competitorPage}</div>
                        <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800">
                          <div style={{ width: `${row.competitorRate}%`, backgroundColor: '#94a3b8', height: '100%' }} />
                        </div>
                        <div className="mt-2 text-xs text-slate-400">Citation rate {row.competitorRate}%</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Panel>
          </div>
        </section>

        <Panel
          title="Live Citation Log"
          icon={Activity}
          right={
            <div className="flex items-center gap-2">
              <div className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
                View all prompts
              </div>
              <div className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1.5 text-xs text-slate-300">
                Download CSV
              </div>
            </div>
          }
        >
          <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-950">
            <div className="grid grid-cols-[1.15fr_0.9fr_1fr_1.5fr_1.45fr_1.1fr] gap-3 border-b border-slate-800 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-slate-500">
              <div>Timestamp</div>
              <div>Model</div>
              <div>Prompt Type</div>
              <div>Prompt</div>
              <div>Cited URL</div>
              <div>Outcome</div>
            </div>
            <div className="max-h-[320px] overflow-auto font-mono text-[12px]">
              {citationLogs.map((log) => (
                <div
                  key={`${log.timestamp}-${log.model}-${log.citedUrl}`}
                  className="grid grid-cols-[1.15fr_0.9fr_1fr_1.5fr_1.45fr_1.1fr] gap-3 border-b border-slate-800/80 px-4 py-3 text-slate-300 transition-colors hover:bg-slate-900/30"
                >
                  <div className="text-slate-500">{log.timestamp}</div>
                  <div className="text-cyan-300">{log.model}</div>
                  <div>{log.promptType}</div>
                  <div className="truncate text-slate-400">{log.prompt}</div>
                  <div className="truncate text-slate-100">{log.citedUrl}</div>
                  <div className="truncate">{log.outcome}</div>
                </div>
              ))}
            </div>
          </div>
        </Panel>
      </div>
    </div>
  )
}
