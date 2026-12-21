import {
  readFileSync as read,
  writeFileSync as write,
  copyFileSync,
} from "node:fs";
copyFileSync("public/tokens.css", "lib/tokens.css");
write(
  "lib/style.css",
  read("public/tokens.css", "utf8") +
    "\n" +
    read("src/kit/style.css", "utf8") +
    "\n" +
    read("src/kit/patterns.css", "utf8") +
    "\n" +
    read("src/kit/extras.css", "utf8") +
    "\n" +
    read("src/kit/metrics.css", "utf8"),
);

// Serve the same SSR markup that consumers receive, with no runtime React requirement.
import { createElement as h } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import { BarChart, MapMarker, GoogleSignInButton } from "../lib/index.js";
import { zipSync, strToU8 } from "fflate";
import { googleLogo } from "./tokens.mjs";
import ts from "typescript";
const source = ts.transpileModule(read("src/docs/code.ts", "utf8"), {
  compilerOptions: {
    module: ts.ModuleKind.ESNext,
    target: ts.ScriptTarget.ES2022,
  },
}).outputText;
const { dailyExample, comparisonExample } = await import(
  "data:text/javascript;base64," + Buffer.from(source).toString("base64")
);
const { version } = JSON.parse(read("package.json"));
const marker = (kind, props) => render(h(MapMarker, { kind, ...props }));
const pin = marker("pin", { name: "중앙 수영장" });
const cluster = marker("cluster", { count: 12 });
const list = marker("cluster", { count: 128, atMaxZoom: true, selected: true });
const daily = (days, metric) =>
  render(
    h(BarChart, {
      variant: "daily",
      label: days + "일 " + metric + " 수",
      data: dailyExample(days, metric),
    }),
  );
const comparison = render(
  h(BarChart, {
    variant: "comparison",
    label: "항목별 비교",
    data: comparisonExample,
  }),
);
const login = render(h(GoogleSignInButton));
const styles =
  read("public/tokens.css", "utf8") +
  "\n" +
  read("src/kit/metrics.css", "utf8");
const demoStyles = `
*{box-sizing:border-box}body{margin:0;background:var(--roots-subtle);color:var(--roots-ink);font:16px/24px system-ui,sans-serif;word-break:keep-all;overflow-wrap:anywhere}
main{max-width:1080px;margin:auto;padding:32px 16px}header,nav,.row{display:flex;align-items:center;gap:12px;flex-wrap:wrap}header{justify-content:space-between;padding-bottom:20px;border-bottom:1px solid var(--roots-line)}
a{color:inherit;text-underline-offset:4px}header a{font-size:14px}h1{font-size:32px;line-height:40px;margin:32px 0 8px}h2{font-size:20px;line-height:28px;margin:0}p{margin:8px 0 16px;color:var(--roots-muted);font-size:14px}
.layout{display:grid;align-items:start;gap:16px;margin-top:24px}
section{min-width:0;padding:20px;background:var(--roots-surface);border-radius:16px}
@media(min-width:840px){.layout{grid-template-columns:2fr 3fr}#BarChart{grid-column:2;grid-row:1/span 3}}
@media(max-width:360px){section{padding:16px}}
.row{gap:8px}select,.small{height:40px;font:inherit;font-size:14px;color:inherit;background:var(--roots-subtle);border:1px solid var(--roots-line);padding:0 12px;border-radius:8px;cursor:pointer}
.small[aria-pressed=true]{color:var(--roots-on-action);background:var(--roots-action)}
.map{display:flex;align-items:center;justify-content:space-around;padding:28px 8px;min-height:160px;border-radius:12px;margin:16px 0;isolation:isolate;position:relative;overflow:hidden;background:repeating-linear-gradient(32deg,transparent 0 48px,#fff 48px 56px),repeating-linear-gradient(120deg,#e5ebef 0 36px,#fff 36px 44px)}
.map:before{content:"";position:absolute;inset:0;z-index:-1;background:linear-gradient(155deg,transparent 40%,#beddf6 40% 54%,transparent 54%)}
.map[data-zoom=true]{background-size:160% 160%;background-position:center;justify-content:space-between;padding-inline:16px}
[role=status]{font-size:14px;color:var(--roots-muted);min-height:24px;margin-top:8px}
#BarChart figure{padding-inline:0}dialog{width:min(360px,calc(100% - 32px));color:inherit;background:var(--roots-surface);border:none;border-radius:16px;padding:24px}dialog::backdrop{background:var(--roots-scrim)}dialog ol{max-height:40vh;overflow:auto;padding-inline-start:28px}dialog .small{width:100%}
#GoogleSignInButton select{margin-bottom:16px}.blue{--product-data-accent:var(--primary1,#006aff)}
`;
const content = `<main class="blue">
<header><strong>Roots · v${version}</strong><nav><a href="https://wondesignstudio.github.io/roots/#/guide">AI 가이드</a><a href="https://wondesignstudio.github.io/roots/roots-static.zip" download>HTML·CSS 받기 ↓</a></nav></header>
<h1>정적 웹 예제</h1><p>지도와 로그인은 예시 데이터로 동작합니다. 계정 연결이나 데이터 전송은 없습니다.</p>
<button type="button" class="small" id="accent" aria-pressed="true">파란색 적용</button>
<div class="layout">
<section id="MapMarker"><h2>지도 핀과 묶음</h2>
<p>핀을 누르면 시설을 확인합니다. 12곳은 확대하고 128곳은 목록을 엽니다.</p>
<div class="map">${pin}${cluster}${list}</div>
<button class="small" id="reset">확대 초기화</button><div id="zoom" role="status"></div>
<dialog aria-labelledby="place"><h2 id="place"></h2><div id="detail"></div><form method="dialog"><button class="small" autofocus>닫기</button></form></dialog>
</section>
<section id="BarChart"><h2>일별 추이와 항목 비교</h2><p>오늘과 실제 0건, 누락, 수집 전을 함께 비교하세요.</p>
<div class="row"><select id="days" aria-label="표시 기간"><option value="7">7일</option><option value="28">28일</option></select><select id="metric" aria-label="표시 지표"><option>방문</option><option>조회</option></select></div>
<div id="days-view">${daily(7, "방문")}</div>
${[7, 28].flatMap((n) => ["방문", "조회"].map((m) => `<template id="chart-${n}-${m}">${daily(n, m)}</template>`)).join("")}
${comparison}</section>
<section id="GoogleSignInButton"><h2>Google 로그인</h2>
<p>결과를 선택하고 버튼을 누르면 연결 과정을 재현합니다.</p>
<select id="outcome" aria-label="연결 결과"><option>취소</option><option>실패</option><option>성공</option></select>
${login}<div role="status" id="result"></div></section>
</div></main>`;
const behavior = `
const get=id=>document.getElementById(id);
const toggle=get("accent");
toggle.onclick=()=>toggle.setAttribute("aria-pressed",String(document.querySelector("main").classList.toggle("blue")));
const map=document.querySelector(".map"), dialog=document.querySelector("dialog");
let source=null;
map.addEventListener("click",e=>{
 const target=e.target.closest(".roots-marker");
 if(!target)return;
 if(target.dataset.action==="zoom"){
   map.dataset.zoom="true";
   target.dataset.action="list";
   get("zoom").textContent="최대 확대입니다. 다시 누르면 목록이 열립니다.";
   return;
 }
 source=target;
 for(const btn of map.querySelectorAll("button"))btn.setAttribute("aria-pressed",String(btn===source));
 get("place").textContent=target.getAttribute("aria-label");
 const detail=get("detail");
 detail.replaceChildren();
 if(target.dataset.action==="preview"){
   const p=document.createElement("p");p.textContent="자유수영 · 25m 레인";detail.append(p);
 }else{
   const ol=document.createElement("ol");ol.tabIndex=0;
   for(let i=1;i<=Number(target.firstElementChild.textContent);i++){
     const li=document.createElement("li"); li.textContent="중앙 수영장 "+i+"관"; ol.append(li);
   }
   detail.append(ol);
 }
 dialog.showModal();
});
dialog.onclose=()=>source?.focus();
get("reset").onclick=()=>{
 map.dataset.zoom="false";map.children[1].dataset.action="zoom";get("zoom").textContent="기본 배율입니다.";
};
get("days").onchange=get("metric").onchange=()=>{
 const template=get("chart-"+get("days").value+"-"+get("metric").value);
 get("days-view").replaceChildren(template.content.cloneNode(true));
};
const button=document.querySelector(".roots-google");
button.onclick=async()=>{
 if(button.disabled)return;
 const outcome=get("outcome").value;
 button.disabled=true;button.setAttribute("aria-busy","true");
 const bar=document.createElement("span");bar.className="roots-google-progress";bar.setAttribute("aria-hidden","true");button.append(bar);
 get("result").textContent="연결 중";
 try{
   await new Promise(resolve=>setTimeout(resolve,900));
   get("result").textContent=outcome==="실패"?"연결 실패 · 다시 시도하세요.":outcome==="취소"?"연결 취소":"연결 완료";
 }finally{
   bar.remove();button.disabled=false;button.setAttribute("aria-busy","false");
 }
};`;
const leaflet = `// Import with type="module". Provide the Leaflet namespace and your map.
export function addMarker(L,map,latlng,{name,count,selected=false,onPreview,onList}) {
  if(count==null ? !name?.trim() : !Number.isSafeInteger(count)||count<1)throw new TypeError("시설명 또는 양의 정수 개수가 필요합니다.");
  const template=document.createElement("template");
  template.innerHTML=count==null?${JSON.stringify(pin)}:${JSON.stringify(cluster)};
  const button=template.content.firstElementChild;
  if(count==null)button.setAttribute("aria-label",name);
  else {
    button.firstElementChild.textContent=String(count);
    button.setAttribute("aria-label",count+"곳 보기");
  }
  button.setAttribute("aria-pressed",String(selected));
  const marker=L.marker(latlng,{keyboard:false,icon:L.divIcon({className:"pool-position",html:button,iconSize:[48,48],iconAnchor:[24,24]})}).addTo(map);
  L.DomEvent.disableClickPropagation(button);
  button.addEventListener("keydown",e=>e.stopPropagation());
  const update=()=>{button.dataset.action=count==null?"preview":map.getZoom()<map.getMaxZoom()?"zoom":"list"};
  update();
  marker.on("add",()=>{update();map.on("zoomend",update)});
  map.on("zoomend",update);
  marker.on("remove",()=>map.off("zoomend",update));
  button.addEventListener("click",()=>{
    const restore=()=>button.focus({preventScroll:true});
    if(count==null)onPreview(restore);
    else if(map.getZoom()<map.getMaxZoom())map.setView(latlng,map.getZoom()+1);
    else onList(restore);
  });
  return {marker,button};
}`;
const page = (standalone) =>
  `<!doctype html><html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Roots · 정적 웹 예제</title>${standalone ? "<style>" + styles + "</style>" : '<link rel="stylesheet" href="roots.css">'}<style>${demoStyles}</style><body>${content}${standalone ? "<script>" + behavior + "</script>" : '<script src="demo.js"></script>'}</body></html>`;
write("public/recipes.html", page(true));
const files = {
  "index.html": page(false),
  "roots.css": styles,
  "demo.js": behavior,
  "leaflet.js": leaflet,
  "marker.html": pin + cluster + list,
  "chart.html": daily(7, "방문") + comparison,
  "google.html": login,
  "data.json": JSON.stringify(
    { daily: dailyExample(28, "방문"), comparison: comparisonExample },
    null,
    2,
  ),
  "README.md": read("README.md", "utf8"),
};
const binary = Object.fromEntries(
  Object.entries(files).map(([k, v]) => [k, strToU8(v)]),
);
binary["google-g.png"] = Buffer.from(googleLogo, "base64");
for (const file of ["GoogleSans-LICENSE.txt", "Lucide-LICENSE.txt"])
  binary[file] = read("public/" + file);
binary.LICENSE = read("LICENSE");
write(
  "public/roots-static.zip",
  zipSync(binary, { level: 9, mtime: new Date(2026, 0, 1) }),
);
