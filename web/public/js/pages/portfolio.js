// portfolio.html 진입점. 포트폴리오 데이터를 불러와 공통 그리기 함수에 넘긴다. (main.js와 같은 방식)
import { portfolioPage } from "../../data/ko/portfolio.js";
import { renderPage } from "../common/render-page.js";
import { renderPrintWidget } from "../common/print-widget.js";
import { watchToc } from "../common/toc.js";

renderPage(document.getElementById("app"), portfolioPage);
renderPrintWidget(document.body);
watchToc(document);
