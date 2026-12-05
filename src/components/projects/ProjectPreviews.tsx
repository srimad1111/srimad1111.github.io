import { useState } from 'react';
import { ProjectPreviewId } from '../../data/projects';

export function ProjectPreview({ previewId }: { previewId: ProjectPreviewId }) {
  switch (previewId) {
    case 'nexadesk-rag':
      return <NexaDeskPreview />;
    case 'otto':
      return <OttoPreview />;
    case 'neural-retail':
      return <NeuralRetailPreview />;
    case 'portfolio-optimizer':
      return <PortfolioOptimizerPreview />;
    case 'personal-finance-slm':
      return <PersonalFinanceSLMPreview />;
    case 'investify-ai':
      return <InvestifyPreview />;
    case 'medgemma-medical-ai':
      return <MedGemmaPreview />;
  }
}

function NexaDeskPreview() {
  const [version, setVersion] = useState<'v2.4' | 'v3.0'>('v3.0');
  const [mode, setMode] = useState<'grounded' | 'abstain'>('grounded');

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E5E5E5] px-4 py-2 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          nexadesk-rag · qwen3.5:4b
        </span>
        <div className="flex items-center gap-1 font-mono text-[10px]">
          {(['v2.4', 'v3.0'] as const).map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => setVersion(v)}
              className={`pressable tabular-nums rounded px-2 py-1 ${
                version === v
                  ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                  : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
              }`}
            >
              {v}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-[#171717] dark:text-[#F5F5F5]">
            {mode === 'grounded'
              ? `How does token rotation work in ${version}?`
              : 'Does it support IBM z/OS mainframe ingestion?'}
          </p>
          <button
            type="button"
            onClick={() => setMode((m) => (m === 'grounded' ? 'abstain' : 'grounded'))}
            className="pressable shrink-0 rounded px-2 py-1 font-mono text-[10px] text-[#3B82F6] hover:underline dark:text-[#60A5FA]"
          >
            {mode === 'grounded' ? 'Test abstention' : 'Reset query'}
          </button>
        </div>

        <div className="rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-3 dark:border-[#262626] dark:bg-[#0A0A0A]">
          <p className="tabular-nums mb-1 font-mono text-[10px] uppercase tracking-wider text-[#3B82F6] dark:text-[#60A5FA]">
            {mode === 'grounded' ? 'Grounded Answer · Conf 0.94' : 'Abstained · Conf 0.21'}
          </p>
          {mode === 'grounded' ? (
            <p className="text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
              {version === 'v3.0'
                ? 'In v3.0, rotating refresh tokens are enabled via auth.rotation_ttl (15m) with zero-downtime key-ring sync across cluster nodes [1][2].'
                : 'In v2.4, enable security.rotate_keys in config.yaml with a 30m grace window before revoking older hashes [1][2].'}
            </p>
          ) : (
            <p className="text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
              Confidence below retrieval threshold for {version}. Abstained to avoid unsupported claims.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#E5E5E5] pt-3 font-mono text-[10px] text-[#737373] dark:border-[#262626] dark:text-[#A3A3A3]">
          <span>[1] docs/{version}/auth/tokens.md</span>
          <span>BM25 + ChromaDB · RRF</span>
        </div>
      </div>
    </div>
  );
}

function OttoPreview() {
  const [tab, setTab] = useState<'clauses' | 'summary'>('clauses');

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          otto · policy inspector
        </span>
        <div className="flex items-center gap-1 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setTab('clauses')}
            className={`pressable rounded px-2 py-1 ${
              tab === 'clauses'
                ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
            }`}
          >
            Clauses
          </button>
          <button
            type="button"
            onClick={() => setTab('summary')}
            className={`pressable rounded px-2 py-1 ${
              tab === 'summary'
                ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
            }`}
          >
            Summary
          </button>
        </div>
      </div>

      <div className="space-y-3.5 p-4 sm:p-5">
        {tab === 'clauses' ? (
          <>
            <div className="flex items-baseline justify-between gap-3 border-b border-[#E5E5E5] pb-3 dark:border-[#262626]">
              <div>
                <p className="text-xs font-medium text-[#171717] dark:text-[#F5F5F5]">
                  Cancellation Friction (Dark Pattern)
                </p>
                <p className="mt-1 text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  Online signup vs. mandatory 14-day written postal notice.
                </p>
              </div>
              <span className="shrink-0 font-mono text-[10px] text-[#3B82F6] dark:text-[#60A5FA]">
                Flagged
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <div>
                <p className="text-xs font-medium text-[#171717] dark:text-[#F5F5F5]">
                  Post-Deletion Telemetry Retention
                </p>
                <p className="mt-1 text-[11px] text-[#737373] dark:text-[#A3A3A3]">
                  Partner affiliates retain behavioral identifiers after deletion.
                </p>
              </div>
              <span className="shrink-0 font-mono text-[10px] text-[#737373] dark:text-[#A3A3A3]">
                Review
              </span>
            </div>
          </>
        ) : (
          <div className="space-y-1.5 text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
            <p className="font-medium text-[#171717] dark:text-[#F5F5F5]">
              Gemini Plain-English Assessment
            </p>
            <p>• Auto-renewing annual billing with asymmetric cancellation friction.</p>
            <p>• Behavioral data shared with third-party affiliates beyond account closure.</p>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[#E5E5E5] pt-3 font-mono text-[10px] text-[#737373] dark:border-[#262626] dark:text-[#A3A3A3]">
          <span>Gemini API · Zod Schema</span>
          <span>Risk: Moderate-High</span>
        </div>
      </div>
    </div>
  );
}

function NeuralRetailPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2.5 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          neuralretail-ai · analytics
        </span>
        <span className="font-mono text-[10px] text-[#3B82F6] dark:text-[#60A5FA]">
          XGBoost · Prophet
        </span>
      </div>

      <div className="space-y-3.5 p-4">
        <svg viewBox="0 0 280 68" className="h-16 w-full" aria-hidden="true">
          <path
            d="M 8 52 L 54 46 L 100 48 L 145 34 L 190 29 L 235 20 L 272 13 L 272 27 L 235 32 L 190 38 L 145 34 Z"
            className="fill-[#3B82F6]/12 dark:fill-[#60A5FA]/15"
          />
          <polyline
            fill="none"
            strokeWidth="1.6"
            className="stroke-[#171717] dark:stroke-[#F5F5F5]"
            points="8,52 54,46 100,48 145,34"
          />
          <polyline
            fill="none"
            strokeWidth="1.6"
            strokeDasharray="3 3"
            className="stroke-[#3B82F6] dark:stroke-[#60A5FA]"
            points="145,34 190,29 235,21 272,16"
          />
        </svg>

        <div className="grid grid-cols-3 gap-2 border-t border-[#E5E5E5] pt-3 font-mono text-[10px] dark:border-[#262626]">
          <div>
            <p className="text-[#737373] dark:text-[#A3A3A3]">Forecast</p>
            <p className="mt-0.5 font-semibold text-[#171717] dark:text-[#F5F5F5]">Prophet</p>
          </div>
          <div>
            <p className="text-[#737373] dark:text-[#A3A3A3]">Churn</p>
            <p className="mt-0.5 font-semibold text-[#171717] dark:text-[#F5F5F5]">XGBoost</p>
          </div>
          <div>
            <p className="text-[#737373] dark:text-[#A3A3A3]">Cohorts</p>
            <p className="mt-0.5 font-semibold text-[#3B82F6] dark:text-[#60A5FA]">RFM Tiers</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function PortfolioOptimizerPreview() {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2.5 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          ga-pso · mean-variance
        </span>
        <span className="tabular-nums font-mono text-[10px] text-[#3B82F6] dark:text-[#60A5FA]">
          2021–2026 Backtest
        </span>
      </div>

      <div className="space-y-3.5 p-4">
        <div className="tabular-nums grid grid-cols-3 gap-2 font-mono">
          <div>
            <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">CAGR</p>
            <p className="mt-0.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
              22.42%
            </p>
          </div>
          <div>
            <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">Sharpe</p>
            <p className="mt-0.5 text-sm font-semibold text-[#3B82F6] dark:text-[#60A5FA]">
              1.48
            </p>
          </div>
          <div>
            <p className="text-[10px] text-[#737373] dark:text-[#A3A3A3]">Tests</p>
            <p className="mt-0.5 text-sm font-semibold text-[#171717] dark:text-[#F5F5F5]">
              199 / 199
            </p>
          </div>
        </div>

        <svg viewBox="0 0 280 62" className="h-14 w-full" aria-hidden="true">
          <polyline
            fill="none"
            strokeWidth="1.2"
            strokeDasharray="3 3"
            className="stroke-[#A3A3A3] dark:stroke-[#525252]"
            points="8,54 64,49 120,44 176,40 232,35 272,30"
          />
          <polyline
            fill="none"
            strokeWidth="1.8"
            className="stroke-[#3B82F6] dark:stroke-[#60A5FA]"
            points="8,54 64,45 120,37 176,27 232,19 272,10"
          />
        </svg>
      </div>
    </div>
  );
}

function PersonalFinanceSLMPreview() {
  const [prompt, setPrompt] = useState<'upi' | 'sip'>('upi');

  return (
    <div className="mx-auto w-full max-w-[400px] overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2.5 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          gemma-3-1b · offline sqlite
        </span>
        <span className="font-mono text-[10px] text-[#3B82F6] dark:text-[#60A5FA]">
          llama.cpp
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        <div className="tabular-nums grid grid-cols-2 gap-4 border-b border-[#E5E5E5] pb-3.5 dark:border-[#262626]">
          <div>
            <p className="font-mono text-[10px] text-[#737373] dark:text-[#A3A3A3]">Income</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#171717] dark:text-[#F5F5F5]">
              ₹1,18,500
            </p>
          </div>
          <div>
            <p className="font-mono text-[10px] text-[#737373] dark:text-[#A3A3A3]">Expenses</p>
            <p className="mt-0.5 font-display text-lg font-bold text-[#3B82F6] dark:text-[#60A5FA]">
              ₹42,380
            </p>
          </div>
        </div>

        <div className="tabular-nums space-y-2 text-xs">
          {[
            { label: 'UPI · Groceries', val: '-₹640' },
            { label: 'SIP · Index Fund', val: '₹10,000' },
            { label: 'NEFT · Monthly Rent', val: '-₹18,000' },
          ].map((row) => (
            <div key={row.label} className="flex items-center justify-between">
              <span className="text-[#737373] dark:text-[#A3A3A3]">{row.label}</span>
              <span className="font-mono font-medium text-[#171717] dark:text-[#F5F5F5]">
                {row.val}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#E5E5E5] pt-3 dark:border-[#262626]">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
            <span className="text-[#737373] dark:text-[#A3A3A3]">On-Device Assistant</span>
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => setPrompt('upi')}
                className={`pressable rounded px-2 py-1 ${
                  prompt === 'upi'
                    ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                    : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
                }`}
              >
                UPI
              </button>
              <button
                type="button"
                onClick={() => setPrompt('sip')}
                className={`pressable rounded px-2 py-1 ${
                  prompt === 'sip'
                    ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                    : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
                }`}
              >
                SIP/EMI
              </button>
            </div>
          </div>
          <p className="tabular-nums text-[11px] leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
            {prompt === 'upi'
              ? 'UPI spend is ₹14,210 across 19 transactions — processed locally with zero cloud calls.'
              : 'SIP (₹10,000) and EMI (₹4,250) remain within your ₹18,000 monthly allocation.'}
          </p>
        </div>
      </div>
    </div>
  );
}

function InvestifyPreview() {
  const [view, setView] = useState<'market' | 'ai'>('market');

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          investify-ai · nse/bse
        </span>
        <div className="flex items-center gap-1 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setView('market')}
            className={`pressable rounded px-2 py-1 ${
              view === 'market'
                ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
            }`}
          >
            Candles
          </button>
          <button
            type="button"
            onClick={() => setView('ai')}
            className={`pressable rounded px-2 py-1 ${
              view === 'ai'
                ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
            }`}
          >
            Llama 3
          </button>
        </div>
      </div>

      <div className="space-y-3.5 p-4 sm:p-5">
        {view === 'market' ? (
          <>
            <div className="tabular-nums flex items-baseline justify-between font-mono text-xs">
              <span className="font-semibold text-[#171717] dark:text-[#F5F5F5]">
                NIFTY 50 · Paper Wallet
              </span>
              <span className="text-[#3B82F6] dark:text-[#60A5FA]">₹10,00,000 Virtual</span>
            </div>

            {/* Minimal Candlestick Representation */}
            <svg viewBox="0 0 280 68" className="h-16 w-full" aria-hidden="true">
              {[
                { x: 24, y: 34, h: 16, wickTop: 26, wickBottom: 56, bull: true },
                { x: 64, y: 28, h: 14, wickTop: 20, wickBottom: 48, bull: true },
                { x: 104, y: 32, h: 12, wickTop: 25, wickBottom: 50, bull: false },
                { x: 144, y: 22, h: 18, wickTop: 15, wickBottom: 46, bull: true },
                { x: 184, y: 26, h: 10, wickTop: 20, wickBottom: 42, bull: false },
                { x: 224, y: 14, h: 18, wickTop: 8, wickBottom: 38, bull: true },
                { x: 260, y: 10, h: 14, wickTop: 5, wickBottom: 30, bull: true },
              ].map((c) => (
                <g key={c.x}>
                  <line
                    x1={c.x}
                    y1={c.wickTop}
                    x2={c.x}
                    y2={c.wickBottom}
                    strokeWidth="1.2"
                    className={
                      c.bull
                        ? 'stroke-[#3B82F6] dark:stroke-[#60A5FA]'
                        : 'stroke-[#A3A3A3] dark:stroke-[#525252]'
                    }
                  />
                  <rect
                    x={c.x - 5}
                    y={c.y}
                    width="10"
                    height={c.h}
                    rx="1.5"
                    className={
                      c.bull
                        ? 'fill-[#3B82F6] dark:fill-[#60A5FA]'
                        : 'fill-[#171717]/70 dark:fill-[#A3A3A3]/60'
                    }
                  />
                </g>
              ))}
            </svg>
          </>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-3 dark:border-[#262626] dark:bg-[#0A0A0A]">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#3B82F6] dark:text-[#60A5FA]">
                Groq · Llama 3 Stock Brief
              </p>
              <p className="mt-1 leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
                RSI (58.4) and 20-EMA crossover align with positive institutional volume across NSE large-caps.
              </p>
            </div>
            <div className="tabular-nums flex items-center justify-between font-mono text-[10px] text-[#737373] dark:text-[#A3A3A3]">
              <span>Google News RSS Scanner</span>
              <span className="text-[#3B82F6] dark:text-[#60A5FA]">Bullish Signal</span>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between border-t border-[#E5E5E5] pt-3 font-mono text-[10px] text-[#737373] dark:border-[#262626] dark:text-[#A3A3A3]">
          <span>WebSocket · FastAPI</span>
          <span>Google Cloud Run</span>
        </div>
      </div>
    </div>
  );
}

function MedGemmaPreview() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');

  return (
    <div className="overflow-hidden rounded-xl border border-[#E5E5E5] bg-[#F7F7F7]/80 text-left dark:border-[#262626] dark:bg-[#141414]/80">
      <div className="flex items-center justify-between border-b border-[#E5E5E5] px-4 py-2 dark:border-[#262626]">
        <span className="font-mono text-[11px] text-[#737373] dark:text-[#A3A3A3]">
          medgemma-4b · 6 modalities
        </span>
        <div className="flex items-center gap-1 font-mono text-[10px]">
          <button
            type="button"
            onClick={() => setLang('en')}
            className={`pressable rounded px-2 py-1 ${
              lang === 'en'
                ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
            }`}
          >
            EN
          </button>
          <button
            type="button"
            onClick={() => setLang('hi')}
            className={`pressable rounded px-2 py-1 ${
              lang === 'hi'
                ? 'font-semibold text-[#3B82F6] dark:text-[#60A5FA]'
                : 'text-[#737373] hover:text-[#171717] dark:text-[#A3A3A3] dark:hover:text-[#F5F5F5]'
            }`}
          >
            HI
          </button>
        </div>
      </div>

      <div className="space-y-3.5 p-4 sm:p-5">
        <div className="grid grid-cols-3 gap-1.5 font-mono text-[10px]">
          {['Chest X-Ray', 'Brain MRI', 'Dermatology', 'Ophthalmology', 'Dental YOLO', 'EHR SOAP'].map(
            (mod) => (
              <div
                key={mod}
                className="truncate rounded-md border border-[#E5E5E5] bg-[#FFFFFF] px-2 py-1.5 text-center text-[#171717] dark:border-[#262626] dark:bg-[#0A0A0A] dark:text-[#F5F5F5]"
              >
                {mod}
              </div>
            )
          )}
        </div>

        <div className="rounded-lg border border-[#E5E5E5] bg-[#FFFFFF] p-3 dark:border-[#262626] dark:bg-[#0A0A0A]">
          <p className="font-mono text-[10px] uppercase tracking-wider text-[#3B82F6] dark:text-[#60A5FA]">
            {lang === 'en' ? 'IndicTrans2 · Clinical Output' : 'IndicTrans2 · हिंदी अनुवाद'}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#737373] dark:text-[#A3A3A3]">
            {lang === 'en'
              ? 'Structured SOAP summary, bounding-box dental labels, ReportLab A4 PDF, and Web Speech readout ready.'
              : 'संरचित SOAP सारांश, डेंटल बाउंडिंग-बॉक्स लेबल, A4 PDF रिपोर्ट और वॉइस रीडआउट तैयार है।'}
          </p>
        </div>

        <div className="flex items-center justify-between border-t border-[#E5E5E5] pt-3 font-mono text-[10px] text-[#737373] dark:border-[#262626] dark:text-[#A3A3A3]">
          <span>FastAPI · MongoDB Audit</span>
          <span>ReportLab PDF · Speech API</span>
        </div>
      </div>
    </div>
  );
}
