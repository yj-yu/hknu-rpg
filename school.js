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
   "한아름제 주역",
   "Hanareum Festival Star"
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
  }
 ],
 "testBuilding": "본관"
};
document.documentElement.style.setProperty("--c1", "#0a4595");
document.documentElement.style.setProperty("--c2", "#3aa935");
