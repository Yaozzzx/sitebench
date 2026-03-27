import { useState } from 'react';

export default function GEODashboardVisualMockup() {
  const [distributionView, setDistributionView] = useState('model');

  const summaryCards = [
    { label: 'Brand URLs', value: '5', hint: 'tracked pages' },
    { label: 'Hallucinated', value: '7%', hint: 'citation risk' },
    { label: 'Models', value: '3', hint: 'active coverage' },
    { label: 'Run Status', value: 'Live', hint: 'updated today' },
  ];

  const metrics = [
    { label: 'Citation Presence', value: '42%', delta: '+6.2%' },
    { label: 'Lead Citation Share', value: '19%', delta: '+2.1%' },
    { label: 'Positive Framing', value: '61%', delta: '+4.8%' },
    { label: 'URL Accuracy', value: '82%', delta: '+1.3%' },
  ];

  const distributionByModel = [
    { name: 'ChatGPT', brand: 34, competitor: 45, thirdParty: 21 },
    { name: 'Claude', brand: 27, competitor: 52, thirdParty: 21 },
    { name: 'Gemini', brand: 24, competitor: 56, thirdParty: 20 },
  ];

  const distributionByPrompt = [
    { name: 'Informational', brand: 22, competitor: 55, thirdParty: 23 },
    { name: 'Transactional', brand: 41, competitor: 38, thirdParty: 21 },
    { name: 'Comparison', brand: 29, competitor: 47, thirdParty: 24 },
  ];

  const framing = [
    { name: 'Brand-only', positive: 66, neutral: 24, negative: 10 },
    { name: 'Shared', positive: 54, neutral: 31, negative: 15 },
    { name: 'Competitor-led', positive: 22, neutral: 33, negative: 45 },
  ];

  const winnerRows = [
    { topic: 'Exam study planning', winner: 'Competitor', share: '62%', note: 'ExamenOverzicht cited first most often' },
    { topic: 'Exam tutoring services', winner: 'Competitor', share: '49%', note: 'Competitor dominates commercial prompts' },
    { topic: 'Best tutoring platform', winner: 'Brand', share: '47%', note: 'Brand leads on direct intent prompts' },
    { topic: 'Study help websites', winner: 'Third-party', share: '44%', note: 'Aggregator sites absorb discovery traffic' },
  ];

  const logs = [
    ['09:18', 'ChatGPT', 'Transactional', 'How to prepare for final exams?', 'Brand cited'],
    ['09:17', 'Gemini', 'Informational', 'Best websites for exam study planning', 'Competitor first'],
    ['09:15', 'Claude', 'Comparison', 'Compare online tutoring options for Dutch exams', 'Third-party surfaced'],
    ['09:11', 'ChatGPT', 'Navigational', 'Is mytutor.nl good for exam prep?', 'Brand cited'],
  ];

  const badge = (text, tone = 'slate') => {
    const tones = {
      slate: 'border-slate-200 bg-slate-50 text-slate-700',
      cyan: 'border-indigo-200 bg-indigo-50 text-indigo-700',
      green: 'border-emerald-200 bg-emerald-50 text-emerald-700',
      amber: 'border-amber-200 bg-amber-50 text-amber-700',
      rose: 'border-rose-200 bg-rose-50 text-rose-700',
      violet: 'border-violet-200 bg-violet-50 text-violet-700',
    };
    return <span className={`inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-medium ${tones[tone]}`}>{text}</span>;
  };

  const card = 'rounded-[28px] border border-slate-200 bg-white shadow-[0_20px_45px_-28px_rgba(15,23,42,0.18)]';
  const activeDistribution = distributionView === 'model' ? distributionByModel : distributionByPrompt;

  return (
    <div className="min-h-screen bg-[#f5f7fb] text-slate-900">
      <div className="mx-auto max-w-[1450px] p-6 md:p-8">
        <div className="mb-5 rounded-[32px] border border-slate-200 bg-[radial-gradient(circle_at_top_left,rgba(99,102,241,0.08),transparent_34%),linear-gradient(180deg,#ffffff,#f8fafc)] p-6 md:p-7 shadow-[0_20px_50px_-24px_rgba(15,23,42,0.16)]">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div>
              <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs text-indigo-700">
                <span className="h-2 w-2 rounded-full bg-indigo-500" />
                GEO monitoring dashboard
              </div>
              <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">mytutor.nl visibility benchmark</h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-600 md:text-[15px]">
                Professional benchmark view for investor, executive, and product conversations. The focus remains on defensible visibility metrics, competitive share, and live prompt evidence.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
              {summaryCards.map((item) => (
                <div key={item.label} className="rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm">
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">{item.label}</div>
                  <div className="mt-2 text-xl font-semibold">{item.value}</div>
                  <div className="mt-1 text-xs text-slate-500">{item.hint}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mb-5 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metrics.map((item, idx) => (
            <div key={item.label} className={card + ' p-5'}>
              <div className="flex items-start justify-between">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.16em] text-slate-500">{item.label}</div>
                  <div className={`mt-3 text-3xl font-semibold ${idx === 0 ? 'text-indigo-700' : idx === 1 ? 'text-slate-900' : idx === 2 ? 'text-violet-700' : 'text-emerald-700'}`}>{item.value}</div>
                </div>
                {badge(item.delta, idx === 0 ? 'cyan' : idx === 1 ? 'slate' : idx === 2 ? 'violet' : 'green')}
              </div>
            </div>
          ))}
        </div>

        <div className={card + ' mb-5 p-4'}>
          <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2">
              {['All models', 'All prompt types', 'Last 7 days', 'All topics'].map((f) => (
                <button key={f} className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">
                  {f} ▾
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700">Recent prompts</button>
              <button className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm text-indigo-700">Download CSV</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_0.9fr]">
          <div className={card + ' p-5'}>
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold">Citation distribution overview</div>
                <div className="mt-1 text-xs text-slate-500">Switch between model-level and prompt-level visibility splits.</div>
              </div>
              <div className="inline-flex rounded-full border border-slate-200 bg-slate-50 p-1 shrink-0">
                <button
                  onClick={() => setDistributionView('model')}
                  className={`rounded-full px-3 py-1.5 text-sm transition ${distributionView === 'model' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
                >
                  By model
                </button>
                <button
                  onClick={() => setDistributionView('prompt')}
                  className={`rounded-full px-3 py-1.5 text-sm transition ${distributionView === 'prompt' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500'}`}
                >
                  By prompt
                </button>
              </div>
            </div>

            <div className="mb-4 flex flex-wrap items-center gap-4 text-xs text-slate-500">
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-indigo-600" />Brand</div>
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-slate-400/80" />Competitor</div>
              <div className="flex items-center gap-2"><span className="h-2.5 w-2.5 rounded-full bg-slate-300" />Third-party</div>
            </div>

            <div className="space-y-5">
              {activeDistribution.map((row) => (
                <div key={row.name}>
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-900">{row.name}</span>
                    <div className="flex items-center gap-4 text-xs text-slate-500">
                      <span>Brand {row.brand}%</span>
                      <span>Competitor {row.competitor}%</span>
                    </div>
                  </div>
                  <div className="h-3 overflow-hidden rounded-full bg-slate-200">
                    <div className="flex h-full">
                      <div className="bg-indigo-600" style={{ width: `${row.brand}%` }} />
                      <div className="bg-slate-400/80" style={{ width: `${row.competitor}%` }} />
                      <div className="bg-slate-300" style={{ width: `${row.thirdParty}%` }} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className={card + ' p-5'}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Competitor citation winners by topic</div>
                <div className="mt-1 text-xs text-slate-500">Clear leaderboard framing for investor and executive audiences.</div>
              </div>
              {badge('Topic lens', 'amber')}
            </div>
            <div className="space-y-3">
              {winnerRows.map((row) => (
                <div key={row.topic} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="text-sm font-semibold text-slate-900">{row.topic}</div>
                      <div className="mt-1 text-sm leading-6 text-slate-600">{row.note}</div>
                    </div>
                    <div className="text-right shrink-0">
                      <div>{badge(row.winner, row.winner === 'Brand' ? 'green' : row.winner === 'Competitor' ? 'amber' : 'rose')}</div>
                      <div className="mt-2 text-sm font-semibold text-slate-900">{row.share}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className={card + ' p-5'}>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <div className="text-sm font-semibold">Citation framing breakdown</div>
                <div className="mt-1 text-xs text-slate-500">Compact sentiment framing view sized to support the core benchmark surfaces.</div>
              </div>
              {badge('Local context', 'violet')}
            </div>
            <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
              {framing.map((row) => (
                <div key={row.name} className="rounded-2xl border border-slate-200 bg-slate-50 p-3.5">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="text-sm font-semibold text-slate-900">{row.name}</div>
                    <div className="text-xs text-slate-500">Pos {row.positive}%</div>
                  </div>
                  <div className="space-y-2">
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500"><span>Positive</span><span>{row.positive}%</span></div>
                      <div className="h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full bg-violet-600" style={{ width: `${row.positive}%` }} /></div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500"><span>Neutral</span><span>{row.neutral}%</span></div>
                      <div className="h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full bg-slate-400/80" style={{ width: `${row.neutral}%` }} /></div>
                    </div>
                    <div>
                      <div className="mb-1 flex items-center justify-between text-[11px] text-slate-500"><span>Negative</span><span>{row.negative}%</span></div>
                      <div className="h-2 rounded-full bg-slate-200"><div className="h-2 rounded-full bg-rose-500" style={{ width: `${row.negative}%` }} /></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className={card + ' overflow-hidden'}>
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
              <div>
                <div className="text-sm font-semibold">Live citation log</div>
                <div className="mt-1 text-xs text-slate-500">Recent prompt-level evidence placed last for a clean top-to-bottom narrative.</div>
              </div>
              <div className="flex items-center gap-2">
                {badge('Live', 'green')}
                {badge('Recent prompts', 'cyan')}
              </div>
            </div>
            <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
              <div className="text-xs uppercase tracking-[0.16em] text-slate-500">Viewing most recent prompt runs</div>
              <button className="rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm text-indigo-700">Download as CSV</button>
            </div>
            <div className="px-5 py-2">
              <div className="grid grid-cols-[0.7fr_0.85fr_0.95fr_2.1fr_1fr] gap-3 border-b border-slate-200 py-3 text-[11px] uppercase tracking-[0.16em] text-slate-500">
                <div>Time</div>
                <div>Model</div>
                <div>Prompt type</div>
                <div>Recent prompt</div>
                <div>Outcome</div>
              </div>
              {logs.map((log, i) => (
                <div key={i} className="grid grid-cols-[0.7fr_0.85fr_0.95fr_2.1fr_1fr] gap-3 border-b border-slate-200 py-3 text-sm last:border-b-0">
                  <div className="text-slate-500">{log[0]}</div>
                  <div className="text-indigo-700">{log[1]}</div>
                  <div className="text-slate-700">{log[2]}</div>
                  <div className="font-medium text-slate-900">{log[3]}</div>
                  <div>{badge(log[4], log[4] === 'Brand cited' ? 'green' : log[4] === 'Competitor first' ? 'amber' : 'rose')}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
