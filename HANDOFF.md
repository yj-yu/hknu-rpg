# HANDOFF: 한경국립대 RPG

한경국립대학교(Hankyong National University) 안성캠퍼스 3D 캠퍼스 RPG. 2026-12-03 전국 국립대, 과학기술원 확장(지역중심 국립대)으로 만들었다. 지거국 9곳(kyungpook-rpg 등)과 같은 공용 엔진을 그대로 복사했다.

## 지금 상태
- 공개 주소: https://yj-yu.github.io/hknu-rpg/ (main push → `.github/workflows/pages.yml` 배포. Settings → Pages → Source가 GitHub Actions)
- 2026-12-03 지도: 실제 안성캠퍼스. `tools/site.json` 원점 127.2630E 37.0117N, 범위 127.2535~127.2725, 37.0040~37.0195, 캠퍼스 경계 OSM way 468783700. 건물 190채(캠퍼스 안 24), 길 434, 고도 17~60m. 건물 영어 이름과 OSM 오타(공동실헌 → 공동실험) 손질은 site.json `overrides`.
- 시작 위치: 정문(중앙로) 안쪽 길, 북쪽을 본다(`school.js` start [99,200], yaw π).
- 명소(content/roles.json): 정문, 대운동장, 도서관 앞 쉼터(중앙도서관 앞), 농업 실습장(농업과학교육원 옆), 동문. 역할: 새내기, 농생대 대학원생, 교직원, 저녁 산책객.
- 학교 퀘스트(school.js): 중앙도서관, 농학 건물 세 곳, 공대 라인, 후생관(식당으로 분류), 학생회관/체육관/지역복합문화관, 연구 센터, 캠퍼스 건물 22곳.
- 2026-12-03 KAIST RPG의 GTA식 놀이를 넣었다. 시립대 RPG(yj-yu/UOS-rpg 59a6cd9)가 KAIST(main cdaf06f)에서 옮긴 판을 그대로 복사: 사람 캐릭터 모델, 걷기/점프/주먹(F), 차 타기와 차 뺏기(E), 운전, 차종(경차, 세단, SUV, 셔틀, 로드스터 등), 경찰차와 수배 별, 보행자 싸움, 셔틀 운전 알바. 지거국 공용 엔진의 `gta.js`는 뺐다. 멀티플레이 서버는 없어서 `hknu-gta.js`가 빈 `K.net`을 둔다.

## 파일
| 파일 | 내용 |
| --- | --- |
| `index.html` | 껍데기. 스크립트 순서: three, config, school, i18n, world, hknu-gta, hknu-traffic, player, combat, fleet-*, campus-olev-model, vehicles, wanted, shuttle-job, rpg, ui, roles, main |
| `hknu-gta.js` | KAIST 모듈이 기대하는 고리를 이 지도로 채움: `K.walkHeightAt`, `K.roadAt`(20m 격자), 물 빈 값, 빈 `K.net`, `K.createShuttleRoute`(정류장: 정문, 제1농학관, 중앙도서관, 학생회관, 자연과학관, 중앙로) |
| `hknu-traffic.js` | `window.CampusTraffic`(차 고리)와 `window.CampusPeople`(보행자 모이는 건물). 고리는 `python3 tools/traffic_loops.py service,unclassified,residential,secondary,tertiary,living_street` 결과에서 골랐다. east/west는 정문에서 시작하는 1.16km 큰 고리(교내 길 + 비룡길 + 중앙로). 교내 길이 바깥 차도와 중앙로로만 이어져서 `vehicles.js` makeRoute가 secondary, tertiary, living_street도 받게 한 줄 고쳤다 |
| `player.js`, `combat.js`, `vehicles.js`, `wanted.js`, `shuttle-job.js`, `fleet-*.js`, `campus-olev-model.js`, `ui.js`, `ui.css` | 시립대 RPG 이식본을 복사. 바꾼 곳: 시작 위치와 저장 키(`SCHOOL.start/yaw/id`), 셔틀 이름 표기, 도움말 제목, makeRoute 길 종류, 색 변수(`--c1`, `--c2`는 school.js가 정함). KAIST 쪽이 고쳐지면 시립대처럼 다시 복사하고 이 차이만 다시 넣는다 |
| `world.js`, `rpg.js`, `roles.js`, `main.js`, `i18n.js` | 지거국 공용 엔진(roles.js는 퀘스트 칸 묶음만 시립대 이식처럼 바꿈) |
| `tests/boot.js`, `tests/gta.js`, `tests/roles.js` | 부팅(데스크톱, 휴대폰 영어판), 차종과 차 뺏기와 운전, 역할 길 |

## 남은 일
- 생활관(기숙사) 이름을 공개 자료로 확인해 건물 종류(dorm)를 붙이기. 지금은 나래관, 호연관, 창조관, 비봉관을 일반 건물로 둔다.
- 후생관 학생식당 메뉴, 한아름제 같은 행사 콘텐츠.
- 평택캠퍼스(옛 한국복지대)는 아직 없다.
