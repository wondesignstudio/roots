import { forwardRef, type MouseEventHandler } from "react";
import { Check, MapPin } from "lucide-react";

type Action = MouseEventHandler<HTMLButtonElement>;
export type MapMarkerProps = { selected?: boolean; disabled?: boolean } & (
  | { kind: "pin"; name: string; onPreview?: Action }
  | {
      kind: "cluster";
      count: number;
      atMaxZoom?: boolean;
      onZoom?: Action;
      onList?: Action;
    }
);

/** Keep the trigger mounted while the product owns the preview, list or map. */
export const MapMarker = forwardRef<HTMLButtonElement, MapMarkerProps>(
  function MapMarker(props, ref) {
    const group = props.kind === "cluster";
    const label = group ? props.count + "곳 보기" : props.name.trim();
    if (
      !label ||
      (group && (!Number.isSafeInteger(props.count) || props.count < 1))
    )
      return null;
    const action = group ? (props.atMaxZoom ? "list" : "zoom") : "preview";
    const activate = group
      ? props.atMaxZoom
        ? props.onList
        : props.onZoom
      : props.onPreview;
    return (
      <button
        ref={ref}
        type="button"
        className="roots-marker"
        data-kind={props.kind}
        data-action={action}
        aria-label={label}
        aria-pressed={!!props.selected}
        disabled={props.disabled}
        onClick={activate}
      >
        <span aria-hidden="true">
          {group ? props.count : <MapPin size={24} strokeWidth={2} />}
        </span>
        <span className="roots-marker-check" aria-hidden="true">
          <Check size={12} strokeWidth={3} />
        </span>
      </button>
    );
  },
);

export type MetricValue = number | null | "pending";
export type DailyBar = { date: string; value: MetricValue; today?: boolean };
export type ComparisonBar = {
  label: string;
  numerator: MetricValue;
  denominator: MetricValue;
};
export type BarChartProps =
  | { variant: "daily"; label: string; data: readonly DailyBar[] }
  | { variant: "comparison"; label: string; data: readonly ComparisonBar[] };
const fmt = new Intl.NumberFormat("ko-KR");
const percent = new Intl.NumberFormat("ko-KR", {
  style: "percent",
  maximumFractionDigits: 1,
});
const usable = (v: MetricValue): v is number =>
  typeof v === "number" && Number.isFinite(v) && v >= 0;
function count(v: MetricValue) {
  return usable(v) ? fmt.format(v) : v === "pending" ? "수집 전" : "누락";
}
const stamp = (s: string) => s.replace(/^\d{4}-0?(\d+)-0?(\d+)$/, "$1/$2");

function Daily({ data }: { data: readonly DailyBar[] }) {
  const max = data.reduce(
    (n, row) => (usable(row.value) ? Math.max(n, row.value) : n),
    1,
  );
  const dense = data.length > 7;
  return (
    <>
      <div className="roots-bars" data-dense={dense} aria-hidden="true">
        {data.map(({ date, value, today }) => {
          const h =
            usable(value) && value > 0
              ? Math.max(1, Math.round((1000 * value) / max))
              : 0;
          return (
            <div
              key={date}
              data-today={!!today}
              data-state={
                usable(value)
                  ? value === 0
                    ? "zero"
                    : "number"
                  : value === "pending"
                    ? "pending"
                    : "missing"
              }
            >
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 100 1000"
                preserveAspectRatio="none"
              >
                {h > 0 && <rect x="0" width="100" y={1000 - h} height={h} />}
              </svg>
            </div>
          );
        })}
      </div>
      {data.length > 0 && (
        <div aria-hidden="true" className="roots-bars-axis">
          <span>{stamp(data[0].date)}</span>
          {data.length > 1 && <span>{stamp(data[data.length - 1].date)}</span>}
        </div>
      )}
      <ul className="roots-bars-values">
        {data.map(({ date, value, today }) => (
          <li key={date} aria-current={today ? "date" : undefined}>
            <time dateTime={date}>
              {stamp(date)}
              {today ? " 오늘" : ""}
            </time>
            <strong>
              {count(value)}
              {usable(value) ? "건" : ""}
            </strong>
          </li>
        ))}
      </ul>
    </>
  );
}
export function BarChart(props: BarChartProps) {
  return (
    <figure className="roots-bars-chart">
      <figcaption>{props.label}</figcaption>
      {!props.data.length ? (
        <p>표시할 데이터가 없습니다.</p>
      ) : props.variant === "daily" ? (
        <Daily data={props.data} />
      ) : (
        <ul className="roots-bars-compare">
          {props.data.map(({ label, numerator, denominator }, index) => {
            const ratio =
              usable(numerator) && usable(denominator) && denominator > 0
                ? numerator / denominator
                : null;
            return (
              <li key={index}>
                <div>
                  <span>{label}</span>
                  <span>
                    {count(numerator)} / {count(denominator)} ·{" "}
                    <strong>
                      {ratio === null ? "—" : percent.format(ratio)}
                    </strong>
                  </span>
                </div>
                <svg
                  aria-hidden="true"
                  className="roots-bars-track"
                  viewBox="0 0 1000 8"
                  preserveAspectRatio="none"
                >
                  {ratio !== null && (
                    <rect
                      height="8"
                      width={Math.round(Math.min(1, ratio) * 1000)}
                    />
                  )}
                </svg>
              </li>
            );
          })}
        </ul>
      )}
    </figure>
  );
}

export type GoogleSignInButtonProps = {
  loading?: boolean;
  disabled?: boolean;
  onClick?: Action;
};
/** Authentication, recovery, and loading state are owned by the application. */
export const GoogleSignInButton = forwardRef<
  HTMLButtonElement,
  GoogleSignInButtonProps
>(function GoogleSignInButton(
  { loading = false, disabled = false, onClick },
  ref,
) {
  return (
    <button
      ref={ref}
      className="roots-google"
      type="button"
      aria-busy={loading}
      disabled={disabled || loading}
      onClick={onClick}
    >
      <span aria-hidden="true" className="roots-google-g" />
      <span>Google로 계속하기</span>
      {loading && <span className="roots-google-progress" aria-hidden="true" />}
    </button>
  );
});
