/* Tiles Survive Korean field guide. Portraits are externally linked; game artwork © FunPlus. */
(() => {
"use strict";
const heroes=[
  {
    "id": "lava",
    "name": "라바",
    "faction": "산맥",
    "grade": "X-SSR",
    "range": "근거리",
    "phase": 5,
    "summary": "연속 공격으로 화상을 누적하고, 폭주 시 공격 속도가 오른다. 체력 상태에 따라 화력과 공격을 통한 회복을 전환한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/lava-840c3dd7.webp",
    "detail": "https://tilessurvive.net/ko/heroes/lava/",
    "notice": "https://tilesurvivegame.com/en/blog/1181",
    "date": "2.6.200 · 2026.09.28 버전 공개"
  },
  {
    "id": "rosie",
    "name": "로지",
    "faction": "산맥",
    "grade": "SSR",
    "range": "근거리",
    "phase": 0,
    "summary": "음파로 주변 적을 공격하고, 공격할 때 스스로 회복해 전열을 오래 유지한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/rosie-b685af26.webp",
    "detail": "https://tilessurvive.net/ko/heroes/rosie/"
  },
  {
    "id": "nikola",
    "name": "니콜라",
    "faction": "산맥",
    "grade": "SSR",
    "range": "근거리",
    "phase": 3,
    "summary": "전기로 적을 관통 공격하고 보호막으로 전열을 버틴다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/nikola-5eb7aa03.webp",
    "detail": "https://tilessurvive.net/ko/heroes/nikola/"
  },
  {
    "id": "ray",
    "name": "레이",
    "faction": "산맥",
    "grade": "SSR",
    "range": "원거리",
    "phase": 0,
    "summary": "후열에서 포격과 연속 폭발로 적을 압박한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/ray-988dd6dc.webp",
    "detail": "https://tilessurvive.net/ko/heroes/ray/"
  },
  {
    "id": "chef-ken",
    "name": "셰프 켄",
    "faction": "산맥",
    "grade": "SR",
    "range": "근거리",
    "phase": 0,
    "summary": "적의 공격을 자신에게 끌어들이고 스스로 회복한다. 온실 생산에도 도움이 된다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/chef-ken-d1849209.webp",
    "detail": "https://tilessurvive.net/ko/heroes/chef-ken/",
    "promoted": true
  },
  {
    "id": "freya",
    "name": "프레이야",
    "faction": "산맥",
    "grade": "SR",
    "range": "중거리",
    "phase": 0,
    "summary": "쌍검 연타와 범위 베기를 사용하고 보호막을 얻는다. 정유 공방 생산도 돕는다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/freya-9a17c040.webp",
    "detail": "https://tilessurvive.net/ko/heroes/freya/",
    "promoted": true
  },
  {
    "id": "rusty",
    "name": "러스티",
    "faction": "산맥",
    "grade": "R",
    "range": "근거리",
    "phase": 0,
    "summary": "초반 전열에서 높은 체력으로 아군 대신 공격을 받아낸다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/rusty-05eb539d.webp",
    "detail": "https://tilessurvive.net/ko/heroes/rusty/"
  },
  {
    "id": "tara",
    "name": "타라",
    "faction": "산맥",
    "grade": "SSR",
    "range": "중거리",
    "phase": 3,
    "summary": "범위 공격을 하면서 아군 전체의 방어력을 높인다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/tara-a52c2874.webp",
    "detail": "https://tilessurvive.net/ko/heroes/tara/"
  },
  {
    "id": "tarzan",
    "name": "타잔",
    "faction": "산맥",
    "grade": "SSR",
    "range": "근거리",
    "phase": 2,
    "summary": "전방으로 돌진해 주변을 공격한다. 반격과 자신의 공격·방어 강화로 전열을 버틴다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/tarzan-3b68cb24.webp",
    "detail": "https://tilessurvive.net/ko/heroes/tarzan/"
  },
  {
    "id": "vulcan",
    "name": "불칸",
    "faction": "산맥",
    "grade": "X-SSR",
    "range": "원거리",
    "phase": 9,
    "summary": "화살이 폭발해 범위 피해를 준다. 공격력·공격 속도 강화로 지속 화력을 높인다.",
    "portrait": "https://tilessurvive.net/img/game-26600/heroes/sp_avatar_survivor_full_vulcan.png",
    "detail": "https://tilessurvive.net/ko/heroes/vulcan/",
    "notice": "https://tilesurvivegame.com/ko/blog/1288",
    "date": "2026.11.27 · 공식 공개, 해금일 미확인"
  },
  {
    "id": "beka",
    "name": "베카",
    "faction": "황야",
    "grade": "SSR",
    "range": "원거리",
    "phase": 2,
    "summary": "저격과 관통 사격을 사용한다. 적 전체 방어력 감소로 아군 화력도 돕는다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/beka-2e1ec740.webp",
    "detail": "https://tilessurvive.net/ko/heroes/beka/"
  },
  {
    "id": "laila",
    "name": "라일라",
    "faction": "황야",
    "grade": "SSR",
    "range": "중거리",
    "phase": 1,
    "summary": "범위 치유로 아군의 체력을 유지하고 최대 체력 증가 효과를 활용한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/laila-f175bada.webp",
    "detail": "https://tilessurvive.net/ko/heroes/laila/"
  },
  {
    "id": "candy",
    "name": "채의진",
    "faction": "황야",
    "grade": "SSR",
    "range": "중거리",
    "phase": 3,
    "summary": "아군을 광역 회복하고 적 전체의 공격력을 낮춘다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/candy-e4e89453.webp",
    "detail": "https://tilessurvive.net/ko/heroes/candy/",
    "alias": "윤채희"
  },
  {
    "id": "travis",
    "name": "트래비스",
    "faction": "황야",
    "grade": "SR",
    "range": "중거리",
    "phase": 0,
    "summary": "단일 표적을 강하게 공격해 방어를 약화한다. 제련 공방 생산도 돕는다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/travis-5b1492d9.webp",
    "detail": "https://tilessurvive.net/ko/heroes/travis/",
    "promoted": true
  },
  {
    "id": "eva",
    "name": "에바",
    "faction": "황야",
    "grade": "SR",
    "range": "근거리",
    "phase": 0,
    "summary": "빠른 연사로 피해를 누적하며 자원 채집 속도를 높인다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/eva-01fe16cb.webp",
    "detail": "https://tilessurvive.net/ko/heroes/eva/",
    "promoted": true
  },
  {
    "id": "ghost",
    "name": "고스트",
    "faction": "황야",
    "grade": "R",
    "range": "중거리",
    "phase": 0,
    "summary": "특수 페인트로 적을 교란하고 지속 피해를 준다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/ghost-e7b286a8.webp",
    "detail": "https://tilessurvive.net/ko/heroes/ghost/"
  },
  {
    "id": "jacob",
    "name": "제이콥",
    "faction": "황야",
    "grade": "SSR",
    "range": "근거리",
    "phase": 3,
    "summary": "화염과 범위 폭탄으로 피해를 주며 적의 공격력과 방어력을 낮춘다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/jacob-8f060c94.webp",
    "detail": "https://tilessurvive.net/ko/heroes/jacob/"
  },
  {
    "id": "kiron",
    "name": "키론",
    "faction": "황야",
    "grade": "SSR",
    "range": "중거리",
    "phase": 3,
    "summary": "관통 공격으로 적 여러 명을 압박한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/kiron-2d732508.webp",
    "detail": "https://tilessurvive.net/ko/heroes/kiron/"
  },
  {
    "id": "furiosa",
    "name": "퓨리오사",
    "faction": "황야",
    "grade": "X-SSR",
    "range": "중거리",
    "phase": 6,
    "summary": "바이크로 돌진하고 돌아오며 범위 기절을 건다. 전열 아군의 공격력도 높인다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/furiosa-dd14a962.webp",
    "detail": "https://tilessurvive.net/ko/heroes/furiosa/",
    "notice": "https://tilesurvivegame.com/ko/blog/1203",
    "date": "2026.10.16 · 공식 공개"
  },
  {
    "id": "gale",
    "name": "게일",
    "faction": "황야",
    "grade": "X-SSR",
    "range": "중거리",
    "phase": 9,
    "summary": "모래폭풍으로 주변 적을 공격하고, 폭풍이 지속되는 동안 아군이 받는 피해를 줄인다.",
    "portrait": "https://tilessurvive.net/img/game-26600/heroes/sp_avatar_survivor_full_gale.png",
    "detail": "https://tilessurvive.net/ko/heroes/gale/",
    "notice": "https://tilesmania.com/ko/guides/events/gale",
    "date": "2.6.600에서 확인 · 최초 해금일 미확인"
  },
  {
    "id": "lucky",
    "name": "럭키",
    "faction": "하늘",
    "grade": "SR",
    "range": "원거리",
    "phase": 0,
    "summary": "초반 탐색에 활용하기 좋다. 시즌 1 진급 시 별도 SSR 능력이 열린다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/lucky-d4a1a655.webp",
    "detail": "https://tilessurvive.net/ko/heroes/lucky/",
    "promoted": true
  },
  {
    "id": "tony",
    "name": "탄 토니",
    "faction": "하늘",
    "grade": "SSR",
    "range": "근거리",
    "phase": 3,
    "summary": "범위 공격을 하면서 아군 방어와 회피를 보조한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/tony-71a292dd.webp",
    "detail": "https://tilessurvive.net/ko/heroes/tony/"
  },
  {
    "id": "maddy",
    "name": "매디",
    "faction": "하늘",
    "grade": "SSR",
    "range": "원거리",
    "phase": 0,
    "summary": "후열에서 불화살로 범위 피해를 주며 아군 회복도 돕는다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/maddy-362efce4.webp",
    "detail": "https://tilessurvive.net/ko/heroes/maddy/"
  },
  {
    "id": "sarge",
    "name": "세이지",
    "faction": "하늘",
    "grade": "SR",
    "range": "원거리",
    "phase": 0,
    "summary": "초반 원거리 범위 공격과 목재 공방 생산 보조에 활용한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/sarge-587a5e7a.webp",
    "detail": "https://tilessurvive.net/ko/heroes/sarge/",
    "promoted": true,
    "alias": "상사"
  },
  {
    "id": "mike",
    "name": "마이크",
    "faction": "하늘",
    "grade": "SSR",
    "range": "근거리",
    "phase": 1,
    "summary": "방폭 보호막과 방어 구역으로 전열이 무너지지 않게 돕는다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/mike-7ea7ee25.webp",
    "detail": "https://tilessurvive.net/ko/heroes/mike/"
  },
  {
    "id": "light",
    "name": "라이트",
    "faction": "하늘",
    "grade": "SSR",
    "range": "중거리",
    "phase": 3,
    "summary": "공중에서 연속 미사일을 발사하고 아군 방어를 보조한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/light-87899d73.webp",
    "detail": "https://tilessurvive.net/ko/heroes/light/"
  },
  {
    "id": "kiki",
    "name": "키키",
    "faction": "하늘",
    "grade": "SSR",
    "range": "원거리",
    "phase": 3,
    "summary": "원거리에서 적을 집중 공격하는 화력 담당이다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/kiki-530de369.webp",
    "detail": "https://tilessurvive.net/ko/heroes/kiki/"
  },
  {
    "id": "alita",
    "name": "알리타",
    "faction": "하늘",
    "grade": "X-SSR",
    "range": "중거리",
    "phase": 7,
    "summary": "로봇에 탑승해 레이저와 당근 폭탄으로 공격한다. 전투 스킬 중 디버프를 지우고 제어 효과를 버틴다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/alita-828b4596.webp",
    "detail": "https://tilessurvive.net/ko/heroes/alita/",
    "notice": "https://tilesurvivegame.com/ko/blog/1218",
    "date": "2026.10.30 · 공식 공개"
  },
  {
    "id": "shark",
    "name": "샤크",
    "faction": "바다",
    "grade": "SSR",
    "range": "근거리",
    "phase": 3,
    "summary": "범위 공격과 피해 감소를 활용해 앞줄을 지키고 아군을 보조한다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/shark-d89dd016.webp",
    "detail": "https://tilessurvive.net/ko/heroes/shark/"
  },
  {
    "id": "lagnar",
    "name": "라그나",
    "faction": "바다",
    "grade": "SSR",
    "range": "근거리",
    "phase": 3,
    "summary": "물의 칼날과 전함 지원으로 범위 피해를 주고 적의 공격력을 낮춘다.",
    "portrait": "https://tilessurvive.net/img/game-40/heroes/lagnar.webp",
    "detail": "https://tilessurvive.net/ko/heroes/lagnar/"
  },
  {
    "id": "knotty",
    "name": "너티",
    "faction": "바다",
    "grade": "SSR",
    "range": "원거리",
    "phase": 3,
    "summary": "바다 편성에서 후열 원거리 화력을 맡는다.",
    "portrait": "https://tilessurvive.net/img/v61-normalized/hero/knotty-bac09366.webp",
    "detail": "https://tilessurvive.net/ko/heroes/knotty/"
  },
  {
    "id": "undine",
    "name": "운디네",
    "faction": "바다",
    "grade": "SSR",
    "range": "중거리",
    "phase": 3,
    "summary": "물거품으로 여러 적을 공격한다. 전용 장비는 아군 앞줄의 방어와 뒷줄의 공격을 보조한다.",
    "portrait": "https://tilessurvive.net/img/game-40/heroes/undine.webp",
    "detail": "https://tilessurvive.net/ko/heroes/undine/"
  },
  {
    "id": "dave",
    "name": "데이브",
    "faction": "바다",
    "grade": "SSR",
    "range": "중거리",
    "phase": 3,
    "summary": "바다 편성에서 중거리 공격을 맡는다.",
    "portrait": "https://tilessurvive.net/img/game-40/heroes/dave.webp",
    "detail": "https://tilessurvive.net/ko/heroes/dave/"
  },
  {
    "id": "mitch",
    "name": "미치",
    "faction": "바다",
    "grade": "X-SSR",
    "range": "근거리",
    "phase": 8,
    "summary": "파도로 전방의 적을 공격해 적의 스킬 피해를 낮추고, 보호막으로 아군을 지원한다.",
    "portrait": "https://tilessurvive.net/img/game-26600/heroes/sp_avatar_survivor_full_mitch.png",
    "detail": "https://tilessurvive.net/ko/heroes/mitch/",
    "notice": "https://tilesurvivegame.com/ko/blog/1258",
    "date": "2026.11.16부터 · 순차 출시"
  }
];
const phases=[
  [
    0,
    "서버 초기 · 시즌 0 시작",
    "공개 공략에서 초기 등장으로 분류한 영웅. 같은 시기 안에서는 가나다순입니다."
  ],
  [
    1,
    "서버 초반 · 첫 몇 주",
    "팬 공략에서 라일라와 마이크의 등장 구간으로 분류합니다."
  ],
  [
    2,
    "라일라 등장 이후",
    "팬 공략에서 약 2주 뒤로 분류합니다. 1077 서버의 실제 간격은 확인되지 않았습니다."
  ],
  [
    3,
    "기존 일반 영웅 · 세부 순서 미확인",
    "초기 X-SSR 전후 자료에 등장하는 일반 영웅입니다. 각 영웅의 첫 공개일이나 세부 순서는 확정하지 않았습니다."
  ],
  [
    5,
    "첫 X-SSR · 라바",
    "공식 공지는 버전 2.6.200과 함께 서버 진행도에 따른 해금을 안내했습니다."
  ],
  [
    6,
    "두 번째 X-SSR · 퓨리오사",
    "10월 16일 개발자 일지에서 라바 다음으로 소개했습니다."
  ],
  [
    7,
    "세 번째 X-SSR · 알리타",
    "10월 30일 개발자 일지에서 소개했습니다. 서버마다 해금 시점이 다릅니다."
  ],
  [
    8,
    "바다 X-SSR · 미치",
    "11월 16일부터 서버 진행도에 따라 순차 공개한다고 안내했습니다."
  ],
  [
    9,
    "최근 추가 · 최초 해금일 미확인",
    "불칸의 공식 소개와 게일의 2.6.600 자료는 확인됩니다. 두 영웅의 실제 출시 선후는 확정하지 않았습니다."
  ]
];

const escape = s => String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const link = (href,label) => '<a href="'+escape(href)+'" target="_blank" rel="noopener noreferrer">'+escape(label)+'</a>';
const options = (labels) => '<option value="">전체</option>'+labels.map(x=>'<option>'+escape(x)+'</option>').join("");
const filter = {q:"",faction:"",grade:""};
const normalize = s => String(s).normalize("NFKC").toLocaleLowerCase("ko").replace(/\s+/g,"");
function heroCard(h) {
 const img=h.portrait?'<img src="'+escape(h.portrait)+'" alt="" decoding="async" loading="lazy" referrerpolicy="no-referrer">':"";
 return '<details class="hero-record" data-hero="'+escape(h.id)+'"><summary><span class="hero-avatar" aria-hidden="true"><b>'+escape(h.name[0])+'</b>'+img+'</span><span><b>'+escape(h.name)+'</b><small>'+escape(h.faction+' · '+h.grade+' · '+h.range)+'</small></span></summary><div class="hero-record-body">'
 + (h.date?'<p class="hero-date">'+escape(h.date)+'</p>':"")
 + '<p>'+escape(h.summary)+'</p>'
 + (h.promoted?'<p><small>SSR 진급 가능 · 같은 영웅의 진급형</small></p>':"")
 + (h.alias?'<p><small>공식 홈페이지 소개 표기: '+escape(h.alias)+'</small></p>':"")
 + link(h.detail,'스킬·성장 상세') + (h.notice?link(h.notice,h.id==="gale"?'게일 공략':'공식 소개'):"")
 + '</div></details>';
}
function selection() {
 const q=normalize(filter.q);
 return heroes.filter(h=>(!filter.faction||h.faction===filter.faction)&&(!filter.grade||h.grade===filter.grade||(filter.grade==='SSR'&&h.promoted))&&(!q||normalize([h.name,h.alias||"",h.faction,h.grade,h.range,h.summary].join(" ")).includes(q)));
}
function showResults(target) {
 const rows=selection();
 target.querySelector("#heroCount").textContent=rows.length+" / "+heroes.length+"명";
 const list=target.querySelector("#heroResults");
 list.innerHTML=phases.map(([order,title,note])=>{
  const group=rows.filter(h=>h.phase===order).sort((a,b)=>a.name.localeCompare(b.name,"ko"));
  if(!group.length)return "";
  return '<section class="hero-phase"><div class="hero-phase-header"><h3>'+escape(title)+'</h3><small>'+group.length+'명</small></div><p class="hero-phase-note">'+escape(note)+'</p><div class="hero-cards">'+group.map(heroCard).join("")+'</div></section>';
 }).join("")||'<section class="hero-empty">검색 조건에 맞는 영웅이 없어요.</section>';
 for(const im of list.querySelectorAll("img")) {
  im.addEventListener("error",()=>im.remove(),{once:true});
  if(im.complete&&!im.naturalWidth)im.remove();
 }
}
function render(target) {
 target.innerHTML='<div class="heroes"><section class="hero-top"><h2>영웅 도감</h2><p>공개 자료에서 확인한 등장 순서예요. 같은 구간은 가나다순입니다. 1077 서버의 실제 해금 시점은 게임의 영웅 모집 화면을 확인하세요.</p><div class="hero-filters"><label><span>영웅 검색</span><input id="heroQuery" type="search" placeholder="이름이나 스킬 효과" autocomplete="off"></label><label><span>진영</span><select id="heroFaction">'+options(["산맥","황야","하늘","바다"])+'</select></label><label><span>등급</span><select id="heroGrade">'+options(["X-SSR","SSR","SR","R"])+'</select></label></div><p class="hero-note" id="heroCount" aria-live="polite"></p></section>'
 +'<section class="hero-guide"><details><summary>편성·육성 핵심</summary><ul><li>전열이 먼저 무너지면 자가 회복이 있는 로지나 보호막을 쓰는 니콜라를, 팀 회복이 필요하면 라일라를 우선 검토하세요. 화력이 부족하면 적 방어를 낮추는 베카를 고려할 수 있어요.</li><li>영웅 전투 진영 상성: 황야 → 산맥 → 하늘 → 황야. 유리한 진영을 공격하면 대미지가 20% 늘어요. 바다에는 이 순환 상성이 적용되지 않아요.</li><li>바다를 넣지 않은 5인 편성의 체력 보너스는 3+2 구성 12%, 4+1 구성 18%, 같은 진영 5명 25%예요.</li><li>일반 SSR 기준: 0→5성 강화에 조각 490개, 0→10성에 1,990개가 들어요. 모집 비용은 별도이며 X-SSR·SR 진급형에는 같은 표를 쓰지 않아요.</li></ul></details></section>'
 +'<div id="heroResults"></div><section class="hero-note"><b>자료 출처</b><p>스킬 설명은 한국어로 요약했습니다. 진급형 6종은 같은 영웅 카드에 표시했어요.</p>'
 +link('https://tilesmania.com/ko/heroes','Tilesmania 영웅 도감')+link('https://donatmania.com/blog/tiles-survive-luchshie-geroi','DonatMania 육성 공략')+link('https://tilessurvive.net/ko/heroes/','TilesSurvive.net 도감')+link('https://tilessurviveguide.com/heroes','등장 단계 참고')+link('https://tilesurvivegame.com/ko/list','공식 공지')
 +'<small class="hero-credits">게임 이미지 © FunPlus · 초상 이미지 제공: TilesSurvive.net</small></section></div>';
 for(const [id,key,event] of [["heroQuery","q","input"],["heroFaction","faction","change"],["heroGrade","grade","change"]]) {
  const input=target.querySelector("#"+id);
  input.value=filter[key];
  input.addEventListener(event,()=>{filter[key]=input.value;showResults(target);});
 }
 showResults(target);
}
window.TilesHeroes={render};
})();
