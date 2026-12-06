// 포트폴리오 페이지의 내용. 이력서(main.js)에서 분리했다. (2026-12-06)
// 형식 규칙은 public/data/ko/main.js의 주석과 같다.
export const portfolioPage = {
  // 사이드바: 이름, 목차 아래의 문서 이동 링크(루트 기준 상대 경로). current는 지금 페이지이다.
  sidebar: { name: "홍웅기", links: [{ label: "이력서 페이지", url: "/main" }, { label: "포트폴리오 페이지", url: "/portfolio", current: true }] },
  toc: [
    { label: "프로젝트", target: "s03-projects" },
  ],
  header: {
    name: "홍웅기 | 포트폴리오",
    // 사진과 연락처 줄(s00-header-row)을 숨긴다. 연락처는 사이드바에 나온다. (사용자 요청)
    hideRow: true,
    contact: ["ltwayne0@gmail.com", "010-5163-3024", "https://github.com/wonderwall1995", "www.linkedin.com/in/hwk5070252b6"],
    resumeLink: { label: "이력서 Web 링크", url: "https://resume-hwk.ltwayne0.workers.dev/main" },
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
                    "실질적인 목표는 **자동화 테스트 코드의 구조**를 자신이 어떻게 다루는지 보이고 싶었습니다.\n원래 존재하던 **Cypress.io 측에서 MIT 라이선스로 배포 중인 웹 데모를 개량.**\n기능 개선을 Web Repo에서 마치고, Web에서의 기능을 따와 Flutter Native 앱으로도 구현했습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "테스트 코드는 배포된 Web에서 실제 어떻게 실행되는지 **Playwright 실행을 모방**하여 진행합니다.\n배포된 웹에서 개별 테스트 코드에 대한 조회와 테스트 진행에 대한 시연을 보는 것이 가능합니다.\n시연은 data-testid 색인된 UI 대상으로 자동화 테스트가 진행되며,\n동시에 API 테스트 코드를 통한 검증을 혼합합니다.\nUI/UX 자동화 코드가 변경에 취약한 점이나, API 테스트 코드가 렌더링되는 UI 대상으로는\n검증이 미비할 수 있는 점을 **UI/UX 및 API 자동화 테스트 방식이 혼합된 테스트 코드를**\n**하나로 작성**함으로써 보완하는 시도입니다.",
                    "App에서의 자동화 테스트는 Appium + Wdio 방식으로 구현되었으며,\nWeb 측의 데모 제품과 기능이 대부분 일치합니다.\n테스트에 사용되는 값(Fixture)을 사용하는 면에서는 Prisma + PostgreSQL 측에\n**자동화 테스트를 위한 DB 내, Fixture를 생성할 때 이를 기록**하고\n테스트 코드에 특정되는 Row 값을 Fixture로서 삽입하는 방식으로\nWeb과 App에서의 자동화 테스트 시나리오가 깨지지 않게끔 시도했습니다.",
                    "Web에서의 Playwright 사용으로 크게 세 개의 테스트 코드를 나눠둔 상태입니다.\n하나는 .ts 확장자를 가지는 '공용 테스트', 같은 .ts 확장자를 가지는 'API 테스트' 그리고 실제 Playwright CLI 명령어로 실행시키는 .spec.ts 테스트 코드로 나뉩니다.\n개별 .spec.ts 코드는 **Playwright가 가지는 병렬적 실행이 가능하다는 장점을 활용**,\n.spec.ts **테스트 코드 간 병목이나 종속성을 가급적 배제한 상태**로 테스트를 실행합니다.",
                  ],
                },
                {
                  head: "아쉬운 점",
                  body: [
                    "앞서 거론된 **공용 테스트** 코드, **API 테스트** 코드의 경우에도\n실패와 성공에 대해서 따로 세심하게 기록을 하면 좋겠다는 생각도 있습니다.\n조금 더 해볼 수 있다면 Grafana와 Test Record가 든 스키마 혹은 테이블 측면을 연결.\n**개별 .spec 테스트 코드 이외의 코드들도 실제 성공 및 실패 여부를 그려내는 것**도 해보면 좋지 않을까,\n그런 아쉬움이 있습니다.",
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
          no: 2,
          title: "GitHub App",
          summary: "GitHub 이벤트를 Hermes Agent와 개별 프로젝트에 전달하는 통로\nPR 코멘트 명령어(/qa) 감지 및 결과 게시",
          blocks: [
            {
              type: "image",
              src: "/images/project-2-hd-1.png",
              alt: "GitHub 웹훅이 Cloudflare Worker와 노트북 Node 서버를 거쳐 Hermes로 전달되는 GitHub App 구조도",
            },
            {
              type: "head",
              title: "GitHub App",
              links: [
                {
                  label: "GitHub Repo",
                  url: "https://github.com/wonderwall1995/github-app",
                },
              ],
            },
            {
              type: "text",
              rows: [
                {
                  head: "문제 프레임",
                  body: [
                    "재직 중이던 회사에선 대부분의 자동화 서비스를 GitHub 또는 Slack으로 집중시켰습니다.\nJenkins를 Hermes Agent 휘하의 자동화 파이프라인으로 사용하기도 했었으며,\n그러한 프로젝트들이 퇴사 후 회사의 재산이 됨에 따라 일종의 프로젝트 유기성을 위한 보드, 메시지 창구 혹은 그것을 날라다 주는 우편함 같은 개념으로 GitHub App 프로젝트가 하나 필요했습니다.\n**Github 측 이벤트 및 정보를 개별 프로젝트에 전달하는 역할의 소형 프로젝트입니다.**",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "/qa 혹은 /qa free: 이와 같은 명령어를 Pull Request 측에서의 코멘트로 감지합니다.\n그에 따라 /qa의 경우엔 테스트 커버리지를 충족시킬 생성 문서를 출력하는 **'창구'**\n/qa free: 는 Hermes 내부 하위 에이전트인 Claude Code와 대화를 할 수 있는 기능을 가집니다.\n**주로 GitHub Webhook을 받기 위한,** 그리고 **여타 프로젝트 구현에 따른 작동을 위한** 프로젝트입니다.",
                  ],
                },
                {
                  head: "기타",
                  body: [
                    "**현 프로젝트 기능은 Slack Bot, Linear, Notion으로도 연계**가 가능합니다.\n그러한 제품군이 공개적으로 쓰기에는 적절치는 않아 GitHub App을 단독 사용한 상태입니다.",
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
                    "QA 리드로 발탁된 직후 세운 첫 목표는 **팀원의 성과를 상향 평준화하는 것**이었습니다.\n배포된 Test Checklist 생성 프로세스가 Legacy가 된 상황이었고,\n로컬 LLM 사용에 따른 실효성이 떨어졌기에,\n**사람이 진행한 테스트를 고성능 LLM이 평가할 수 있도록 해보는 것**이\n목표가 되어 진행했던 프로젝트였습니다.\n큰 원동력은 Hermes가 실제 '오케스트레이터 및 웹훅' 역할이 가능하다는 점.\nHermes 내부의 Claude Code 활용이 API 종량제 호출 외 사용이 가능하다는 점이 있었습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "- ced-taker는…\n후에 소개될 **프로젝트④**에서 User 개인이 작성한 **Context Enrichment Docs(이하 CED)**를\nHermes - Obsidian Vault 측에 구축하고, 이것을 분석 전 **'참조 문서'**로 제공합니다.\n재직 중 Legacy가 된 Test Checklist 생성 자동화는 '테스트의 경중을 모른다.', '맥락을 모른다.'\n두 개의 큰 이슈가 있었고,\n**큰 프로젝트에서 자동 생성된 문서는 신뢰가 불가능한 단순 참조 문서였습니다.**\nced taker로 **이런 이슈를 해결**합니다.\nTest에 필요한 맥락 문서를 LLM에게 줄 수 있는 캐시 저장, 전송 역할로 설계되었습니다.",
                    "- controller는…\nHermes 내부의 **프로젝트들이 서로를 몰라야 한다는 의도로 만들어진 중간 허브(hub)**입니다.\n에이전트 내부의 프로젝트들을 잇고, **프로젝트가 서로 독립성을 갖게끔 만드는 의도**입니다.\n향후 API 테스트 코드를 자동으로 생성하게끔 맡겨 본다든가 하는 구상이 있습니다.\nced-taker와 test-gate가 다른 프로젝트에서 인용될 수 있게\n미리 만들어둔 중간 다리 프로젝트입니다.",
                    "- test-gate는…\ngithub-app이 가져온 Diff를 분석합니다. Claude Code를 호출하는 기능이 있습니다.\nGitHub의 Pull Request 측 코멘트를 기억하고, 작성하고, 수정하는 역할을 겸하고 있습니다.\n테스트에 대한 보고서 / 테스트 커버리지 충족 여부에 대한 조언,\n그와 같은 내용을 HTML로도 제공하고 있습니다.",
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
                    "재직 중 사내 서비스 중에서 디자인을 공통으로 사용하는 시스템 자체는 있었으나,\n**동물병원 및 의료 차트 도메인** 측면에서 사용되는 **도메인 용어**에 대한 시스템은 없다는 점을 확인.\n이런 니즈가 OJT 문서 그리고 기획 명세를 이해하는 데 필요하다고 판단되어 구축하는 중,\n사내 DB에서 개별 Table이 가진 값이 도메인 용어나 다름없다는 점에서\n개별 값에 대한 의미, 의도, 작동 방식 그와 같은 **정보를 문서 중앙화하는 작업**을 할 수 있게끔\n본 프로젝트를 시작하게 되었습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "DB 컬럼 자체가 일종의 도메인 용어라는 점에 착안하여 DB 스냅샷을 CSV로 불러오는 방식을\n채택했습니다. **개별 컬럼에 대한 설명을 User가 직접 작성하여 .JSON으로 파싱하고,**\n**파일을 모아 일종의 백과를 만듭니다.**\n어떤 스키마 - 테이블에 쓰였는지, 따로 기획 명세 키워드, 값 의미에 대해서 작성하는 구조로\n작성 구조가 단순합니다.",
                    "User는 이를 통해 DB에서 발췌한 용어들로 OJT 문서를 만드는 것부터\nLLM에게 작업 전 참조시킬 수 있는 제품 도메인 용어에 대한 참조 문서를\n좀 더 쉽게 만들 수 있는 환경을 갖습니다.",
                    "시연된 내용은 이러한 CED(Context Enrichment Docs)를 Local로 다운로드 받는 기능만 있지만,\n**의도로는 CED를 Hermes와 연동된 Obsidian Vault로 보내는 것을 상정**합니다.\n*시연에 따른 몇 가지 기능들은 일부러 비활성화시킨 상태입니다.",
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
        {
          no: 5,
          title: "Test-Architect - 범용 테스트 체계 구축 하네스",
          summary: "테스트가 없는 웹 제품에 AI 에이전트가\n사람과 대화하며 테스트 체계를 세우는 하네스",
          blocks: [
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
                {
                  head: "개요",
                  body: [
                    "**테스트가 없는 웹 제품**에 AI 에이전트(Claude Code, Codex)가 사람과 대화하며\n**테스트 체계**를 세우는 에이전트 하네스입니다.\n테스트 체계는 테스트 설계 문서, 인벤토리, 커버리지 작업목록,\n테스트 패키지, 작성 규칙, 구조 관문으로 이뤄집니다.\n에이전트는 대상 저장소의 **클론** 위에서 일하며, 원본 저장소와 제품 코드는 고치지 않습니다.",
                  ],
                },
                {
                  head: "설계",
                  body: [
                    "- 진행 구간: 입고 → 설계 → 대상 및 배정 → 구현 및 관문 → 검증\n- 구간마다 **사람이 결정하는 검토 지점**을 둡니다.\n- 업무 로직은 API 테스트, 화면 연결은 **FE 페이지 하나에 Spec 하나**(Playwright, TS)로 덮습니다.\n- 페이지 사이 흐름은 위험도가 높은 몇 개의 얇은 여정으로 덮습니다.\n- 테스트 파일끼리 import하지 않아 병렬, 독립 실행이 가능하고, 구조 관문이 이를 검사합니다.\n- 모든 테스트는 인벤토리 ID로 '인벤토리 ↔ 작업목록 ↔ 테스트 파일' 연결을 갖습니다.",
                  ],
                },
                {
                  head: "원칙",
                  body: [
                    "- 단언을 약하게 해서 통과율을 올리지 않습니다.\n- 코드 커버리지는 빈 곳을 찾는 신호일 뿐이며, 합격은 판정 기준 충족과 결함 주입 검출로 판정합니다.\n- 모르는 것을 통과로 바꾸지 않고, 확인한 것과 추정한 것을 구분해 기록합니다.",
                  ],
                },
                {
                  head: "상태",
                  body: [
                    "알파 단계입니다.\n구조와 지침, 핵심 도구(입고, 정적 점검, 인벤토리 추출, 어댑터, 구조 관문, 승격)는 동작하며,\n보고서 생성기와 코드 커버리지 측정 등은 진행 중입니다.",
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
