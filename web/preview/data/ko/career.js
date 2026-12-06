// 경력 기술서 페이지의 내용. 이력서(main.js)에서 분리했다. (2026-12-06)
// 형식 규칙은 public/data/ko/main.js의 주석과 같다.
export const careerPage = {
  sidebar: { name: "홍웅기" },
  toc: [
    { label: "경력 기술", target: "s09-career-demo" },
  ],
  header: {
    name: "홍웅기 | 경력 기술서",
    contact: ["ltwayne0@gmail.com", "010-5163-3024", "https://github.com/wonderwall1995", "www.linkedin.com/in/hwk5070252b6"],
    resumeLink: { label: "이력서 Web 링크", url: "https://resume-hwk.ltwayne0.workers.dev/main" },
  },
  sections: [
    {
      id: "s09-career-demo",
      type: "career",
      heading: "경력 기술",
      cards: [
        {
          no: 1,
          company: "벳칭 (Vetching)",
          description: "**B2B 동물병원 EMR - CRM - ERP Web/App 차트**\n**(PlusVet & PlusVetM)**",
          roles: [
            {
              role: "제품 프로젝트",
              period: "2026.06 - 2026.07\nQA Lead",
              groups: [
                {
                  label: "AI 레코드 - 진료 발화 STT 기록 & 차트 내 LLM 요약 기입 프로젝트",
                  items: [
                    {
                      text: "진료실 내 발화 음성 녹음 품질 검증",
                      sub: ["▸ 3인 이상 발화 상황 중 STT 식별상 녹음 품질, 인물 구분 여부 확인", "▸ 발화자 거리, 마이크 볼륨별 거리감 테스트, 마이크 증폭 여부 및 볼륨 수치상 사용감 품질 보증"],
                    },
                    {
                      text: "LLM 요약 내 필터링 프롬프트 검증",
                      sub: ["▸ 맥락 외 발언 및 진료 외 내용의 차트 수록 중 필터링 프롬프트 정상 작동 여부 확인"],
                    },
                    {
                      text: "기능 대상 기획 명세 기반 새너티 테스트 진행",
                      sub: ["▸ 녹음 및 요약 기능 전반 작동 여부 테스트"],
                    },
                  ],
                },
              ],
            },
            {
              role: "제품 프로젝트",
              period: "2026.03 - 2026.05\nQA Lead",
              groups: [
                {
                  label: "스레드 - 원내 업무 기록 및 알림 타임라인 프로젝트",
                  items: [
                    {
                      text: "6개월간의 개발 기간 종료, 10일 QA 기간 중 팀 내 업무 조율 및 계획",
                      sub: ["▸ 원내 발생할 수 있는 User Event 시나리오상 Notification의 코드 반영 여부 정합성 우선 검증", "▸ UI/UX상 Subscription 및 정규화 구조 DB 대상 QA 검증 시나리오 작성", "⇒ **개발팀과의 Pair 테스트**를 위한 테스트 시나리오 작성, API 코드 검증 요청 및 탐색적 테스팅 방법 교육"],
                    },
                    {
                      text: "병원 환자 대상 발생하는 스레드(타임라인) 내 CRUD 동작에 따른 회귀 테스트",
                      sub: ["▸ Event Listener 코드의 전체 리스트업 이후 개별 동작에 따른 회귀 테스트 진행", "⇒ 129개 이슈 산출 및 리포트에 따른 **릴리즈 전** Fix", "⇒ **릴리즈 후** 사전 이슈 탐지 대비 98% 품질 무결성 달성, 업무 성과에 따른 6일 포상 휴가 수상"],
                    },
                    {
                      text: "메신저 기능의 스레드 프로젝트 내부 병합에 따른 원내 메시지 전송에 대한 통합 테스트",
                      sub: ["▸ 스레드 UI 내 메신저 기능의 통합, 리팩토링에 따른 회귀 테스트 진행"],
                    },
                  ],
                },
              ],
            },
            {
              role: "제품 프로젝트",
              period: "2025.09 - 2026.02\nQA Lead",
              groups: [
                {
                  label: "EMR - Subscription API 기반 진료 및 조제 업무 통일 프로젝트",
                  items: [
                    {
                      text: "실시간 조제 프로젝트 진행 전 기획 리뷰를 위한 현장 답사",
                      sub: ["▸ 역곡역 협력 동물병원 협조, **진료실 조제실 공간 분리에 따른 병원 업무 맥락이 끊기는 케이스 현장 답사**", "⇒ 1인 병원 및 대형 병원 대상 개별 케이스 사용성 분석 및 편의성 측면 시나리오 작성"],
                    },
                    {
                      text: "실시간 조제 상태에 따른 원내 차트 사용자별 시나리오 테스트",
                      sub: ["▸ App - PC 간 정보 Subscription 여부 확인, Push 알림, 실시간 Notification 검증", "▸ 수술 & 시술 중 마약류 처방 관련 비즈니스 리스크 여부 검증"],
                    },
                    {
                      text: "처방전(Rx) 내 제형 산술식 대상 비즈니스 리스크 여부 검증",
                      sub: ["▸ 진료 차트 Datagrid 내 환자 대상 약제 제형별 계산 회귀 테스트 진행"],
                    },
                  ],
                },
              ],
            },
            "===",
            {
              role: "제품 프로젝트",
              period: "2025.01 - 2025.06\nQA Manager",
              groups: [
                {
                  label: "EMR - 동물병원 원내 DM & 그룹 채팅방 메신저 기능 프로젝트",
                  items: [
                    {
                      text: "Discord & Kakaotalk 대상 레퍼런스 대비 기획상 기능 편의 리뷰",
                      sub: ["▸ Floating 기능, 서버 내 메시지 관리 정책, 유저 및 차트 멘션 기능 대상 타임스탬프별 표기 정책 리뷰"],
                    },
                    {
                      text: "결정 테이블 & 경계값 분석 기반 기획 정책의 개발 내용 대상 검증",
                      sub: ["▸ 결정 테이블 테스트 시행에서 미디어 저장 및 재생 기능, 메시지 수정 및 삭제 정책에서 에지 케이스 검증", "▸ 채팅 내 스크롤링 편의상 한계점, 입력된 채팅 길이에 따른 경계값 기준 결함 이슈 리포트", "⇒ **릴리즈 전** 51개의 버그성 이슈 탐지, 약 240 TestCase 작성"],
                    },
                    {
                      text: "신설 메시지 서버 측(MongoDB) 관련 이슈 탐지",
                      sub: ["▸ 데이터 정합성 결함 및 실시간 메시지 Subscription 서버 결함 **릴리즈 전** 탐지", "▸ 메시지 검색의 중복 혹은 편의상 비표준 동작, 같은 유저가 복수로 메신저에 나타날 수 있는 문제 리포트"],
                    },
                  ],
                },
              ],
            },
            {
              role: "제품 프로젝트",
              period: "2024.03 - 2024.10\nQA Manager",
              groups: [
                {
                  label: "CRM - 스케줄링 기능 일원화 · 고도화 프로젝트 (Naver 예약 & LG AICC 콜센터 연동)",
                  items: [{ text: "① 스케줄링 일원화 - Naver 예약 & LG AICC 콜센터 연동 검증", sub: ["▸ Naver 예약 & LG AICC 외부 스케줄 등록 프로세스 구축 협업 중 자사 품질 책임", "▸ 약 320 TestCase 작성, 스케줄링 호환을 위한 자사 제품 전체 E2E UI/UX 테스트 진행", "▸ **릴리즈 전** 코드 품질에 따른 비기능적 이슈 다수 발생", "⇒ **비즈니스 리스크로 판단될 결함 포함**, 이슈별 심각도 판단 보고서 작성", "⇒ Major로 판단되는 비기능 이슈 대상 영상 편집 방식으로 제품 본부 내 이슈 리스트업"] }, { text: "② 보호자 FollowUp - 진료 후 스케줄러 내 환자 가예약 서비스", sub: ["▸ 디자인 부재 속 개발 의도 및 FollowUp 기능의 가예약 특징을 일반 스케줄링 대비 맥락적으로 파악", "▸ TestCase 또는 TestScenario 부재 상황 Boolean 위주의 DB 컬럼 값들에 대한 UI 정합성 검증 필요", "▸ 개발자 및 QA 2인이 동시에 병행하는 페어 프로젝트 개념의 개발 & 테스트 진행", "⇒ **릴리즈 전** 스케줄링 테이블 경계값 분석, DB 내 마이그레이션된 Date 경계값 오차 범위 리포트"] }, { text: "릴리즈 조건 개념 사내 확립", sub: ["✓ 기능 자체 문제에선 대체 가능한 기능이 있는지? UI Path 문제에선 대체 가능한 경로가 있는지?", "✓ 자사 제품 개별 이슈 중요도를 측정할 때, 그 기준으로써 비즈니스 리스크를 야기하는 경우는 무엇인지?", "✓ 상정하지 않은 프로젝트에서 필요한 테스트 기법, 개발자와 페어로 커뮤니케이션은 어떻게 진행하는지?"] }],
                },
              ],
            },
            "===",
            "---",
            {
              role: "QA 프로젝트",
              period: "2026.06 - 2026.08\nQA Lead",
              groups: [
                {
                  label: "Context docs & PR Diff 기반 테스트 결과 평가 서비스 TestGate 기획",
                  items: [
                    {
                      text: "Test Checklist 자동 생성 프로젝트의 품질 개선",
                      sub: ["▸ 도메인 Context Enrichment docs(Json)를 참조 데이터로 투입"],
                    },
                    {
                      text: "QA가 작성한 테스트 결과에 대한 LLM 평가 프로세스 기획 문서화",
                      sub: ["▸ 재직 중 퇴사 결정으로 인한 문서화 이후 QA 부서 내 문서화 및 인수인계 진행"],
                    },
                    {
                      text: "Github PR Comment 기반 이벤트 연동 계획",
                      sub: ["① PR Comment 수신 - Cloudflare Worker > github-app > Hermes Webhook 전송", "② 분석 실행 - Hermes Webhook 필터 > Hermes 세션 내 Claude 조작 > Claude Code 내부 분석", "③ Bot Comment(Github, Slack, etc.)의 결과 내용 게시"],
                    },
                  ],
                },
              ],
            },
            {
              role: "QA 프로젝트",
              period: "2026.05 - 2026.08\nQA Lead",
              groups: [
                {
                  label: "Hermes Agent 기반 팀 업무 보고 자동화, 프로젝트 오케스트레이션 초기 구축",
                  items: [
                    {
                      text: "① Slack bot 연동, Team 업무 보고 & 스크럼 공유 자동화 구현",
                      sub: ["▸ Jenkins가 생성하는 개별 스크럼 공유 채널 내 작성된 내용에 대한 요약 및 작성 자동화", "⇒ 작성 공수 감소 / 월간, 주간 품질 보고서 및 부서 내 업무 보고서 생성 효율 증가"],
                    },
                    {
                      text: "② Test Checklist 생성 자동화 프로세스의 Hermes Agent Hook 연동",
                      sub: ["▸ 개별 PR의 Diff 전체 & Commit Diff 대상 Test Checklist 생성 자동화의 Hermes Agent 연동", "▸ PR 대상 Test Checklist 생성 프로세스의 CLI 수동 호출 방식에서의 번거로움 확인", "⇒ Slack Bot 발 Agent 분석 세션 생성 요청 및 해석 진행으로의 전환"],
                    },
                  ],
                },
              ],
            },
            {
              role: "QA 프로젝트",
              period: "2026.04 - 2026.06\nQA Lead",
              groups: [
                {
                  label: "DBViewer Tagger - DB 컬럼 CSV Parser, LLM 맥락 문서 작성 프로젝트 기획",
                  items: [
                    {
                      text: "제품 본부 내 RAG 구축의 기반 문서 생성 필요성 확인",
                      sub: ["▸ 도메인 단어에 대한 제품 및 개발 본부 구성원 간 지식 공유 및 LLM 참조 자료 필요 상황 확인", "▸ 부서 차원 **자동화 업무에서 '맥락 문서'의 부재로 인한 결과물 품질 저조** 지속 발견"],
                    },
                    {
                      text: "DB Viewer Interface 레퍼런스 기능 - 테이블별 DB View & 스냅샷 기능 구현",
                      sub: ["▸ SSH 터널 방식 연결, DB 대상 스냅샷 문서(CSV)를 Datagrid 기반으로 표기하도록 설계"],
                    },
                    {
                      text: "DB Column Tagging 기능 - DB Column Key 대상 Json 기반 문서 작성 기능 구현",
                      sub: ["▸ 제품 간 동일 의미 컬럼 관계 그룹 관리"],
                    },
                    {
                      text: "LLM 대상 Context Enrichment Docs의 작성 환경 구성 & Index 기능 구현",
                      sub: ["▸ Key 단위 Json 산출물은 Key 이름으로 통칭, Obsidian Vault 내 저장 구조 설계", "▸ Hermes Agent 세션이 작업 시점에 Vault 문서를 검색 - 참조하는 외부 지식 저장소 구성", "⇒ DBViewer Tagger 내 기록된 문서의 **Hermes - Obsidian 환경 내 맥락 문서 전송 및 업데이트 기능** 구현"],
                    },
                  ],
                },
              ],
            },
            "===",
            {
              role: "QA 프로젝트",
              period: "2025.02 - 2025.05\nQA Manager",
              groups: [
                {
                  label: "EC2 라우팅 기반 Test Checklist 생성 자동화 서비스 기획 및 배포",
                  items: [
                    {
                      text: "Input 문서 토큰 핸들링 목적, Parser & Chunking 자동화 코드 작성",
                      sub: ["▸ PR 정보 기반 문서 산출 자동화, Input 토큰 Parsing 목적 자동화 코드 구현", "▸ 고용량 토큰 PR 대비, LLM Input의 Chunk 분할 및 병합을 위한 자동화 코드 구현"],
                    },
                    {
                      text: "다중 LLM API 요청, Prompt 지시에 따른 Test Checklist 생성",
                      sub: ["① PR Diff 문서 추출 후 테스트 영역에 대한 체크리스트 추출", "② PR Description 추출 후 고성능 파라미터 LLM 분석 요청", "③ 분석 내용 Stack된 문서의 한글 번역 요청 & MD 양식 변환"],
                    },
                    {
                      text: "◆ Problem",
                      sub: ["▸ PR Diff 문서의 Chunk화 이후 병합된 문서의 품질 저하 확인", "▸ 도메인 Context Enrichment Docs의 필요성 확인 - **자동 생성 문서의 맥락 손실 발견**", "⇒ 자동화 문서 결과 시험상 가치 하향 평가 / 향후 발전된 신규 프로젝트의 인사이트 발견 **(TestGate)**"],
                    },
                  ],
                },
              ],
            },
            {
              role: "QA 프로젝트",
              period: "2024.12 - 2025.02\n후속 작업 26.01\nQA Manager",
              groups: [
                {
                  label: "TypeScript UI/UX 코드 내 testId 색인 작업",
                  items: [{ text: "Tailwind CSS 기반 사내 디자인 Repo (React VUI) 내 개별 UI 대상 data-testid 색인 작업", sub: ["▸ React & Flutter 기반 제품의 렌더링 구조상 테스트 대상 UI의 고정적 식별자 부재 원인 식별", "⇒ Tailwind 구조로 사내 배포 중인 사내 디자인 Repo 대상 data-testid 색인 작업 시작"] }, { text: "약제 처방 및 조제에 필요한 산술 테스트 코드 시험 도입", sub: ["▸ 기능 추가에 따른 xPath 사용에서 testid 사용 전환", "⇒ UI/UX 기반 **Playwright 테스트 코드의 유지보수 공수 감소**"] }, { text: "◆ Problem", sub: ["▸ 사내 디자인 Repo 내 data-testid 색인 작업 완료 후 **버저닝 꼬임 우려로 제품 본부 내 작업 중단 요청 발생**", "⇒ data-testid 색인 AST 자동화 코드 기반, 제품 자체 색인 자동화 후 LLM 보정 하네스 구현 (26.01)"] }],
                },
              ],
            },
            {
              role: "QA 프로젝트",
              period: "2024.11 - 2025.01\nQA Manager",
              groups: [
                {
                  label: "Web - App 양방향 자동화 시나리오 구축 (Prisma · PostgreSQL)",
                  items: [{ text: "DB 내 테이블 대상 가변적 데이터 / 고정적 데이터 컬럼별 성격 정의", sub: ["▸ 자동화 테스트 계획 중 User (수의사) 또는 병원 설정에 종속되는 **상대적 독립 데이터** 리스트업", "▸ 환자 관련 데이터상 date, name, number 와 같은 **수시 작성 데이터**의 여타 테이블 종속성 리스트업"] }, { text: "환자 처방 조제에 필요한 방정식 산술 및 CRUD 관련 기능 자동화 코드 작성", sub: ["▸ 12자리 난수 생성 로직 도입, 개별 약제 계산 UI인 Datagrid Cell 자동화 테스트 계획", "⇒ Playwright 병렬 실행 테스트 코드 사용, **약제 관련 비즈니스 리스크 유발 로직에서의 품질 안정성 확보**"] }, { text: "AWS EC2 인스턴스 내 QA Test DB 구축 - Prisma · PostgreSQL 연동", sub: ["▸ Web App 간 동일 Fixtures를 QA 부서 측 PostgreSQL DB - Prisma 사용", "⇒ 축종 (개, 고양이) x 18 종류 제형 x 6 종류 측정 기준, **216개 약제 산술 케이스 자동화 검증 구현**"] }, { text: "◆ Problem", sub: ["▸ 다수 UI가 Tailwind로 렌더링된 상태, xPath 의존성이 높아 **Path 정합성을 잃는 문제 확인**", "▸ 개별 생성된 **난수의 저장 및 저장 기록에 종속된 테스트 성공 여부 기록** 공유가 모호한 상황 확인", "⇒ Datagrid Cell 약제 산술식 성공 조건, 성공 여부 DB상 업로드 및 공유 구현", "⇒ 자사 제품 내 PC & MO 환경 대상 testId 및 ValueKey 색인 작업 계획"] }],
                },
              ],
            },
            {
              role: "QA 프로젝트",
              period: "2024.11 - 2024.12\nQA Manager",
              groups: [
                {
                  label: "Jenkins - Github Webhook 기반 Slack Bot 연동 이슈 리포팅",
                  items: [{ text: "사내 Github 도구 일원화 요청 - Github Project의 BTS 채택", sub: ["▸ Google 스프레드 시트 기반, 이슈 리포트 도구의 개발 본부 내 사용 어려움 확인", "⇒ **Github Project 대상 BTS 구축** - 기능 대상 이슈 그룹 정의 / **주차별 Slack Bot 알림 Cronjob 구축**"] }, { text: "이슈 그룹화 노티 - 주차별 이슈 & Major 이슈 리스트업 Cronjob", sub: ["▸ BTS상 이슈를 기능별로 엮어 수요일마다 Slack 채널 내 Jenkins 파이프라인 연동을 통해 공유", "⇒ 기획 확인이 필요하거나 결함 기준을 충족하는 UI상, **입사 전 존재하던 17건 Major 이슈 감소.**"] }, { text: "Github Webhook 연동 (1) - 경쟁사 제품 마이그레이션 팀 대상 이슈 알림", sub: ["▸ 사업부의 이슈 리포트 측 Github Issues 문서 접근 불가, 비즈니스 리스크 파악 불가한 점 확인", "⇒ Github **Issue의 Json 문서화, 전사 대상 Slack Bot 정보 공유 파이프라인** 구현"] }, { text: "Github Webhook 연동 (2) - QA 부서 측 테스트 업무 티켓 알림", sub: ["▸ PR 혹은 Iteration PR 대상, Reviewer의 QA 등록 시 QA 측 업무 요청 알림 구현"] }, { text: "중복 알림 및 에지 케이스 처리", sub: ["⇒ 개별 알림 대상 Jenkins Json 저장 후 덮어쓰기, 신규 생성 대상 추적 파이프라인 구현", "⇒ Slack Bot의 특정 채널 메시지, 쓰레드 ID, 개별 TimeStamp 추적 파이프라인 구현"] }],
                },
              ],
            },
          ],
        },
      ],
    },
  ],
  footer: { text: "" },
};
