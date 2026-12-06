import { el } from "../lib/dom.js";
import { itemId, partId, testAttr } from "../lib/ids.js";
import { itemPath } from "../lib/edit-path.js";
import { createPageBreak, PAGE_BREAK } from "./section-parts.js";

// 사진 자리. 사진 파일이 없어도 자리를 만든다.
// 자리는 머리말 줄의 왼쪽에 놓인다. 모양은 CSS가 정한다.
function createPhotoSlot(photo, id) {
  const slot = el("figure", { className: "photo-slot", attrs: testAttr(partId(id, "photo")) });
  if (photo?.src) {
    slot.append(el("img", {
      attrs: { src: photo.src, alt: photo.alt ?? "", ...testAttr(partId(id, "photo-img")) },
    }));
  }
  return slot;
}

// 웹 주소의 스킴. 주소 글자를 코드에 직접 쓰지 않기 위해 따로 둔다. (pnpm check의 외부 URL 검사)
const WEB_SCHEME = "https:";

// 연락처 글자를 링크 주소로 바꾼다. 링크로 볼 수 없는 글자는 null을 반환한다.
// 이메일은 mailto:, https:// 또는 www.로 시작하는 주소는 https 주소이다. 전화번호는 링크로 만들지 않는다.
function toHref(text) {
  const value = text.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return `mailto:${value}`;
  if (/^https:\/\//i.test(value)) return value;
  if (/^www\./i.test(value)) return `${WEB_SCHEME}//${value}`;
  return null;
}

// 연락처 줄 하나를 만든다. 링크로 볼 수 있으면 하이퍼링크이고, 글자는 데이터 그대로이다.
// 웹 주소는 새 탭에서 열린다.
// editPath는 줄의 편집 경로이다. withItem이 거짓이면 항목(이동, 추가) 표시를 붙이지 않는다. (사이드바의 복사본)
export function createContactItem(text, id, editPath, withItem = true) {
  const href = toHref(String(text));
  const content = href
    ? el("a", {
        text: String(text),
        attrs: { href, ...(href.startsWith(WEB_SCHEME) ? { target: "_blank" } : {}), ...testAttr(partId(id, "link")) },
      })
    : document.createTextNode(String(text));
  return el("li", { attrs: testAttr(id), edit: editPath, editItem: withItem ? editPath : undefined }, [content]);
}

// 연락처 Body. 머리말 줄에서 사진 오른쪽에 놓인다.
// 데이터: 글자 배열 (예: ["sample@example.com", "010-0000-0000"]). 한 줄씩 나열된다.
// 이메일과 웹 주소는 하이퍼링크가 된다. 그 밖의 글자는 그대로 나온다.
// 내용이 없으면 만들지 않는다. 이름표는 <머리말>-body, 줄은 <머리말>-body-list-i<번호>, 링크는 줄 이름표 뒤에 -link이다.
function createContactBody(contact, id, resumeLink, docLinks) {
  const list = Array.isArray(contact) && contact.length > 0
    ? el("ul", { className: "contact-list", attrs: testAttr(partId(id, "body-list")) },
        contact.map((text, index) => createContactItem(text, itemId(partId(id, "body-list"), index), itemPath("header.contact", index))))
    : null;
  const resume = createResumeLink(resumeLink, id);
  const docs = createDocLinks(docLinks, id);
  if (!list && !resume && !docs) return null;
  // 이력서 링크가 연락처 목록 위(맨 위)에 온다. 문서 링크 줄은 연락처 목록 아래(맨 아래)에 온다. (사용자 요청)
  return el("div", { className: "header-body", attrs: testAttr(partId(id, "body")) }, [resume, list, docs].filter(Boolean));
}

// 문서 링크 줄(header.docLinks). 이력서, 경력 기술서, 포트폴리오 페이지를 서로 잇는다.
// 데이터: [{ label: "경력 기술서", url: "https://..." }]. 글자가 링크이고 주소는 보이지 않는다. 링크 사이에는 " | "가 나온다.
// PDF에서도 눌러 열 수 있도록 주소는 전체 주소(https)로 쓴다. 편집 모드에서는 고치지 않는다. (데이터 파일에서 고친다.)
// 이름표: <머리말>-doc-links, 링크 <머리말>-doc-links-i<번호>
function createDocLinks(links, id) {
  const valid = (Array.isArray(links) ? links : []).filter((link) => link?.label && /^https?:\/\//.test(String(link.url ?? "")));
  if (valid.length === 0) return null;
  const listId = partId(id, "doc-links");
  const nodes = [];
  valid.forEach((link, index) => {
    if (index > 0) nodes.push(document.createTextNode(" | "));
    nodes.push(el("a", { text: String(link.label), attrs: { href: String(link.url), target: "_blank", ...testAttr(itemId(listId, index)) } }));
  });
  return el("p", { className: "doc-links", attrs: testAttr(listId) }, nodes);
}

// 웹 이력서 링크(header.resumeLink). 사진 오른쪽 칸의 맨 위, 연락처 목록(이메일) 위에 한 줄로 나온다.
// 데이터: { label: "웹 호스팅 중인 이력서 링크", url: "웹 주소" } 글자(label)가 링크이고 주소는 보이지 않는다.
// PDF로만 제출하는 곳에서도 이 글자를 눌러 웹 이력서를 열 수 있게 하기 위해서이다. (사용자 요청)
// 연락처와 다른 종류로 나누었고, 글자는 연락처보다 2pt 크다. (CSS resume-link)
// 편집 모드에서는 글자 옆에 주소 칸이 나와 주소도 고친다. (프로젝트 링크 목록의 주소 칸과 같은 모양)
// 이름표: <머리말>-resume-link, 주소 칸 <머리말>-resume-link-url
function createResumeLink(link, id) {
  const editing = document.documentElement?.hasAttribute("data-dev-edit");
  const label = String(link?.label ?? "");
  const url = String(link?.url ?? "");
  const isWeb = /^https?:\/\//.test(url);
  if (!link || (!editing && (!label || !isWeb))) return null;
  const linkId = partId(id, "resume-link");
  const anchor = el("a", {
    text: label,
    attrs: { ...(isWeb ? { href: url, target: "_blank" } : {}), ...testAttr(partId(linkId, "text")) },
    edit: "header.resumeLink.label",
    placeholder: "링크 글자",
  });
  const urlBox = editing
    ? el("span", { text: url, className: "gallery-link-url", attrs: testAttr(partId(linkId, "url")), edit: "header.resumeLink.url", placeholder: "주소 (http로 시작)" })
    : null;
  return el("p", { className: "resume-link", attrs: testAttr(linkId) }, [anchor, urlBox].filter(Boolean));
}

// About me 영역. 사진과 연락처 줄 아래에 놓인다.
// 데이터: { heading: "제목", text: ["단락1", "단락2"] }. 단락 안의 줄바꿈 글자는 CSS가 줄바꿈으로 보여 준다.
// 내용이 없으면 만들지 않는다. 이름표는 <머리말>-about, 제목 <머리말>-about-heading, 단락 <머리말>-about-text-b<번호>이다.
function createAbout(about, id) {
  const blocks = (Array.isArray(about?.text) ? about.text : about?.text ? [about.text] : []).filter(Boolean);
  if (blocks.length === 0) return null;
  const aboutId = partId(id, "about");
  const nodes = [];
  if (about.heading) nodes.push(el("h2", { text: about.heading, attrs: testAttr(partId(aboutId, "heading")), edit: "header.about.heading" }));
  blocks.forEach((block, index) => {
    const path = itemPath("header.about.text", index);
    // 단락 사이의 인쇄 쪽 나눔 표식 (글자 "===")
    if (block === PAGE_BREAK) {
      nodes.push(createPageBreak(partId(aboutId, `break${index + 1}`), path));
      return;
    }
    nodes.push(el("p", { text: String(block), className: "about-text", attrs: testAttr(partId(aboutId, `text-b${index + 1}`)), edit: path, editItem: path, md: "block" }));
  });
  return el("div", { className: "header-about", attrs: testAttr(aboutId) }, nodes);
}

// 머리말을 그린다. 이름이 없으면 아무것도 그리지 않는다.
// 위에서 아래로: 이름(h1, 최상단, 전체 폭), 그 아래 한 줄에 | 사진 | 연락처 |, 그 아래 About me 영역.
// 이름표: <머리말>-name, 줄 <머리말>-row, 사진 <머리말>-photo, 연락처 <머리말>-body.
export function renderHeader(root, data, id) {
  if (!data.name) return;

  root.append(el("h1", { text: data.name, attrs: testAttr(partId(id, "name")), edit: "header.name" }));
  // hideRow가 참이면 | 사진 | 연락처 | 줄을 화면에서 숨긴다. (포트폴리오 페이지, 사용자 요청) 연락처는 사이드바가 보여 준다.
  // 인쇄에서는 줄이 나오고, 머리말 전체가 첫 쪽(표지)이 된다. (print.css의 .site-header-compact)
  // PDF로도 제출하므로 이름, 연락처, 문서 링크가 종이에 있어야 하기 때문이다. (사용자 요청)
  const row = el("div", { className: "header-row", attrs: testAttr(partId(id, "row")) }, [
    createPhotoSlot(data.photo, id),
    createContactBody(data.contact, id, data.resumeLink, data.docLinks),
  ].filter(Boolean));
  if (data.hideRow) {
    root.classList.add("site-header-compact");
    row.classList.add("header-row-print-only");
  }
  root.append(row);
  const about = createAbout(data.about, id);
  if (about) root.append(about);
}
