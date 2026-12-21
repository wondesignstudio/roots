import { MapMarker, GoogleSignInButton, BarChart } from "../kit";
import { dailyExample, comparisonExample } from "./code";

const labels = {
  Default: "기본",
  Hover: "마우스 올림",
  Focus: "키보드 포커스",
  Pressed: "누름",
  Loading: "연결 중",
  Disabled: "비활성화",
};
const markers = [
  ["Pin", "Default", "단일 핀", 0],
  ["Pin", "Selected", "핀 선택", 0],
  ["Pin", "Focus", "핀 포커스", 0],
  ["Cluster", "Default", "묶음", 12],
  ["Cluster", "Selected", "묶음 선택", 12],
  ["Cluster", "Focus", "묶음 포커스", 12],
  ["Cluster", "SingleDigit", "한 자리", 2],
  ["Cluster", "TripleDigit", "세 자리", 999],
] as const;

export function MetricStates({ name }: { name: string }) {
  if (!["MapMarker", "GoogleSignInButton", "BarChart"].includes(name))
    return null;
  const marker = name === "MapMarker",
    chart = name === "BarChart";
  return (
    <section>
      <h2>{chart ? "데이터 표시 예시" : "상태별 모양"}</h2>
      <div className="metric-specimens" data-family={name}>
        {marker ? (
          markers.map(([kind, state, label, n]) => (
            <div key={kind + state}>
              <div inert data-specimen={kind + "-" + state}>
                {n ? (
                  <MapMarker
                    kind="cluster"
                    count={n}
                    selected={state === "Selected"}
                  />
                ) : (
                  <MapMarker
                    kind="pin"
                    name="중앙 수영장"
                    selected={state === "Selected"}
                  />
                )}
              </div>
              <span>{label}</span>
            </div>
          ))
        ) : chart ? (
          <>
            {[7, 28].map((days) => (
              <div key={days} data-specimen={"Daily" + days}>
                <BarChart
                  variant="daily"
                  label={days + "일 방문 수"}
                  data={dailyExample(days, "방문")}
                />
              </div>
            ))}
            <div data-specimen="Comparison">
              <BarChart
                variant="comparison"
                label="항목별 비교"
                data={comparisonExample}
              />
            </div>
          </>
        ) : (
          Object.entries(labels).map(([state, label]) => (
            <div key={state}>
              <span>{label}</span>
              <div inert data-specimen={state}>
                <GoogleSignInButton
                  loading={state === "Loading"}
                  disabled={state === "Disabled"}
                />
              </div>
            </div>
          ))
        )}
      </div>
      <p>
        {marker
          ? "48px 터치 영역 안에 40px 핀을 배치합니다. 선택은 체크 표시, 포커스는 바깥쪽 이중선으로 구분합니다."
          : chart
            ? "0건은 실제 집계값입니다. 수집 전과 누락은 문구로 구분하고, 분모가 없거나 0이면 비율을 —로 표시합니다."
            : "버튼 높이는 40px, 양쪽 여백은 12px입니다. 20px 로고와 문구 사이에는 10px을 둡니다. 취소하거나 실패하면 기본 상태로 돌아갑니다."}
      </p>
      {name !== "GoogleSignInButton" && (
        <p>
          제품 색상은 상위 요소의 <code>--product-data-accent</code>로
          지정합니다.
        </p>
      )}
    </section>
  );
}
