// 포트폴리오 페이지의 내용. 이력서(main.js)에서 분리했다. (2026-12-06)
// 형식 규칙은 public/data/ko/main.js의 주석과 같다.
// 프로젝트 순서는 이력서의 프로젝트 요약과 같다: Test-Architect, Web-App, 헤르메스, DBViewer. (사용자 요청 2026-12-07)
// 인쇄 쪽 머리의 "프로젝트 01" 같은 번호는 이 순서(카드의 위치)로 붙는다. no는 편집 경로용이라 바꾸지 않았다.
export const portfolioPage = {
  // 사이드바: 이름, 목차 아래의 문서 이동 링크(루트 기준 상대 경로). current는 지금 페이지이다.
  sidebar: { name: "홍웅기", links: [{ label: "이력서", url: "/main" }, { label: "포트폴리오", url: "/portfolio", current: true }] },
  toc: [
    { label: "프로젝트", target: "s03-projects" },
  ],
  header: {
    name: "홍웅기 | 포트폴리오",
    // 사진과 연락처 줄(s00-header-row)을 그리지 않는다. 연락처는 화면의 사이드바에만 나온다. (사용자 요청)
    // 인쇄(PDF)에서는 머리말 전체를 숨겨 프로젝트만 나온다. 이력서와 함께 내기 때문이다. (사용자 요청)
    hideRow: true,
    contact: ["ltwayne0@gmail.com", "010-5163-3024", "https://github.com/wonderwall1995", "www.linkedin.com/in/hwk5070252b6"],
  },
  sections: [
    {
      id: "s03-projects",
      type: "projects",
      heading: "프로젝트",
      // 갤러리 위의 작은 안내 문구. 넓은 화면에서만 보이고 인쇄와 모바일에서는 나오지 않는다.
      notice: "*인쇄에선 갤러리 UI 형태 대신, 일반적인 평문 문서로 출력됩니다.",
      cards: [
        {
          no: 5,
          title: "Test-Architect - 범용 테스트 체계 구축 하네스",
          summary: "테스트가 없는 웹 제품에 AI 에이전트가\n사람과 대화하며 테스트 체계를 세우는 하네스",
          blocks: [
            {
              type: "image",
              src: "/images/project-5-hd-1.png",
              alt: "Test-Architect 구조 구간: 런타임 폴더와 대상 저장소 클론, 입고부터 검증까지 4개 구간과 사람이 결정하는 검토 지점 구성도",
            },
            {
              type: "image",
              src: "/images/project-5-hd-2.png",
              alt: "Test-Architect 산출물: tests-temp 폴더 구조, 구조 관문의 import 규칙과 인벤토리 ID 연결, ta.py 명령 구성도",
            },
            {
              type: "head",
              title: "Test-Architect - 범용 테스트 체계 구축 하네스 (알파)",
              links: [
                {
                  label: "GitHub Repo",
                  url: "https://github.com/wonderwall1995/test-architect",
                },
              ],
            },
            {
              type: "text",
              rows: [
                // 다른 프로젝트와 같은 틀(문제 프레임, 설계, 아쉬운 점, Keep, Problem, Try)로 맞췄다. 예전의 개요, 원칙, 상태는 설계에 합쳤다. (사용자 요청 2026-12-07)
                {
                  head: "문제 프레임",
                  body: [
                    "코드 커버리지와 테스트 커버리지 영역의 확대를 꾀할 수 있을지 개인 하네스 프로젝트를 진행하다가,\n**테스트 생성 하네스는 따로 필요하지 않을까** 하는 시도로 만들어 본 프로젝트입니다.\n후에 소개될 **프로젝트②**에서 **API 테스트 코드와 UI 테스트 코드의 병합이 효율이 좋다**는 사실을 확인했고,\n이것을 **테스트가 없는 웹 제품**에도 반영할 수 있지 않을까 생각했습니다.\nQA가 있거나 없거나, 혹은 여타 동료도 쓸 수 있는 도구를 만들어 보고 싶었습니다.\n무엇보다 **AI가 맥락을 잃고 제각기 다른 테스트 코드를 생성하는 상황**을 가급적 피하고자 했습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "Test-Architect 자체가 에이전트 하네스입니다.\nUser가 이 폴더에서 AI 에이전트(Claude Code, Codex)를 켜고 대상 제품을 클론해 들여오면,\n에이전트가 사람과 대화하며 **테스트 체계**(테스트 설계 문서, 인벤토리, 커버리지 작업목록, 테스트 패키지, 작성 규칙, 구조 관문)를 세웁니다.\n에이전트는 **클론 위에서만** 일하며, 원본 저장소와 제품 코드는 고치지 않습니다.",
                    "진행은 입고 → 설계 → 대상 및 배정 → 구현 및 관문의 4개 구간과 검증으로 나뉘고,\n구간마다 **사람이 결정하는 검토 지점**을 둡니다.\n사람은 결정만, 에이전트는 판단과 작성을, 스크립트(ta.py)는 같은 입력에 같은 결과를 내는 일만 맡습니다.\n진행 상태와 결정은 .ta/ 문서에 남겨, **대화가 끊기거나 도구가 바뀌어도 맥락을 잃지 않고 이어 가게** 했습니다.",
                    "테스트 구조는 프로젝트②의 방식을 따릅니다.\n업무 로직은 API 테스트로, 화면 연결은 **FE 페이지 하나에 Spec 하나**(Playwright, TS)로 덮고,\n페이지 사이 흐름은 위험도가 높은 몇 개의 얇은 여정으로 덮습니다.\n테스트 파일끼리는 import하지 않아 병렬 및 독립 실행이 가능하며, **구조 관문**이 이를 검사합니다.\n모든 테스트는 인벤토리 ID로 '인벤토리 ↔ 작업목록 ↔ 테스트 파일' 연결을 갖습니다.",
                    "단언을 약하게 해서 통과율을 올리지 않습니다.\n코드 커버리지는 빈 곳을 찾는 신호일 뿐이며, 합격은 **판정 기준 충족과 결함 주입 검출**로 판정합니다.\n모르는 것을 통과로 바꾸지 않고, 확인한 것과 추정한 것을 구분해 기록합니다.",
                  ],
                },
                {
                  head: "아쉬운 점",
                  body: [
                    "검증 도구(결함 주입, 독립성 반복 실행, 코드 커버리지 대조)가 미완된 상태로 남았습니다.\n충분히 리허설을 해볼 제품이 없었고, 여기에 토큰 문제도 겹쳤습니다.\n또한 지금은 알파 구조로 남아 있는데, **어떤 기준을 넘어야 베타 구조가 될지** 정하지 못한 점이 아쉽습니다.",
                  ],
                },
                {
                  head: "Keep",
                  body: [
                    "- 공개 웹 데모 대상으로 리허설 테스트를 두 번 진행해봤고, 예상 외로 데모 웹에서 결함을 발견하기도 했습니다.\n- 프로젝트②에서 확인한 API 및 UI 테스트 병합 방식을 범용 하네스의 구조로 옮겨볼 수 있었습니다.",
                  ],
                },
                {
                  head: "Problem",
                  body: [
                    "- 리허설 한 번에 드는 토큰 비용이 커서, 리허설을 자주 반복하기 어려웠습니다.",
                  ],
                },
                {
                  head: "Try",
                  body: [
                    "- 검증 도구를 완성하고, 실제 제품 대상으로 알파 구조의 리허설을 해보고자 합니다.\n- 베타 구조로 넘어갈 기준을 정의해보려 합니다.",
                  ],
                },
              ],
            },
          ],
        },
        {
          no: 1,
          title: "Web - App 자동화 테스트 예제 프로젝트",
          summary: "Cypress.io 팀 웹데모 대상\n자동화 테스트 구현 시연",
          blocks: [
            {
              type: "image",
              src: "/images/project-1-hd-1.png",
              alt: "Cypress 웹 데모를 대상으로 github-app, hermes-test-gate, DBViewer-tagger가 이어지는 테스트 흐름 구성도",
            },
            {
              type: "image",
              src: "/images/project-1-hd-2.png",
              alt: "React 웹과 Flutter 앱의 UI, API 병행 테스트 코드, PostgreSQL(Prisma), 테스트 계층을 나타낸 구성도",
            },
            {
              type: "head",
              title: "Web - App 자동화 테스트 예제 프로젝트",
              links: [
                {
                  label: "Web Repo",
                  url: "https://github.com/wonderwall1995/cypress-realworld-for-portfolio",
                },
                {
                  label: "App Repo",
                  url: "https://github.com/wonderwall1995/cypress-realworld-for-portfolio-mobile",
                },
                {
                  label: "Web 배포 링크",
                  url: "https://demo.hwk-resume.web.chickenkiller.com/",
                },
                {
                  label: "App 릴리즈 링크",
                  url: "https://github.com/wonderwall1995/cypress-realworld-for-portfolio-mobile/releases",
                },
              ],
            },
            {
              type: "text",
              rows: [
                {
                  head: "문제 프레임",
                  body: [
                    "실질적인 목표는 **자동화 테스트 코드의 구조**를 자신이 어떻게 다루는지 보이는 것이었습니다.\n**Cypress.io가 MIT 라이선스로 배포 중인 웹 데모를 개량**하고,\nWeb Repo에서 기능 개선을 마친 뒤 같은 기능을 Flutter Native 앱으로도 구현했습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "테스트 코드는 배포된 Web에서 **Playwright 실행을 모방**하여 진행하며, 개별 테스트 코드의 조회와 실행 시연을 볼 수 있습니다.\n시연은 data-testid 색인된 UI 대상의 자동화 테스트에 API 테스트 검증을 혼합합니다.\nUI/UX 자동화 코드는 변경에 취약하고, API 테스트는 렌더링된 UI의 검증이 미비할 수 있습니다.\n이 단점을 **UI/UX 및 API 테스트를 하나의 테스트 코드로 작성**하여 보완하는 시도입니다.",
                    "App 자동화 테스트는 Appium + WebdriverIO로 구현했고, 기능은 Web 데모와 대부분 일치합니다.\n테스트 값(Fixture)은 **Prisma + PostgreSQL에 Fixture 생성 기록을 남기고**,\n테스트 코드에 특정되는 Row 값을 Fixture로 삽입하여 Web과 App의 테스트 시나리오가 깨지지 않게 했습니다.",
                    "Web의 Playwright 테스트 코드는 세 가지로 나뉩니다.\n.ts '공용 테스트', .ts 'API 테스트', 그리고 Playwright CLI로 실행하는 .spec.ts 테스트 코드입니다.\n.spec.ts 코드는 **Playwright의 병렬 실행 장점을 활용**하도록 **코드 간 병목이나 종속성을 가급적 배제**했습니다.",
                  ],
                },
                {
                  head: "아쉬운 점",
                  body: [
                    "**공용 테스트**, **API 테스트** 코드도 실패와 성공을 따로 세심하게 기록하면 좋겠다는 생각이 있습니다.\nGrafana와 Test Record 스키마를 연결해 **.spec 이외 코드의 성공 및 실패 여부도 그려내는 것**,\n그것을 해보지 못한 아쉬움이 있습니다.",
                  ],
                },
                {
                  head: "Keep",
                  body: [
                    "- 재직 중에 경험하지 못한 API 테스트 코드의 구현 방식을 본 프로젝트에서 학습할 수 있었습니다.\n- UI/UX 및 API 자동화 테스트가 가지는 단점을 상호 보완하는 시도가 좋았다고 판단됩니다.",
                  ],
                },
                {
                  head: "Problem",
                  body: [
                    "1. Mocking이나 데이터 흐름 테스트에 대한 요소도 익혀 나가야 할 것 같습니다.\n2. Jmeter와 같은 테스트 도구로 비기능적인 부분을 테스트하면 좋겠다는 생각이 있습니다.",
                  ],
                },
                {
                  head: "Try",
                  body: [
                    "- App에는 Web과 동일 기능 이외, 독자적인 기능을 추후에 넣는 것도 필요할 것 같습니다.\n- 복잡한 테스트를 적용하기엔 아직 웹 앱 데모의 개발 내용이 많지 않아 추후에 시도해보고자 합니다.",
                  ],
                },
              ],
            },
          ],
        },
        {
          no: 3,
          title: "헤르메스 - 테스트 게이트",
          summary: "Hermes Agent - Claude Code 연동,\n테스트 문서 생성 자동화 & 테스트 문서 평가 자동화",
          blocks: [
            {
              type: "image",
              src: "/images/project-3-hd-1.png",
              alt: "github-app, DBViewer-tagger, Cypress 웹, 모바일과 Hermes Agent, QA를 잇는 맥락 문서 수용과 분석 흐름 구성도",
            },
            {
              type: "image",
              src: "/images/project-3-hd-2.png",
              alt: "hermes-ced-taker, hermes-controller, hermes-test-gate 세 프로젝트의 처리 단계 구성도",
            },
            {
              type: "head",
              title: "헤르메스 - 테스트 게이트",
              links: [
                {
                  label: "hermes-ced-taker Repo",
                  url: "https://github.com/wonderwall1995/hermes-ced-taker",
                },
                {
                  label: "hermes-controller Repo",
                  url: "https://github.com/wonderwall1995/hermes-controller",
                },
                {
                  label: "hermes-test-gate Repo",
                  url: "https://github.com/wonderwall1995/hermes-test-gate",
                },
              ],
            },
            {
              type: "text",
              rows: [
                {
                  head: "문제 프레임",
                  body: [
                    "QA 리드로 발탁된 직후 세운 첫 목표는 **팀원의 성과를 상향 평준화하는 것**이었습니다.\n배포했던 Test Checklist 생성 프로세스는 로컬 LLM의 실효성이 떨어져 Legacy가 된 상황이었고,\n**사람이 진행한 테스트를 고성능 LLM이 평가할 수 있도록 해보는 것**을 목표로 진행했습니다.\n원동력은 Hermes가 '오케스트레이터 및 웹훅' 역할이 가능하고,\nHermes 내부의 Claude Code를 API 종량제 호출 외 방식으로 쓸 수 있다는 점이었습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "- ced-taker는…\n후에 소개될 **프로젝트④**에서 User가 작성한 **Context Enrichment Docs(이하 CED)**를\nHermes - Obsidian Vault에 쌓고, 분석 전 **'참조 문서'**로 제공합니다.\n재직 중 Legacy가 된 Test Checklist 생성 자동화는 '테스트의 경중을 모른다', '맥락을 모른다'는 두 이슈로\n**큰 프로젝트에서 신뢰할 수 없는 단순 참조 문서**에 그쳤습니다.\nced-taker는 테스트에 필요한 맥락 문서를 LLM에 주는 캐시 저장 및 전송 역할로 **이 이슈를 해결**합니다.",
                    "- controller는…\nHermes 내부의 **프로젝트들이 서로를 몰라야 한다는 의도로 만든 중간 허브(hub)**입니다.\nced-taker와 test-gate가 다른 프로젝트에서 인용될 수 있게, **프로젝트 간 독립성**을 지키며 잇습니다.\n향후 API 테스트 코드 자동 생성을 맡겨 보는 구상도 있습니다.",
                    "- test-gate는…\nGitHub 웹훅으로 받은 Diff를 Claude Code로 분석하고, Pull Request 코멘트를 기억, 작성, 수정합니다.\n테스트 보고서와 테스트 커버리지 충족 여부에 대한 조언을 HTML로도 제공합니다.",
                  ],
                },
                {
                  head: "아쉬운 점",
                  body: [
                    "이전 재직 중이던 회사에서 기획하고 구현을 앞두고 있었으나, 퇴사를 결정하면서 생긴 문제는\n실제로 본 프로젝트가 얼마나 효용 가치를 지녔는지 정성적인 성과, 정량적인 평가가 없다는 점입니다.\n**다수의 User 대상으로 라이브 서비스 중인 제품 대상으로 적용해본 적이 없다는 점**이 가장 아쉽습니다.",
                  ],
                },
                {
                  head: "Keep",
                  body: [
                    "- Hermes를 오케스트레이터, 파이프라인으로 사용하는 점에서 넓은 활용성을 기대하게 되었습니다.\n- 복잡도가 높은 제품 대상으로 바로 시험을 해볼 수 있을 프로젝트를 완결한 점이 흡족스럽습니다.",
                  ],
                },
                {
                  head: "Problem",
                  body: [
                    "퇴사 이슈 외적으로, 반증과 ROI 같은 성과 계측이 있었다면 좋았겠다는 생각을 하게 됩니다.",
                  ],
                },
                {
                  head: "Try",
                  body: [
                    "- 테스트 코드 생성의 공장화 같은 추가적인 프로젝트를 만들 수도 있겠단 기대가 듭니다.\n- 개인의 니즈 기반 서비스 구현을 Hermes 환경하에 진행해보는 시도를 꾸준히 해보고자 합니다.",
                  ],
                },
              ],
            },
          ],
        },
        {
          no: 4,
          title: "DBViewer-tagger - DB 기반 LLM 맥락 문서 작성",
          summary: "DB 테이블 스냅샷 기반 DB 컬럼 대상 정보 색인\nDB Key 정보 작성, 문서화 및 LLM 맥락 문서 작성\nHermes Agent - Obsidian 환경 전송",
          blocks: [
            {
              type: "image",
              src: "/images/project-4-hd-1.png",
              alt: "PostgreSQL 스냅샷에서 DBViewer-tagger와 Obsidian 볼트를 거쳐 hermes-ced-taker, hermes-test-gate로 맥락 문서가 전달되는 흐름도",
            },
            {
              type: "image",
              src: "/images/project-4-hd-2.png",
              alt: "DB, CSV 수집부터 볼트 전송까지 DBViewer-tagger의 8단계 작업 흐름도",
            },
            {
              type: "head",
              title: "DBViewer-tagger, DB 기반 LLM 맥락 문서 작성 도구",
              links: [
                {
                  label: "GitHub Repo",
                  url: "https://github.com/wonderwall1995/dbviewer-tagger",
                },
                {
                  label: "배포 주소",
                  url: "https://dbtagger.hwk-resume.web.chickenkiller.com/",
                },
              ],
            },
            {
              type: "text",
              rows: [
                {
                  head: "문제 프레임",
                  body: [
                    "재직 중 사내에 디자인 공통 시스템은 있었지만, **동물병원 및 의료 차트 도메인 용어**에 대한 시스템은 없었습니다.\nOJT 문서와 기획 명세를 이해하는 데 이것이 필요하다고 판단해 구축하던 중,\n사내 DB의 개별 Table 값이 도메인 용어나 다름없다는 점을 발견했습니다.\n개별 값의 의미, 의도, 작동 방식을 **문서로 중앙화**하기 위해 본 프로젝트를 시작했습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "DB 스냅샷을 CSV로 불러오고, **개별 컬럼에 대한 설명을 User가 직접 작성하여 .JSON으로 파싱한 뒤,**\n**파일을 모아 일종의 백과를 만듭니다.**\n사용된 스키마 - 테이블, 기획 명세 키워드, 값 의미를 적는 단순한 작성 구조입니다.",
                    "User는 이를 통해 DB에서 발췌한 용어로 OJT 문서를 만들거나,\nLLM에게 작업 전 참조시킬 제품 도메인 용어 문서를 더 쉽게 만들 수 있습니다.",
                    "시연에는 CED(Context Enrichment Docs)를 Local로 내려받는 기능만 있지만,\n**의도는 CED를 Hermes와 연동된 Obsidian Vault로 보내는 것**입니다.\n*시연에 따른 몇 가지 기능은 일부러 비활성화한 상태입니다.",
                  ],
                },
                {
                  head: "아쉬운 점",
                  body: [
                    "아쉬운 점은 본 프로젝트가 완성되기 직전 퇴사하여 다른 인원의 평가나 피드백을 받지 못한 점입니다.\n추가로 UI 설계에서 Datagrid 이외, 기능 확장성의 여지를 남겨 두었으면 하는 아쉬운 점이 있습니다.",
                  ],
                },
                {
                  head: "Keep",
                  body: [
                    "- 본 프로젝트로 하여금 Glue Work를 쉽게 할 수 있다는 자신이 생겼습니다.\n- 업무에 있어 자신에게 발생하는 니즈가 인사이트가 될 수 있음을 자각했습니다.",
                  ],
                },
                {
                  head: "Problem",
                  body: [
                    "- Electron App 실행을 최초 의도하여, 일부 기능에서의 Disabled가 필요했습니다.",
                  ],
                },
                {
                  head: "Try",
                  body: [
                    "- 본 프로젝트 기준으로 '프레임워크 단위'의 QA 프레임워크 발전 가능성을 모색해야겠습니다.\n- Grafana, Hermes 보드, Pull Request의 Clone 형태 read-only 보드, etc를 상정해봅니다.",
                  ],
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
