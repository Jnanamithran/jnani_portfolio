import { useEffect, useId, useMemo, useRef, useState } from 'react';
import SectionHeading from '../components/ui/SectionHeading';
import Button from '../components/ui/Button';

const GITHUB_USERNAME = 'Jnanamithran';
const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
const GITHUB_API_URL = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USERNAME}?y=last`;

const CHART_WIDTH = 820;
const CHART_HEIGHT = 240;
const PADDING = { top: 22, right: 18, bottom: 34, left: 40 };
const PLOT_WIDTH = CHART_WIDTH - PADDING.left - PADDING.right;
const PLOT_HEIGHT = CHART_HEIGHT - PADDING.top - PADDING.bottom;

const SHORT_MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function formatUtcDate(dateStr, includeYear = false) {
  const [year, month, day] = dateStr.split('-').map(Number);
  const monthLabel = SHORT_MONTHS[(month || 1) - 1] ?? '';
  return includeYear ? `${monthLabel} ${day}, ${year}` : `${monthLabel} ${day}`;
}

function formatMonthKey(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  const monthLabel = SHORT_MONTHS[(month || 1) - 1] ?? '';
  return { short: monthLabel, full: `${monthLabel} ${year}` };
}

function getNiceCeiling(maxValue) {
  if (maxValue <= 0) return 10;
  const roughStep = maxValue / 2;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const residual = roughStep / magnitude;
  let niceStep;
  if (residual <= 1) niceStep = magnitude;
  else if (residual <= 2) niceStep = 2 * magnitude;
  else if (residual <= 2.5) niceStep = 2.5 * magnitude;
  else if (residual <= 5) niceStep = 5 * magnitude;
  else niceStep = 10 * magnitude;
  return Math.max(2, Math.ceil(maxValue / niceStep) * niceStep);
}

/**
 * Generates a monotone cubic Hermite spline SVG path so curves stay smooth
 * without overshooting below the zero baseline.
 */
function buildMonotonePath(points) {
  if (points.length === 0) return '';
  if (points.length === 1) return `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;

  const n = points.length;
  const dx = new Array(n - 1);
  const dy = new Array(n - 1);
  const slopes = new Array(n - 1);

  for (let i = 0; i < n - 1; i += 1) {
    dx[i] = points[i + 1].x - points[i].x;
    dy[i] = points[i + 1].y - points[i].y;
    slopes[i] = dx[i] !== 0 ? dy[i] / dx[i] : 0;
  }

  const tangents = new Array(n).fill(0);
  tangents[0] = slopes[0];
  tangents[n - 1] = slopes[n - 2];

  for (let i = 1; i < n - 1; i += 1) {
    if (slopes[i - 1] * slopes[i] <= 0) {
      tangents[i] = 0;
    } else {
      tangents[i] = (slopes[i - 1] + slopes[i]) / 2;
      const alpha = tangents[i] / slopes[i - 1];
      const beta = tangents[i] / slopes[i];
      const norm = Math.hypot(alpha, beta);
      if (norm > 3) {
        const tau = 3 / norm;
        tangents[i] = tau * alpha * slopes[i - 1];
      }
    }
  }

  let path = `M ${points[0].x.toFixed(2)} ${points[0].y.toFixed(2)}`;
  for (let i = 0; i < n - 1; i += 1) {
    const segDx = dx[i] / 3;
    const cp1x = points[i].x + segDx;
    const cp1y = points[i].y + tangents[i] * segDx;
    const cp2x = points[i + 1].x - segDx;
    const cp2y = points[i + 1].y - tangents[i + 1] * segDx;
    path += ` C ${cp1x.toFixed(2)} ${cp1y.toFixed(2)}, ${cp2x.toFixed(2)} ${cp2y.toFixed(2)}, ${points[i + 1].x.toFixed(2)} ${points[i + 1].y.toFixed(2)}`;
  }
  return path;
}

function aggregateSeries(contributions, viewMode) {
  if (!contributions?.length) return [];

  if (viewMode === 'monthly') {
    const monthBuckets = new Map();
    for (const day of contributions) {
      const key = day.date.slice(0, 7);
      const existing = monthBuckets.get(key);
      if (existing) {
        existing.count += day.count;
        existing.days += 1;
      } else {
        monthBuckets.set(key, { key, count: day.count, days: 1 });
      }
    }
    let items = Array.from(monthBuckets.values());
    if (items.length > 12 && items[0].days < 10) {
      items = items.slice(1);
    }
    return items.map(item => {
      const { short, full } = formatMonthKey(item.key);
      return {
        id: item.key,
        axisLabel: short,
        tooltipLabel: full,
        count: item.count,
      };
    });
  }

  // Weekly aggregation (7-day windows)
  const weeks = [];
  for (let i = 0; i < contributions.length; i += 7) {
    const slice = contributions.slice(i, i + 7);
    const start = slice[0].date;
    const end = slice[slice.length - 1].date;
    const count = slice.reduce((sum, item) => sum + item.count, 0);
    const [, month] = start.split('-').map(Number);
    weeks.push({
      id: `${start}_${end}`,
      start,
      monthIndex: (month || 1) - 1,
      axisLabel: SHORT_MONTHS[(month || 1) - 1] ?? '',
      tooltipLabel: `${formatUtcDate(start)} – ${formatUtcDate(end, true)}`,
      count,
    });
  }
  return weeks;
}

export default function Live() {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');
  const [viewMode, setViewMode] = useState('weekly');
  const [activeIndex, setActiveIndex] = useState(null);
  const svgRef = useRef(null);
  const gradientId = useId();
  const glowId = useId();

  useEffect(() => {
    const controller = new AbortController();
    setStatus('loading');

    fetch(GITHUB_API_URL, { signal: controller.signal })
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(json => {
        if (!Array.isArray(json?.contributions)) {
          throw new Error('Unexpected GitHub contributions payload.');
        }
        setData(json);
        setStatus('ready');
      })
      .catch(error => {
        if (error.name === 'AbortError') return;
        console.error('Failed to load GitHub contribution data.', error);
        setStatus('error');
      });

    return () => controller.abort();
  }, []);

  const series = useMemo(
    () => aggregateSeries(data?.contributions, viewMode),
    [data, viewMode],
  );

  const stats = useMemo(() => {
    if (!data?.contributions?.length) {
      return { total: 0, activeDays: 0, peakCount: 0, peakLabel: '—' };
    }
    const total = data.total?.lastYear ?? data.contributions.reduce((sum, day) => sum + day.count, 0);
    const activeDays = data.contributions.filter(day => day.count > 0).length;
    let peakItem = series[0] ?? { count: 0, tooltipLabel: '—' };
    for (const item of series) {
      if (item.count > peakItem.count) peakItem = item;
    }
    return {
      total,
      activeDays,
      peakCount: peakItem.count,
      peakLabel: peakItem.tooltipLabel,
    };
  }, [data, series]);

  const chart = useMemo(() => {
    if (!series.length) return null;

    const rawMax = Math.max(...series.map(item => item.count), 0);
    const yMax = getNiceCeiling(rawMax);
    const baselineY = PADDING.top + PLOT_HEIGHT;
    const stepX = series.length > 1 ? PLOT_WIDTH / (series.length - 1) : 0;

    const points = series.map((item, index) => {
      const x = series.length > 1 ? PADDING.left + index * stepX : PADDING.left + PLOT_WIDTH / 2;
      const y = baselineY - (item.count / yMax) * PLOT_HEIGHT;
      return { ...item, index, x, y };
    });

    const linePath = buildMonotonePath(points);
    const areaPath = `${linePath} L ${points[points.length - 1].x.toFixed(2)} ${baselineY.toFixed(2)} L ${points[0].x.toFixed(2)} ${baselineY.toFixed(2)} Z`;

    const yTicks = [0, Math.round(yMax / 2), yMax].map(value => ({
      value,
      y: baselineY - (value / yMax) * PLOT_HEIGHT,
    }));

    // Choose clean non-overlapping X-axis labels
    const xTicks = [];
    if (viewMode === 'monthly') {
      points.forEach((pt, idx) => {
        xTicks.push({ x: pt.x, label: pt.axisLabel, hideOnMobile: idx % 2 === 1 });
      });
    } else {
      let lastMonth = -1;
      let lastTickX = -Infinity;
      points.forEach(pt => {
        if (pt.monthIndex !== lastMonth && pt.x - lastTickX >= 48) {
          xTicks.push({
            x: pt.x,
            label: pt.axisLabel,
            hideOnMobile: xTicks.length % 2 === 1,
          });
          lastMonth = pt.monthIndex;
          lastTickX = pt.x;
        }
      });
    }

    return { points, linePath, areaPath, baselineY, yTicks, xTicks };
  }, [series, viewMode]);

  const resolvedIndex = activeIndex !== null && chart && activeIndex < chart.points.length
    ? activeIndex
    : null;
  const activePoint = resolvedIndex !== null ? chart.points[resolvedIndex] : null;

  const updatePointerIndex = clientX => {
    const svg = svgRef.current;
    if (!svg || !chart?.points.length) return;
    const rect = svg.getBoundingClientRect();
    if (!rect.width) return;

    const svgX = ((clientX - rect.left) / rect.width) * CHART_WIDTH;
    const clampedX = Math.max(PADDING.left, Math.min(PADDING.left + PLOT_WIDTH, svgX));
    const ratio = (clampedX - PADDING.left) / PLOT_WIDTH;
    const index = Math.round(ratio * (chart.points.length - 1));
    setActiveIndex(Math.max(0, Math.min(chart.points.length - 1, index)));
  };

  const handleKeyDown = event => {
    if (!chart?.points.length) return;
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      setActiveIndex(prev => (prev === null ? 0 : Math.min(chart.points.length - 1, prev + 1)));
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      setActiveIndex(prev => (prev === null ? chart.points.length - 1 : Math.max(0, prev - 1)));
    } else if (event.key === 'Escape') {
      setActiveIndex(null);
    }
  };

  return (
    <section id="live" className="section-space live-section">
      <div className="content-width">
        <SectionHeading
          eyebrow="03 / Activity"
          title="A small window into the work."
          description="Live contribution velocity over the past year, kept secondary to the projects themselves."
        />

        <article className="activity-card">
          <div className="activity-card-heading">
            <div>
              <span className="activity-label">GITHUB CONTRIBUTION GRAPH · LAST 12 MONTHS</span>
              <h3>Building in public, one commit at a time.</h3>
            </div>
            <Button
              href={GITHUB_PROFILE_URL}
              variant="text"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="View Jnanamithran's GitHub profile (opens in a new tab)"
            >
              GitHub profile <span aria-hidden="true">↗</span>
            </Button>
          </div>

          {status === 'error' ? (
            <p className="activity-state" role="alert">
              The contribution graph could not be loaded right now.{' '}
              <a href={GITHUB_PROFILE_URL} target="_blank" rel="noopener noreferrer">
                View the GitHub profile instead.
              </a>
            </p>
          ) : (
            <>
              <div className="activity-toolbar">
                <div className="activity-stats" aria-label="GitHub contribution summary">
                  <div className="activity-stat">
                    <span className="activity-stat-value">
                      {status === 'loading' ? '—' : stats.total}
                    </span>
                    <span className="activity-stat-label">Total contributions</span>
                  </div>
                  <div className="activity-stat">
                    <span className="activity-stat-value">
                      {status === 'loading' ? '—' : stats.peakCount}
                    </span>
                    <span className="activity-stat-label">
                      Peak {viewMode === 'weekly' ? 'week' : 'month'}
                    </span>
                  </div>
                  <div className="activity-stat">
                    <span className="activity-stat-value">
                      {status === 'loading' ? '—' : `${stats.activeDays}d`}
                    </span>
                    <span className="activity-stat-label">Active days</span>
                  </div>
                </div>

                <div className="activity-toggle" role="group" aria-label="Graph granularity">
                  <button
                    type="button"
                    className={`activity-toggle-btn ${viewMode === 'weekly' ? 'is-active' : ''}`}
                    aria-pressed={viewMode === 'weekly'}
                    onClick={() => {
                      setViewMode('weekly');
                      setActiveIndex(null);
                    }}
                  >
                    Weekly
                  </button>
                  <button
                    type="button"
                    className={`activity-toggle-btn ${viewMode === 'monthly' ? 'is-active' : ''}`}
                    aria-pressed={viewMode === 'monthly'}
                    onClick={() => {
                      setViewMode('monthly');
                      setActiveIndex(null);
                    }}
                  >
                    Monthly
                  </button>
                </div>
              </div>

              <div className="activity-chart">
                {status === 'loading' || !chart ? (
                  <div className="activity-skeleton" role="status" aria-label="Loading contribution graph">
                    <div className="activity-skeleton-wave" />
                  </div>
                ) : (
                  <div className="activity-graph-stage">
                    <div className="activity-readout" aria-live="polite">
                      {activePoint ? (
                        <>
                          <span className="activity-readout-dot" aria-hidden="true" />
                          <span className="activity-readout-date">{activePoint.tooltipLabel}</span>
                          <span className="activity-readout-count">
                            {activePoint.count} {activePoint.count === 1 ? 'contribution' : 'contributions'}
                          </span>
                        </>
                      ) : (
                        <span className="activity-readout-hint">
                          Hover or tap across the curve to inspect {viewMode === 'weekly' ? 'weekly' : 'monthly'} commits · Peak: {stats.peakLabel} ({stats.peakCount})
                        </span>
                      )}
                    </div>

                    <svg
                      ref={svgRef}
                      className="activity-svg"
                      viewBox={`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`}
                      role="img"
                      tabIndex={0}
                      aria-label={`Interactive ${viewMode} GitHub contribution graph for ${GITHUB_USERNAME} showing ${stats.total} contributions over the last year. Use left and right arrow keys to inspect individual data points.`}
                      onPointerMove={event => updatePointerIndex(event.clientX)}
                      onPointerDown={event => updatePointerIndex(event.clientX)}
                      onPointerLeave={() => setActiveIndex(null)}
                      onBlur={() => setActiveIndex(null)}
                      onKeyDown={handleKeyDown}
                    >
                      <defs>
                        <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.34" />
                          <stop offset="75%" stopColor="var(--accent)" stopOpacity="0.06" />
                          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
                        </linearGradient>
                        <filter id={glowId} x="-20%" y="-20%" width="140%" height="140%">
                          <feGaussianBlur stdDeviation="3" result="blur" />
                          <feMerge>
                            <feMergeNode in="blur" />
                            <feMergeNode in="SourceGraphic" />
                          </feMerge>
                        </filter>
                      </defs>

                      {/* Horizontal gridlines and Y-axis values */}
                      {chart.yTicks.map(tick => (
                        <g key={tick.value}>
                          <line
                            x1={PADDING.left}
                            x2={CHART_WIDTH - PADDING.right}
                            y1={tick.y}
                            y2={tick.y}
                            className={tick.value === 0 ? 'activity-axis-baseline' : 'activity-grid-line'}
                          />
                          <text
                            x={PADDING.left - 8}
                            y={tick.y + 3}
                            textAnchor="end"
                            className="activity-axis-text"
                          >
                            {tick.value}
                          </text>
                        </g>
                      ))}

                      {/* X-axis month labels */}
                      {chart.xTicks.map((tick, idx) => (
                        <text
                          key={`${tick.label}-${idx}`}
                          x={tick.x}
                          y={CHART_HEIGHT - 10}
                          textAnchor="middle"
                          className={`activity-axis-text ${tick.hideOnMobile ? 'activity-axis-hide-sm' : ''}`}
                        >
                          {tick.label}
                        </text>
                      ))}

                      {/* Area fill under the spline */}
                      <path
                        key={`area-${viewMode}`}
                        d={chart.areaPath}
                        fill={`url(#${gradientId})`}
                        className="activity-area-path"
                      />

                      {/* Monotone spline curve */}
                      <path
                        key={`line-${viewMode}`}
                        d={chart.linePath}
                        fill="none"
                        stroke="var(--accent)"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        className="activity-line-path"
                      />

                      {/* Subtle data nodes in Monthly mode or non-zero highlights */}
                      {viewMode === 'monthly' && chart.points.map(pt => (
                        <circle
                          key={pt.id}
                          cx={pt.x}
                          cy={pt.y}
                          r={resolvedIndex === pt.index ? 5.5 : 3.2}
                          className={`activity-node ${resolvedIndex === pt.index ? 'is-active' : ''}`}
                        />
                      ))}

                      {/* Interactive hover crosshair & active point marker */}
                      {activePoint && (
                        <g className="activity-crosshair">
                          <line
                            x1={activePoint.x}
                            x2={activePoint.x}
                            y1={PADDING.top}
                            y2={chart.baselineY}
                            className="activity-crosshair-line"
                          />
                          <circle
                            cx={activePoint.x}
                            cy={activePoint.y}
                            r="9"
                            className="activity-point-halo"
                          />
                          <circle
                            cx={activePoint.x}
                            cy={activePoint.y}
                            r="4.5"
                            filter={`url(#${glowId})`}
                            className="activity-point-core"
                          />
                        </g>
                      )}
                    </svg>
                  </div>
                )}
              </div>
            </>
          )}

          <p className="activity-caption">
            Synced live from GitHub activity for @{GITHUB_USERNAME} ({viewMode === 'weekly' ? '53 weekly intervals' : 'monthly totals'}).
          </p>
        </article>
      </div>
    </section>
  );
}
