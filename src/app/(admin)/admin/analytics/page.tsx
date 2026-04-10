'use client';

import { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/lib/auth';

/* ═══════════════════════════════════════════════════
   TYPES
   ═══════════════════════════════════════════════════ */

interface DataPoint {
  date: string;
  value: number;
}

interface StatsData {
  users_total: DataPoint[];
  competitions_active: DataPoint[];
  submissions_total: DataPoint[];
  revenue_monthly: DataPoint[];
  architects_pro: DataPoint[];
}

/* ═══════════════════════════════════════════════════
   SPINNER
   ═══════════════════════════════════════════════════ */

function Spinner({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" className="animate-spin">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2.5" className="opacity-20" />
      <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   SVG CHART COMPONENTS
   ═══════════════════════════════════════════════════ */

function formatMonth(dateStr: string): string {
  const parts = dateStr.split('-');
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthIdx = parseInt(parts[1], 10) - 1;
  return months[monthIdx] || dateStr;
}

function formatValue(v: number): string {
  if (v >= 1000000) return `${(v / 1000000).toFixed(1)}M`;
  if (v >= 1000) return `${(v / 1000).toFixed(1)}K`;
  return v.toString();
}

/* ─── Line Chart ────────────────────────────────── */

function LineChart({
  data,
  color = '#EBFA13',
  label,
}: {
  data: DataPoint[];
  color?: string;
  label: string;
}) {
  const width = 480;
  const height = 200;
  const padLeft = 50;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 40;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-white/20 text-[12px]">
        No data available
      </div>
    );
  }

  const values = data.map((d) => d.value);
  const minVal = Math.min(...values) * 0.9;
  const maxVal = Math.max(...values) * 1.1 || 1;
  const range = maxVal - minVal || 1;

  const points = data.map((d, i) => {
    const x = padLeft + (i / Math.max(data.length - 1, 1)) * chartW;
    const y = padTop + chartH - ((d.value - minVal) / range) * chartH;
    return { x, y, ...d };
  });

  const polylinePoints = points.map((p) => `${p.x},${p.y}`).join(' ');

  // Gradient area path
  const areaPath = [
    `M ${points[0].x},${padTop + chartH}`,
    `L ${points[0].x},${points[0].y}`,
    ...points.slice(1).map((p) => `L ${p.x},${p.y}`),
    `L ${points[points.length - 1].x},${padTop + chartH}`,
    'Z',
  ].join(' ');

  // Y-axis labels (5 ticks)
  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = minVal + (range * i) / 4;
    const y = padTop + chartH - (i / 4) * chartH;
    return { val, y };
  });

  // X-axis: show up to 6 labels evenly spaced
  const maxLabels = 6;
  const step = Math.max(1, Math.floor(data.length / maxLabels));
  const xLabels = data.filter((_, i) => i % step === 0 || i === data.length - 1);

  const gradientId = `grad-${label.replace(/\s+/g, '')}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.25" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {yTicks.map((tick, i) => (
        <line
          key={i}
          x1={padLeft}
          y1={tick.y}
          x2={width - padRight}
          y2={tick.y}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}

      {/* Area fill */}
      <path d={areaPath} fill={`url(#${gradientId})`} />

      {/* Line */}
      <polyline
        points={polylinePoints}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Dots */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} />
      ))}

      {/* Y-axis labels */}
      {yTicks.map((tick, i) => (
        <text
          key={i}
          x={padLeft - 8}
          y={tick.y + 3.5}
          textAnchor="end"
          fill="rgba(255,255,255,0.25)"
          fontSize="9"
          fontFamily="monospace"
        >
          {formatValue(Math.round(tick.val))}
        </text>
      ))}

      {/* X-axis labels */}
      {xLabels.map((d, i) => {
        const idx = data.indexOf(d);
        const x = padLeft + (idx / Math.max(data.length - 1, 1)) * chartW;
        return (
          <text
            key={i}
            x={x}
            y={height - 8}
            textAnchor="middle"
            fill="rgba(255,255,255,0.25)"
            fontSize="9"
            fontFamily="monospace"
          >
            {formatMonth(d.date)}
          </text>
        );
      })}
    </svg>
  );
}

/* ─── Bar Chart ─────────────────────────────────── */

function BarChart({
  data,
  color = '#EBFA13',
}: {
  data: DataPoint[];
  color?: string;
}) {
  const width = 480;
  const height = 200;
  const padLeft = 50;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 40;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-white/20 text-[12px]">
        No data available
      </div>
    );
  }

  const values = data.map((d) => d.value);
  const maxVal = Math.max(...values) * 1.15 || 1;

  const barGap = 4;
  const barWidth = Math.max(8, (chartW - barGap * data.length) / data.length);

  // Y-axis ticks
  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = (maxVal * i) / 4;
    const y = padTop + chartH - (i / 4) * chartH;
    return { val, y };
  });

  // X-axis: show up to 6 labels
  const maxLabels = 6;
  const step = Math.max(1, Math.floor(data.length / maxLabels));

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      {/* Grid lines */}
      {yTicks.map((tick, i) => (
        <line
          key={i}
          x1={padLeft}
          y1={tick.y}
          x2={width - padRight}
          y2={tick.y}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}

      {/* Bars */}
      {data.map((d, i) => {
        const barH = (d.value / maxVal) * chartH;
        const x = padLeft + (i / data.length) * chartW + barGap / 2;
        const y = padTop + chartH - barH;
        return (
          <rect
            key={i}
            x={x}
            y={y}
            width={barWidth}
            height={barH}
            fill={color}
            rx="2"
            opacity="0.85"
          />
        );
      })}

      {/* Y-axis labels */}
      {yTicks.map((tick, i) => (
        <text
          key={i}
          x={padLeft - 8}
          y={tick.y + 3.5}
          textAnchor="end"
          fill="rgba(255,255,255,0.25)"
          fontSize="9"
          fontFamily="monospace"
        >
          {formatValue(Math.round(tick.val))}
        </text>
      ))}

      {/* X-axis labels */}
      {data.map((d, i) => {
        if (i % step !== 0 && i !== data.length - 1) return null;
        const x = padLeft + (i / data.length) * chartW + barWidth / 2 + barGap / 2;
        return (
          <text
            key={i}
            x={x}
            y={height - 8}
            textAnchor="middle"
            fill="rgba(255,255,255,0.25)"
            fontSize="9"
            fontFamily="monospace"
          >
            {formatMonth(d.date)}
          </text>
        );
      })}
    </svg>
  );
}

/* ─── Area Chart ────────────────────────────────── */

function AreaChart({
  data,
  color = '#22d3ee',
}: {
  data: DataPoint[];
  color?: string;
}) {
  const width = 480;
  const height = 200;
  const padLeft = 50;
  const padRight = 20;
  const padTop = 20;
  const padBottom = 40;

  const chartW = width - padLeft - padRight;
  const chartH = height - padTop - padBottom;

  if (data.length === 0) {
    return (
      <div className="flex items-center justify-center h-[200px] text-white/20 text-[12px]">
        No data available
      </div>
    );
  }

  const values = data.map((d) => d.value);
  const minVal = Math.min(...values) * 0.9;
  const maxVal = Math.max(...values) * 1.1 || 1;
  const range = maxVal - minVal || 1;

  const points = data.map((d, i) => {
    const x = padLeft + (i / Math.max(data.length - 1, 1)) * chartW;
    const y = padTop + chartH - ((d.value - minVal) / range) * chartH;
    return { x, y, ...d };
  });

  // Smooth curve using quadratic bezier
  let linePath = `M ${points[0].x},${points[0].y}`;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1];
    const curr = points[i];
    const cpx = (prev.x + curr.x) / 2;
    linePath += ` Q ${cpx},${prev.y} ${cpx},${(prev.y + curr.y) / 2}`;
    if (i === points.length - 1) {
      linePath += ` Q ${cpx},${curr.y} ${curr.x},${curr.y}`;
    }
  }

  const areaPath =
    linePath +
    ` L ${points[points.length - 1].x},${padTop + chartH} L ${points[0].x},${padTop + chartH} Z`;

  // Y-axis ticks
  const yTicks = Array.from({ length: 5 }, (_, i) => {
    const val = minVal + (range * i) / 4;
    const y = padTop + chartH - (i / 4) * chartH;
    return { val, y };
  });

  // X-axis labels
  const maxLabels = 6;
  const step = Math.max(1, Math.floor(data.length / maxLabels));
  const xLabels = data.filter((_, i) => i % step === 0 || i === data.length - 1);

  const gradientId = `area-grad-${color.replace('#', '')}`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {yTicks.map((tick, i) => (
        <line
          key={i}
          x1={padLeft}
          y1={tick.y}
          x2={width - padRight}
          y2={tick.y}
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="1"
        />
      ))}

      {/* Area fill */}
      <path d={areaPath} fill={`url(#${gradientId})`} />

      {/* Line */}
      <path d={linePath} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />

      {/* Dots */}
      {points.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r="2.5" fill={color} />
      ))}

      {/* Y-axis labels */}
      {yTicks.map((tick, i) => (
        <text
          key={i}
          x={padLeft - 8}
          y={tick.y + 3.5}
          textAnchor="end"
          fill="rgba(255,255,255,0.25)"
          fontSize="9"
          fontFamily="monospace"
        >
          {formatValue(Math.round(tick.val))}
        </text>
      ))}

      {/* X-axis labels */}
      {xLabels.map((d, i) => {
        const idx = data.indexOf(d);
        const x = padLeft + (idx / Math.max(data.length - 1, 1)) * chartW;
        return (
          <text
            key={i}
            x={x}
            y={height - 8}
            textAnchor="middle"
            fill="rgba(255,255,255,0.25)"
            fontSize="9"
            fontFamily="monospace"
          >
            {formatMonth(d.date)}
          </text>
        );
      })}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════
   KPI CARD
   ═══════════════════════════════════════════════════ */

function KpiCard({ label, value, prefix }: { label: string; value: string; prefix?: string }) {
  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-5">
      <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">{label}</p>
      <p className="text-[28px] font-light text-white leading-none">
        {prefix && <span className="text-[18px] text-white/40 mr-0.5">{prefix}</span>}
        {value}
      </p>
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   CHART CARD WRAPPER
   ═══════════════════════════════════════════════════ */

function ChartCard({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-[#111111] border border-white/[0.06] rounded-xl p-6">
      <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-4">{title}</p>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════════
   MAIN PAGE
   ═══════════════════════════════════════════════════ */

export default function AnalyticsPage() {
  const { user, loading: authLoading } = useAuth();
  const [data, setData] = useState<StatsData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading || !user) return;

    fetch('/api/admin/stats')
      .then((res) => {
        if (!res.ok) throw new Error('Failed to load analytics');
        return res.json();
      })
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [authLoading, user]);

  /* KPI values: latest from each metric */
  const kpis = useMemo(() => {
    if (!data) return { users: '0', mrr: '0', competitions: '0', pro: '0' };

    const latest = (arr: DataPoint[] | undefined) =>
      arr && arr.length > 0 ? arr[arr.length - 1].value : 0;

    return {
      users: formatValue(latest(data.users_total)),
      mrr: formatValue(latest(data.revenue_monthly)),
      competitions: formatValue(latest(data.competitions_active)),
      pro: formatValue(latest(data.architects_pro)),
    };
  }, [data]);

  /* Loading */
  if (authLoading || loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner />
          <span className="text-[12px] text-white/25">Loading analytics...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center space-y-3">
          <p className="text-white/40 text-sm">{error}</p>
          <button onClick={() => window.location.reload()} className="text-[#EBFA13] text-sm hover:underline">
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] px-6 py-8 lg:px-10 lg:py-10">
      {/* Header */}
      <div className="mb-8">
        <p className="font-mono text-[9px] tracking-[0.22em] uppercase text-white/25 mb-2">
          Admin
        </p>
        <h1 className="text-[22px] font-semibold tracking-[-0.02em] text-white">
          Platform Analytics
        </h1>
      </div>

      {/* KPI Summary Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <KpiCard label="Current Users" value={kpis.users} />
        <KpiCard label="MRR" value={kpis.mrr} prefix="$" />
        <KpiCard label="Active Competitions" value={kpis.competitions} />
        <KpiCard label="Pro Subscribers" value={kpis.pro} />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard title="User Growth">
          <LineChart
            data={data?.users_total || []}
            color="#EBFA13"
            label="User Growth"
          />
        </ChartCard>

        <ChartCard title="Monthly Revenue">
          <BarChart
            data={data?.revenue_monthly || []}
            color="#EBFA13"
          />
        </ChartCard>

        <ChartCard title="Submissions Volume">
          <AreaChart
            data={data?.submissions_total || []}
            color="#22d3ee"
          />
        </ChartCard>

        <ChartCard title="Pro Subscribers">
          <LineChart
            data={data?.architects_pro || []}
            color="#22d3ee"
            label="Pro Subscribers"
          />
        </ChartCard>
      </div>
    </div>
  );
}
