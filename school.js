/* school.js: 이 저장소의 학교 설정. 엔진 파일은 지거국, 국립대 *-rpg 저장소가 같고 학교마다 다른 것은 이 파일, content/*.json, tools/site.json, campus.json 뿐이다.
   campus.json 은 한경국립대 안성캠퍼스(OSM, 2026-12-03). start 는 정문 안쪽 길, 북쪽(캠퍼스 안)을 본다. */
window.SCHOOL = {
 "id": "hknu",
 "short": [
  "한경국립대",
  "HKNU"
 ],
 "full": [
  "한경국립대학교",
  "Hankyong National University"
 ],
 "campus": [
  "안성캠퍼스",
  "Anseong campus"
 ],
 "start": [
  99,
  200
 ],
 "yaw": 3.1416,
 "titles": [
  [
   1,
   "새내기",
   "Freshman"
  ],
  [
   3,
   "석정동 산책러",
   "Seokjeong-dong Stroller"
  ],
  [
   5,
   "지도 장인",
   "Campus Cartographer"
  ],
  [
   8,
   "은행나무 그늘 단골",
   "Ginkgo Shade Regular"
  ],
  [
   12,
   "도서관 단골",
   "Library Regular"
  ],
  [
   16,
   "실습장 야행성",
   "Practice Field Night Owl"
  ],
  [
   20,
   "졸업 프로젝트 생존자",
   "Capstone Survivor"
  ],
  [
   25,
   "백호대동제 주역",
   "Baekho Festival Star"
  ],
  [
   30,
   "한경국립대 전설",
   "HKNU Legend"
  ]
 ],
 "quests": [
  {
   "id": "lib",
   "t": [
    "중앙도서관 찾아가기",
    "Visit the Central Library"
   ],
   "kind": "library",
   "goal": 1,
   "xp": 50
  },
  {
   "id": "agri",
   "t": [
    "농학 건물 세 곳(제1농학관, 제2농학관, 농업과학교육원 등)",
    "Three agriculture buildings (Agriculture Halls 1 and 2, Ag Science Education Center)"
   ],
   "rx": "농학관|농업과학|낙농|축산",
   "goal": 3,
   "xp": 120
  },
  {
   "id": "eng",
   "t": [
    "공대 라인 세 곳(3공학관, 기계공학관, 공동실험실습관)",
    "Engineering row: three buildings"
   ],
   "rx": "공학관|공동실험",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "food",
   "t": [
    "후생관에서 밥 먹기",
    "Grab a meal at the Student Welfare Hall"
   ],
   "kind": "food",
   "goal": 1,
   "xp": 40
  },
  {
   "id": "club",
   "t": [
    "학생회관, 체육관, 지역복합문화관 들르기",
    "Drop by the Student Center, Gym and Community Culture Center"
   ],
   "kind": "club",
   "goal": 3,
   "xp": 80
  },
  {
   "id": "lab",
   "t": [
    "연구 센터 세 곳 둘러보기",
    "Visit three research centers"
   ],
   "kind": "lab",
   "goal": 3,
   "xp": 100
  },
  {
   "id": "all",
   "t": [
    "안성캠퍼스 건물 22곳 발견",
    "Discover 22 Anseong campus buildings"
   ],
   "rx": ".",
   "goal": 22,
   "xp": 300
  },
  {
   "id": "dairy",
   "t": [
    "낙농, 축산 기술 센터 두 곳 둘러보기",
    "Tour the dairy and livestock tech centers"
   ],
   "rx": "낙농|축산",
   "goal": 2,
   "xp": 60
  },
  {
   "id": "named",
   "t": [
    "나래관, 비봉관, 호연관 찾아가기",
    "Find Narae, Bibong and Hoyeon halls"
   ],
   "rx": "나래관|비봉관|호연관",
   "goal": 3,
   "xp": 60
  }
 ],
 "testBuilding": "본관"
};
document.documentElement.style.setProperty("--c1", "#0a4595");
document.documentElement.style.setProperty("--c2", "#3aa935");
/* school-mascot: 학교 색과 상징물(mascot.js, loading.js가 읽는다). 출처는 mascot.source */
Object.assign(window.SCHOOL, {
 "colors": {
  "main": "#00704a",
  "accent": "#f2c14e"
 },
 "mascot": {
  "kind": "tiger",
  "body": "#f7f7f2",
  "belly": "#ffffff",
  "dark": "#3a3a44",
  "name": [
   "한경이",
   "Hankyongyi"
  ],
  "about": [
   "한경이는 은행잎 얼굴을 한 백호예요. 호기심 많고 행사마다 나타나는 스무 살 대학생이래요.",
   "Hankyongyi is a white tiger with a ginkgo-leaf face, a curious 20-year-old student who turns up at every event."
  ],
  "lines": [
   [
    "한경이 게임을 시작합니다!",
    "Hankyong starts the game!"
   ]
  ],
  "source": "https://hknu.ac.kr/eng/5300/subview.do",
  "emoji": "🐯"
 }
});

/* school-landmarks: 대표 랜드마크(campus-landmarks.js가 읽는다). 자리는 OSM 노드와 길, 모양은 공개 자료 설명을 보고 단순화한 것 */
window.SCHOOL.landmarks = [
 {"id": "gate", "kind": "gate", "style": "arch", "at": [99, 200], "name": ["한경국립대학교 정문", "HKNU Main Gate"], "plate": ["한경국립대학교", "HANKYONG NATIONAL UNIVERSITY"], "about": ["한경국립대학교 정문. 학교 이름판 아래로 오늘도 많은 사람이 드나들어요.", "HKNU Main Gate. Plenty of people pass under the school sign every day."]},
 {"id": "mascot", "kind": "animal", "at": [80, 15]}
];

/* 교내 셔틀(공용 school-routes.js): loop는 campus-traffic.js 의 고리 이름, stops는 [id, 한국어, English, 건물 이름, 건물이 없을 때 [x, z], 길에서 물러설 거리] */
window.SCHOOL.shuttle = Object.assign({ name: ["교내 순환 셔틀", "Campus loop shuttle"], loop: "east", stops: [
    ["gate", "정문", "Main Gate", null, [100, 225], 3.5],
    ["agri", "제1농학관", "Agriculture Hall 1", "제1농학관", null, 3.5],
    ["lib", "중앙도서관", "Central Library", "중앙도서관", null, 3.5],
    ["union", "학생회관", "Student Center", "학생회관", null, 3.5],
    ["sci", "자연과학관", "Natural Science Hall", "자연과학관", null, 3.5],
    ["road", "중앙로", "Jungang-ro", null, [-219, -6], 3.5]
  ] }, window.SCHOOL.shuttle || {});
// 지역 메뉴(학식 버프 메뉴에 더해짐): [한국어, English, 아이콘, 속도 배수, 초]
window.SCHOOL.menu = [["안성 장터국밥", "Anseong market rice soup", "🍲", 1.13, 190], ["안성맞춤 한우 덮밥", "Hanwoo beef rice bowl", "🍖", 1.15, 150]];
