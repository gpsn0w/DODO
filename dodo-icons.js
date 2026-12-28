/* DODO ИКОНИ — цветните емоджита (🎤 📱 🗑 …) се сменят с икони в DODO стил,
   еднакви на Mac, Windows и Linux. Пипа само текста на екрана (не полета за писане,
   не кода): намира емоджито и слага до него <svg> в цвета на текста.
   Новите икони: assets/dodo-icons/icons.json (после: node tools/build-dodo-icons.cjs). */
(function () {
    "use strict";
    const ICONS = {"🎤": "<rect x='9' y='3' width='6' height='11' rx='3'/><path d='M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6'/>", "📱": "<rect x='7' y='2.5' width='10' height='19' rx='2'/><path d='M10.5 18.5h3'/><path d='M7 5.5h10' opacity='.5'/>", "🎵": "<path d='M9 18V5l11-2v13'/><circle cx='6.5' cy='18' r='2.5'/><circle cx='17.5' cy='16' r='2.5'/>", "📖": "<path d='M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z'/><path d='M12 6.5v13'/>", "🗑": "<path d='M4 6.5h16M9.5 6.5V4h5v2.5M6.5 6.5l1 14h9l1-14'/><path d='M10 10v7M14 10v7'/>", "🖱": "<rect x='6.5' y='3' width='11' height='18' rx='5.5'/><path d='M12 3v6.5M6.5 9.5h11' opacity='.6'/><path d='M12 5.5v2'/>", "💿": "<circle cx='12' cy='12' r='9'/><circle cx='12' cy='12' r='2.5'/><path d='M12 3a9 9 0 0 1 9 9' opacity='.5'/>", "🖐": "<path d='M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10.5V4a1.5 1.5 0 0 1 3 0v6.5M14 10.5V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.5 0-4-1.2-5.5-3.2L3.6 15a1.6 1.6 0 0 1 2.4-2.1L8 15'/>", "👁": "<path d='M2 12s3.5-6.5 10-6.5S22 12 22 12s-3.5 6.5-10 6.5S2 12 2 12z'/><circle cx='12' cy='12' r='3'/>", "🌃": "<path d='M19.5 14.5A8 8 0 0 1 9.5 4.5a8 8 0 1 0 10 10z'/><path d='M16 4v3M14.5 5.5h3' opacity='.7'/>", "🔀": "<path d='M3 7h3.5c4.5 0 6.5 10 11 10H21M3 17h3.5c1.7 0 3-1.4 4-3.2M13.5 10.2c1-1.8 2.3-3.2 4-3.2H21'/><path d='M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5'/>", "🍏": "<path d='M12 8c-1.5-1-5.5-1.5-6.5 2.5-.8 3.2.8 7.5 3 9.5 1 .9 2 .8 3.5.2 1.5.6 2.5.7 3.5-.2 1.5-1.4 2.6-3.5 3-5.5-2-1-2.6-3.8-.8-5.6C16 7 13.5 7 12 8z'/><path d='M12 8c0-2 1-3.5 3-4'/>", "🤖": "<rect x='4.5' y='8' width='15' height='11' rx='2.5'/><path d='M12 8V4.5M9 13h.01M15 13h.01M9.5 16h5'/><circle cx='12' cy='3.5' r='1'/>", "🖼": "<rect x='3' y='4.5' width='18' height='15' rx='2'/><circle cx='8.5' cy='9.5' r='1.8'/><path d='M3.5 17l5-5 4 4 3-3 5 5'/>", "☁": "<path d='M7 18.5h10.5a4 4 0 0 0 .5-8 6 6 0 0 0-11.5 1.5A3.3 3.3 0 0 0 7 18.5z'/>", "⚠": "<path d='M12 3.5 2.5 20h19L12 3.5z'/><path d='M12 9.5v5M12 17.3v.2'/>", "📃": "<path d='M6 3h9l3.5 3.5V21H6z'/><path d='M15 3v3.5h3.5M9 11h6M9 14.5h6M9 18h4'/>", "🔊": "<path d='M4 9.5h3.5L12 5.5v13l-4.5-4H4z'/><path d='M15.5 9a4.5 4.5 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11'/>", "⏸": "<path d='M9 5.5v13M15 5.5v13'/>", "⏹": "<rect x='6' y='6' width='12' height='12' rx='1.5'/>", "📶": "<path d='M2.5 9a14 14 0 0 1 19 0M5.5 12.3a9.5 9.5 0 0 1 13 0M8.6 15.5a5 5 0 0 1 6.8 0'/><circle cx='12' cy='19' r='1.2'/>", "🔒": "<rect x='5' y='11' width='14' height='10' rx='2'/><path d='M8 11V7.5a4 4 0 0 1 8 0V11M12 15v2.5'/>", "🔓": "<rect x='5' y='11' width='14' height='10' rx='2'/><path d='M8 11V7.5a4 4 0 0 1 7.6-1.8M12 15v2.5'/>", "🔐": "<rect x='4' y='11' width='11' height='9' rx='2'/><path d='M6.5 11V8a3 3 0 0 1 6 0v3'/><circle cx='18.5' cy='7' r='2'/><path d='M18.5 9v6M18.5 12.5h2'/>", "🎙": "<rect x='9' y='3' width='6' height='11' rx='3'/><path d='M6 11a6 6 0 0 0 12 0M12 17v4M9 21h6'/>", "🌐": "<circle cx='12' cy='12' r='9'/><path d='M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z'/>", "📁": "<path d='M3 7a2 2 0 0 1 2-2h4l2 2.5h8a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z'/>", "📰": "<rect x='3' y='4.5' width='15' height='15' rx='1.5'/><path d='M18 8.5h2.5V18a1.5 1.5 0 0 1-3 0M6.5 8.5h8M6.5 12h8M6.5 15.5h5'/>", "⛅": "<circle cx='9' cy='8.5' r='3.5'/><path d='M9 2.5v1M3 8.5h1M4.8 4.3l.7.7M13.2 4.3l-.7.7'/><path d='M9 20h8.5a3.5 3.5 0 0 0 .4-7 5 5 0 0 0-9.4 1.2A2.9 2.9 0 0 0 9 20z'/>", "✍": "<path d='M4 20l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L8 18.5z'/><path d='M13.5 7l3 3M4 20h16' />", "🛠": "<path d='M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5'/><path d='M14.5 6.5 17 4l3 3-2.5 2.5'/><path d='M4 4l5 5M3.5 6.5l3-3'/>", "⚡": "<path d='M13 2.5 4.5 13.5H11l-1 8 8.5-11H12z'/>", "⏰": "<circle cx='12' cy='13' r='7.5'/><path d='M12 9v4.5l3 2M4 5.5 6.5 3M20 5.5 17.5 3'/>", "📺": "<rect x='3' y='6' width='18' height='12.5' rx='2'/><path d='M8.5 2.5 12 6l3.5-3.5M8 21.5h8'/>", "🔁": "<path d='M4 11V9.5A3.5 3.5 0 0 1 7.5 6H19M16 3l3 3-3 3M20 13v1.5a3.5 3.5 0 0 1-3.5 3.5H5M8 21l-3-3 3-3'/>", "📚": "<rect x='4' y='4' width='4' height='16' rx='1'/><rect x='9' y='4' width='4' height='16' rx='1'/><path d='M14.5 5.2l3.8-1 3.2 15.4-3.8 1z'/>", "🗣": "<circle cx='9' cy='8' r='4'/><path d='M2.5 20.5c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16.5 6.5a3 3 0 0 1 0 4M19 4.5a6 6 0 0 1 0 8'/>", "🛡": "<path d='M12 2.8 4.5 5.5v6c0 4.6 3.2 8.4 7.5 9.7 4.3-1.3 7.5-5.1 7.5-9.7v-6z'/><path d='M8.8 12l2.2 2.2 4.3-4.4'/>", "📷": "<path d='M3.5 8.5a2 2 0 0 1 2-2h2.5l1.5-2h5l1.5 2h2.5a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z'/><circle cx='12' cy='13' r='3.5'/>", "🧾": "<path d='M6 2.5h12V21l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4L6 21z'/><path d='M9 7.5h6M9 11h6M9 14.5h4'/>", "ℹ": "<circle cx='12' cy='12' r='9'/><path d='M12 11v6M12 7.5v.2'/>", "🆓": "<rect x='2.5' y='6' width='19' height='12' rx='2'/><path d='M6 15V9h2.5M6 12h2M11 15V9h1.6a1.6 1.6 0 0 1 0 3.2H11M12.8 12.2 14 15M16.5 9v6M16.5 9h2.5M16.5 12h2M16.5 15h2.5'/>", "🐧": "<path d='M12 2.5c-2.8 0-4.3 2.3-4.3 5 0 1.1-.4 1.9-1.1 2.9C5.4 12 4.3 13.9 4.3 16.2c0 2.9 3.4 4.8 7.7 4.8s7.7-1.9 7.7-4.8c0-2.3-1.1-4.2-2.3-5.8-.7-1-1.1-1.8-1.1-2.9 0-2.7-1.5-5-4.3-5z'/><path d='M9.3 11.3c-1 1.3-1.7 2.8-1.7 4.3 0 2 1.9 3.4 4.4 3.4s4.4-1.4 4.4-3.4c0-1.5-.7-3-1.7-4.3.5-.6.8-1.4.8-2.3 0-1.3-.9-2.3-2-2.3-.6 0-1.1.3-1.5.7-.4-.4-.9-.7-1.5-.7-1.1 0-2 1-2 2.3 0 .9.3 1.7.8 2.3'/><path d='M10.7 8.7h.01M13.3 8.7h.01'/><path d='M10.1 10.4c.6.7 1.2 1 1.9 1s1.3-.3 1.9-1c-.6-.4-1.2-.6-1.9-.6s-1.3.2-1.9.6z' fill='currentColor' fill-opacity='.35'/><path d='M6.4 20.3c-.6.8-.3 1.5.7 1.5h3.3c.7 0 .9-.6.4-1.1M17.6 20.3c.6.8.3 1.5-.7 1.5h-3.3c-.7 0-.9-.6-.4-1.1' fill='currentColor' fill-opacity='.35'/>", "✅": "<rect x='3.5' y='3.5' width='17' height='17' rx='3'/><path d='M8 12.2l2.8 2.8 5.2-5.6'/>", "🔵": "<circle cx='12' cy='12' r='8'/><circle cx='12' cy='12' r='3.5'/>", "🛑": "<path d='M8.2 3h7.6L21 8.2v7.6L15.8 21H8.2L3 15.8V8.2z'/><path d='M8.5 12h7'/>", "💡": "<path d='M9 17.5h6M10 21h4M8.5 14.5a6 6 0 1 1 7 0c-.6.5-1 1.2-1 2v1h-5v-1c0-.8-.4-1.5-1-2z'/>", "🐞": "<rect x='7' y='7.5' width='10' height='13' rx='5'/><path d='M12 7.5v13M9 4.5l1.5 2M15 4.5l-1.5 2M3.5 11h3.5M17 11h3.5M3.5 16h3.5M17 16h3.5'/>"};
    const RE = new RegExp("(" + Object.keys(ICONS).map(c => c.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|") + ")\\uFE0F?", "gu");
    const SKIP = new Set(["SCRIPT", "STYLE", "TEXTAREA", "INPUT", "SELECT", "OPTION", "CODE", "PRE", "WEBVIEW", "IFRAME", "SVG", "CANVAS", "TITLE"]);
    const svg = c => `<svg class="dodo-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[c]}</svg>`;

    function css() {
        if (document.getElementById("dodoIcCss")) return;
        const s = document.createElement("style"); s.id = "dodoIcCss";
        s.textContent = ".dodo-ic{width:1.15em;height:1.15em;vertical-align:-.2em;display:inline-block;flex:none;color:#22c55e}.dodo-ic-wrap{display:contents}";
        (document.head || document.documentElement).appendChild(s);
    }
    function okParent(el) {
        for (let e = el; e && e.nodeType === 1; e = e.parentElement) {
            if (SKIP.has(e.tagName.toUpperCase()) || e.isContentEditable || e.hasAttribute("data-no-dodo-ic")) return false;
        }
        return true;
    }
    function fixText(t) {
        const v = t.nodeValue;
        if (!v || !RE.test(v)) return; RE.lastIndex = 0;
        const p = t.parentElement; if (!p || !okParent(p)) return;
        const span = document.createElement("span"); span.className = "dodo-ic-wrap";
        span.setAttribute("data-emoji", v);   // за четене (aria) — оригиналният текст
        span.innerHTML = v.replace(/[&<>]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c]).replace(RE, (_, c) => svg(c));
        p.replaceChild(span, t);
    }
    function walk(root) {
        if (root.nodeType === 3) return fixText(root);
        if (root.nodeType !== 1 || !okParent(root)) return;
        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [];
        for (let n = w.nextNode(); n; n = w.nextNode()) if (RE.test(n.nodeValue)) { RE.lastIndex = 0; list.push(n); } else RE.lastIndex = 0;
        list.forEach(fixText);
    }
    function start() {
        css(); walk(document.body);
        new MutationObserver(ms => {
            for (const m of ms) {
                if (m.type === "characterData") fixText(m.target);
                else m.addedNodes.forEach(walk);
            }
        }).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
    window.dodoIcon = c => ICONS[c] ? svg(c) : c;
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
