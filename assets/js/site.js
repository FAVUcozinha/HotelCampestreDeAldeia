/* =========================================================
   Hotel Campestre de Aldeia — funcionamento
   1 Utilidades e ícones   2 Montagem do conteúdo   3 Vídeo
   4 Reserva (WhatsApp)    5 Janelas e galeria       6 Navegação
   Textos, fotos e contatos ficam em content.js
   ========================================================= */
"use strict";

/* 1 ---------- utilidades e ícones ---------- */
const C = CONTENT, H = C.hotel;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const get = (o, p) => p.split(".").reduce((a, k) => a?.[k], o);
const ymd = d => new Date(d.getTime() - d.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const addDays = (s, n) => { const d = new Date(s + "T12:00:00"); d.setDate(d.getDate() + n); return ymd(d); };
const TODAY = ymd(new Date());
const br = s => s ? s.split("-").reverse().join("/") : "";
const wday = s => new Date(s + "T12:00:00").toLocaleDateString("pt-BR", { weekday: "short" }).replace(".", "");
const nights = (a, b) => Math.round((new Date(b + "T12:00") - new Date(a + "T12:00")) / 864e5);
const pl = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const who = (ad, ch) => pl(ad, "adulto", "adultos") + (ch ? ` e ${pl(ch, "criança", "crianças")}` : "");
const wa = text => `https://wa.me/${H.whatsapp}?text=${encodeURIComponent(text)}`;
const IMG = n => `assets/img/${n}.jpg`;
const IMG_SM = n => `assets/img/${n}-sm.jpg`;
/* imagem responsiva: versão leve (1200px) no celular e grande (2400px) em telas maiores */
const pic = (n, alt, sizes = "(max-width: 640px) 90vw, 50vw") =>
  `<img src="${IMG_SM(n)}" srcset="${IMG_SM(n)} 1200w, ${IMG(n)} 2400w" sizes="${sizes}" alt="${esc(alt)}" loading="lazy" decoding="async">`;
const TYPES = C.rooms.types;
const typeById = id => TYPES.find(t => t.id === id);

const ico = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  pool: '<path d="M2 19c2 0 2-1.3 4-1.3S8 19 10 19s2-1.3 4-1.3 2 1.3 4 1.3 2-1.3 4-1.3"/><path d="M8 16V5.5a2.5 2.5 0 0 1 5 0M16 16V5.5a2.5 2.5 0 0 0-3-2.4M8 9h8M8 12.5h8"/>',
  carriage: '<circle cx="8" cy="15.5" r="5"/><circle cx="8" cy="15.5" r=".9"/><path d="M8 10.5v10M3 15.5h10M13 15.5h3.5L19.5 7H22"/>',
  bike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6.5l3 7.5M9 9l3.3 7.5H5.5M13.5 5.5H16l-.5 3.5"/>',
  volley: '<circle cx="12" cy="12" r="9"/><path d="M12 3c2.4 2.6 3 5.6 0 9M12 12c3.4.2 6.2 1.6 7.8 4.5M12 12c-1.8 2.9-4.4 4.5-7.8 4.5M3.5 9c3 0 6 1 8.5 3"/>',
  soccer: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l3.6 2.6-1.4 4.3H9.8l-1.4-4.3zM12 7.5V3.2M15.6 10.1l3.9-1.4M14.2 14.4l2.4 3.4M9.8 14.4l-2.4 3.4M8.4 10.1l-3.9-1.4"/>',
  games: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><circle cx="8.5" cy="8.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="8.5" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="8.5" cy="15.5" r=".9" fill="currentColor"/><circle cx="15.5" cy="15.5" r=".9" fill="currentColor"/>',
  paw: '<circle cx="5.8" cy="10.5" r="1.7"/><circle cx="9.4" cy="6.3" r="1.7"/><circle cx="14.6" cy="6.3" r="1.7"/><circle cx="18.2" cy="10.5" r="1.7"/><path d="M12 11.5c-3 0-5.5 3.8-5.5 6 0 1.6 1.3 2.5 2.8 2.5 1 0 1.7-.5 2.7-.5s1.7.5 2.7.5c1.5 0 2.8-.9 2.8-2.5 0-2.2-2.5-6-5.5-6z"/>',
  swing: '<path d="M3 21 6.5 3h11L21 21M9.5 3v11M14.5 3v11M8 14h8"/>',
  trail: '<path d="M2 20 9 9l4 6 3-4 6 9z"/><circle cx="17.5" cy="5" r="2"/>',
  chapel: '<path d="M12 2v4M10 4h4M5 21V11l7-5 7 5v10M3.5 21h17M10 21v-4.5a2 2 0 0 1 4 0V21"/>',
  bar: '<path d="M3.5 4h9L8 10.5V19M5 20h6"/><path d="M17.5 3v18M15.5 3v4.5a2 2 0 0 0 4 0V3"/>',
  rings: '<circle cx="9" cy="14.5" r="5.5"/><circle cx="15" cy="14.5" r="5.5"/><path d="M7.5 9.2 6.5 6h5l-1 3.2"/>',
  hammock: '<path d="M3 4v16M21 4v16M3 8c3 7 15 7 18 0"/><path d="M3 8c3 4.5 15 4.5 18 0"/>',
  parking: '<rect x="3.5" y="3.5" width="17" height="17" rx="3"/><path d="M10 17V7h3.2a3 3 0 0 1 0 6H10"/>',
  /* comodidades */
  varanda: '<path d="M3 21h18M5 21V9h14v12M5 13h14M9 9V3h6v6M9 13v8M15 13v8"/>',
  banheiro: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2"/>',
  ar: '<path d="M12 2v20M4.9 6.5l14.2 11M19.1 6.5 4.9 17.5M9 4l3 2 3-2M9 20l3-2 3 2"/>',
  frigobar: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M6 9h12M9 5v2M9 12v3"/>',
  tv: '<rect x="2" y="5" width="20" height="13" rx="1.5"/><path d="M8 22h8M12 18v4"/>',
  wifi: '<path d="M2 9a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r=".9"/>',
  arrow: '<path d="M4 12h15M13 6l6 6-6 6"/>'
};
const amenIcon = t => ICONS[/varanda/i.test(t) ? "varanda" : /banheiro/i.test(t) ? "banheiro" : /ar-?cond/i.test(t) ? "ar" : /frigobar/i.test(t) ? "frigobar" : /televis|tv/i.test(t) ? "tv" : /wi-?fi/i.test(t) ? "wifi" : "arrow"];
const SOCIAL = {
  Instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  Facebook: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 8h3V4h-3a4 4 0 0 0-4 4v2H7v4h3v8h4v-8h3l1-4h-4V8z"/></svg>',
  WhatsApp: '<svg viewBox="0 0 24 24"><use href="#i-wa"/></svg>'
};

/* 2 ---------- montagem do conteúdo ---------- */
function render() {
  $$("[data-t]").forEach(el => { el.textContent = get(C, el.dataset.t) ?? ""; });
  const infoMsg = wa(`Olá! Gostaria de informações sobre o ${H.name}.`);
  $$(".wa").forEach(a => a.href = infoMsg);
  $$(".mail").forEach(a => a.href = "mailto:" + H.email);

  /* o hotel */
  $("#introText").innerHTML = C.intro.text.map(p => `<p>${esc(p)}</p>`).join("");
  const ii = $("#introImg"); ii.src = IMG_SM(C.intro.image); ii.srcset = `${IMG_SM(C.intro.image)} 1200w, ${IMG(C.intro.image)} 2400w`; ii.sizes = "(max-width: 980px) 92vw, 46vw";
  $("#facts").innerHTML = C.intro.facts.map(f => `<div><dt>${esc(f.value)}</dt><dd>${esc(f.label)}</dd></div>`).join("");

  /* acomodações */
  const R = C.rooms, amenAll = [...R.amenities, "Wi-Fi grátis nas áreas comuns"];
  $("#amen").innerHTML = amenAll.map(a => `<li>${ico(amenIcon(a))}${esc(a)}</li>`).join("");
  $("#rooms").innerHTML = TYPES.map(t => `
    <button class="room rv" data-room="${esc(t.id)}" aria-label="Ver detalhes: ${esc(t.name)}">
      <span class="frame zoom">${pic(t.photos[0].img, t.name, "(max-width: 640px) 80vw, (max-width: 1180px) 46vw, 24vw")}</span>
      <span class="room-b"><h3>${esc(t.name)}</h3><p>${t.maxGuests ? `Até ${pl(t.maxGuests, "hóspede", "hóspedes")} · ` : ""}Varanda e banheiro privativo</p><span class="more">Ver detalhes ${ico(ICONS.arrow)}</span></span>
    </button>`).join("");
  $("#policies").innerHTML = R.policies.map(p => `<div><dt>${esc(p.title)}</dt><dd>${esc(p.text)}</dd></div>`).join("");

  /* lazer */
  $("#icons").innerHTML = C.leisure.items.map(i => `<li>${ico(ICONS[i.icon] || ICONS.arrow)}<span>${esc(i.name)}</span></li>`).join("");
  $("#leisureGallery").innerHTML = C.leisure.gallery.slice(0, 4).map((g, i) =>
    `<figure class="frame zoom" data-gal="leisure" data-i="${i}">${pic(g.img, g.caption, i === 0 ? "(max-width: 640px) 82vw, 50vw" : "(max-width: 640px) 82vw, 25vw")}<figcaption class="cap">${esc(g.caption)}</figcaption></figure>`).join("");

  /* gastronomia */
  C.dining.images.forEach((g, i) => { const el = $("#dine" + i); if (!el) return; el.src = IMG_SM(g.img); el.srcset = `${IMG_SM(g.img)} 1200w, ${IMG(g.img)} 2400w`; el.sizes = "(max-width: 980px) 70vw, 36vw"; el.alt = g.caption; el.parentElement.classList.add("zoom"); });
  $("#dineExtra").innerHTML = C.dining.extra.map(e => `<div><dt>${esc(e.title)}</dt><dd>${esc(e.text)}</dd></div>`).join("");

  /* eventos */
  const area = s => { const n = s.match(/[\d,]+/g)?.map(v => parseFloat(v.replace(",", "."))); return n && n.length >= 2 ? Math.round(n[0] * n[1]) + " m²" : ""; };
  $("#halls").innerHTML = C.events.halls.map(h => `<tr><td>${esc(h.name)}</td><td>${esc(h.size)}</td><td>${area(h.size)}</td></tr>`).join("");
  $("#evGallery").innerHTML = C.events.gallery.map((g, i) => `<figure class="frame zoom" data-gal="events" data-i="${i}">${pic(g.img, g.caption, i ? "(max-width: 980px) 46vw, 28vw" : "(max-width: 980px) 92vw, 56vw")}<figcaption class="cap">${esc(g.caption)}</figcaption></figure>`).join("");
  if (C.events.weddings) $("#evWed").textContent = C.events.weddings;
  $("#evBtn").href = wa(`Olá! Gostaria de um orçamento para evento nos salões de reunião do ${H.name}.`);

  /* localização */
  $("#locText").innerHTML = C.location.text.map(p => `<p>${esc(p)}</p>`).join("");
  $("#dist").innerHTML = C.location.distances.map(d => `<div><dt>${esc(d.value)}</dt><dd>${esc(d.label)}</dd></div>`).join("");
  $("#routeBtn").href = "https://www.google.com/maps/dir/?api=1&destination=" + encodeURIComponent(H.mapsQuery);
  $("#map").src = "https://maps.google.com/maps?q=" + encodeURIComponent(H.mapsQuery) + "&z=13&output=embed";

  /* chamada final e rodapé */
  $("#ctaBg").style.backgroundImage = `url("${IMG(C.leisure.gallery[0].img)}")`;
  $("#social").innerHTML = [["Instagram", H.instagram], ["Facebook", H.facebook], ["WhatsApp", infoMsg]].filter(([, u]) => u)
    .map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${k}">${SOCIAL[k]}</a>`).join("");
  $("#yr").textContent = new Date().getFullYear();
}

/* 3 ---------- vídeo da capa ---------- */
function setupVideo() {
  const v = $("#heroVideo"), media = $(".hero-media"), V = C.hero;
  const mobile = matchMedia("(max-width: 640px)").matches;
  const poster = mobile && V.posterMobile ? V.posterMobile : V.poster;
  media.style.backgroundImage = `url("${poster}")`; v.poster = poster;
  const src = mobile && V.videoMobile ? V.videoMobile : V.video;
  if (!src || matchMedia("(prefers-reduced-motion: reduce)").matches) { v.remove(); return; }
  v.addEventListener("error", () => v.remove(), true);
  v.src = src;
  /* pausa quando a capa sai da tela (economiza bateria e dados) e retoma ao voltar */
  new IntersectionObserver(([e]) => { e.isIntersecting ? v.play().catch(() => {}) : v.pause(); }).observe($(".hero"));
}

/* 4 ---------- reserva (WhatsApp) ---------- */
const MAX_ROOMS = 10, FREE_CAP = 6;
const hour = s => parseInt(s, 10);
const IN_H = hour(H.checkin) || 14, OUT_H = hour(H.checkout) || 12;
let lines = [{ type: "", ad: 2, ch: 0 }];
const capOf = id => typeById(id)?.maxGuests || null;
const opts = (from, to, v) => { let h = ""; for (let n = from; n <= to; n++) h += `<option value="${n}"${n === v ? " selected" : ""}>${n}</option>`; return h; };

function timeSelect(sel, def) {
  let h = `<option value="">Ainda não sei</option>`;
  for (let i = 6; i <= 23; i++) { const v = String(i).padStart(2, "0") + ":00"; h += `<option value="${v}"${i === def ? " selected" : ""}>${v}</option>`; }
  sel.innerHTML = h;
}
function drawLines() {
  $("#lines").innerHTML = lines.map((l, i) => {
    const cap = capOf(l.type), maxAd = cap || FREE_CAP;
    l.ad = Math.min(Math.max(1, l.ad), maxAd);
    const maxCh = cap ? cap - l.ad : FREE_CAP - 1;
    l.ch = Math.min(l.ch, Math.max(0, maxCh));
    return `<div class="line" data-i="${i}">
      <div class="line-h"><span>Quarto ${i + 1}</span>${lines.length > 1 ? `<button type="button" data-rm="${i}">Remover</button>` : ""}</div>
      <div class="g3">
        <label class="f"><span>Acomodação</span><select data-k="type"><option value="">Sem preferência</option>${TYPES.map(t => `<option value="${esc(t.id)}"${t.id === l.type ? " selected" : ""}>${esc(t.name)}</option>`).join("")}</select></label>
        <label class="f"><span>Adultos</span><select data-k="ad">${opts(1, maxAd, l.ad)}</select></label>
        <label class="f"><span>Crianças</span><select data-k="ch"${maxCh < 1 ? " disabled" : ""}>${opts(0, Math.max(0, maxCh), l.ch)}</select></label>
      </div>
      ${cap ? `<p class="capn">Capacidade: até ${pl(cap, "pessoa", "pessoas")}.</p>` : ""}
    </div>`;
  }).join("");
  $("#addLine").disabled = lines.length >= MAX_ROOMS;
  updateSum();
}
function updateSum() {
  const ci = $("#fIn").value, co = $("#fOut").value;
  const ad = lines.reduce((s, l) => s + l.ad, 0), ch = lines.reduce((s, l) => s + l.ch, 0);
  const parts = [];
  if (ci && co && co > ci) parts.push(`${br(ci).slice(0, 5)} a ${br(co).slice(0, 5)} · ${pl(nights(ci, co), "noite", "noites")}`);
  parts.push(pl(lines.length, "quarto", "quartos"), who(ad, ch));
  $("#sum").textContent = parts.join(" · ");
  const it = $("#fInT").value, ot = $("#fOutT").value, w = [];
  if (it && hour(it) < IN_H) w.push(`o check-in padrão é a partir das ${H.checkin}`);
  if (ot && hour(ot) > OUT_H) w.push(`o check-out padrão é até as ${H.checkout}`);
  const hint = $("#tHint");
  hint.textContent = w.length ? `Atenção: ${w.join(" e ")}. Horários diferentes são combinados com a equipe.` : `Check-in a partir das ${H.checkin} · check-out até as ${H.checkout}.`;
  hint.classList.toggle("warn", w.length > 0);
}
function setupBooking() {
  const fIn = $("#fIn"), fOut = $("#fOut"), err = $("#err");
  fIn.min = TODAY; fOut.min = addDays(TODAY, 1);
  timeSelect($("#fInT"), IN_H); timeSelect($("#fOutT"), OUT_H);
  const pairDates = (a, b) => a.addEventListener("change", () => { if (a.value) { b.min = addDays(a.value, 1); if (!b.value || b.value <= a.value) b.value = addDays(a.value, 1); } });
  pairDates(fIn, fOut);
  [fIn, fOut, $("#fInT"), $("#fOutT")].forEach(el => el.addEventListener("change", () => { err.textContent = ""; updateSum(); }));

  $("#lines").addEventListener("change", e => {
    const s = e.target.closest("select[data-k]"); if (!s) return;
    const l = lines[+s.closest("[data-i]").dataset.i]; l[s.dataset.k] = s.dataset.k === "type" ? s.value : +s.value; drawLines();
  });
  $("#lines").addEventListener("click", e => { const b = e.target.closest("[data-rm]"); if (b) { lines.splice(+b.dataset.rm, 1); drawLines(); } });
  $("#addLine").onclick = () => { if (lines.length < MAX_ROOMS) { lines.push({ type: lines.at(-1).type, ad: 2, ch: 0 }); drawLines(); $$(".line").at(-1)?.scrollIntoView({ block: "nearest", behavior: "smooth" }); } };

  $("#bkForm").addEventListener("submit", e => {
    e.preventDefault(); err.className = "err";
    const ci = fIn.value, co = fOut.value, name = $("#fName").value.trim();
    const fail = (m, el) => { err.textContent = m; el?.focus(); };
    if (!ci) return fail("Escolha a data de check-in.", fIn);
    if (ci < TODAY) return fail("A data de check-in já passou.", fIn);
    if (!co || co <= ci) return fail("O check-out precisa ser depois do check-in.", fOut);
    if (!name) return fail("Informe seu nome.", $("#fName"));
    const it = $("#fInT").value, ot = $("#fOutT").value, plan = $("input[name=plan]:checked").value, note = $("#fNote").value.trim();
    const ad = lines.reduce((s, l) => s + l.ad, 0), ch = lines.reduce((s, l) => s + l.ch, 0);
    const tname = id => typeById(id)?.name || "Sem preferência";
    const msg = [
      `Olá! Gostaria de solicitar uma reserva no ${H.name}.`, "",
      `*Check-in:* ${wday(ci)}, ${br(ci)}${it ? ` — chegada prevista às ${it}` : ""}`,
      `*Check-out:* ${wday(co)}, ${br(co)}${ot ? ` — saída prevista às ${ot}` : ""}`,
      `*Estadia:* ${pl(nights(ci, co), "noite", "noites")}`,
      lines.length === 1
        ? `*Quarto:* ${tname(lines[0].type)} — ${who(lines[0].ad, lines[0].ch)}`
        : `*Quartos (${lines.length}):*\n` + lines.map((l, i) => `${i + 1}. ${tname(l.type)} — ${who(l.ad, l.ch)}`).join("\n") + `\n*Total:* ${who(ad, ch)}`,
      `*Diária:* ${plan === "completa" ? "completa (três refeições)" : "com café da manhã"}`,
      `*Nome:* ${name}`,
      note ? `*Observações:* ${note}` : ""
    ].filter((l, i) => l || i === 1).join("\n");
    window.open(wa(msg), "_blank", "noopener");
    err.className = "err ok"; err.textContent = "Abrimos o WhatsApp com sua solicitação. É só enviar a mensagem.";
  });
  drawLines();
}

/* 5 ---------- janelas e galeria ---------- */
let lastFocus = null;
function openDlg(id) {
  lastFocus = document.activeElement; const d = $("#" + id);
  d.classList.add("open"); d.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; closeNav();
  setTimeout(() => (d.querySelector("[data-autofocus]") || d.querySelector("input, select, button.btn"))?.focus({ preventScroll: true }), 350);
}
function closeDlg(d) { d.classList.remove("open"); d.setAttribute("aria-hidden", "true"); if (!$(".dlg.open") && !$(".lb.open") && !$("#bk").classList.contains("open")) document.body.style.overflow = ""; lastFocus?.focus?.({ preventScroll: true }); }
function openBooking(typeId) {
  if (typeId) { if (!lines.length) lines = [{ type: "", ad: 2, ch: 0 }]; lines[0].type = typeId; drawLines(); }
  const room = $("#room"); if (room.classList.contains("open")) closeDlg(room);
  lastFocus = document.activeElement;
  const bk = $("#bk"); bk.classList.add("open"); bk.setAttribute("aria-hidden", "false"); $("#bkBar").setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden"; closeNav(); $("#err").textContent = "";
  setTimeout(() => ($("#fIn").value ? $("#fName") : $("#fIn")).focus({ preventScroll: true }), 450);
}
function closeBooking() {
  const bk = $("#bk"); bk.classList.remove("open"); bk.setAttribute("aria-hidden", "true"); $("#bkBar").setAttribute("aria-expanded", "false");
  if (!$(".dlg.open")) document.body.style.overflow = ""; lastFocus?.focus?.({ preventScroll: true });
}
function openRoom(id) {
  const t = typeById(id); if (!t) return;
  $("#rmTitle").textContent = t.name;
  $("#rmText").textContent = `${t.maxGuests ? `Até ${pl(t.maxGuests, "hóspede", "hóspedes")}. ` : ""}Todos os apartamentos e chalés são climatizados e contam com TV, frigobar, banheiro privativo e varanda. Não há diferença de preço nas diárias dos chalés e dos apartamentos.`;
  $("#rmMedia").innerHTML = t.photos.map((p, i) => `<img src="${IMG(p.img)}" alt="${esc(p.caption)}" data-rmi="${i}">`).join("");
  $("#rmAmen").innerHTML = C.rooms.amenities.map(a => `<li>${ico(amenIcon(a))}${esc(a)}</li>`).join("");
  $("#rmBook").onclick = () => openBooking(t.id);
  $("#rmMedia").onclick = e => { const im = e.target.closest("[data-rmi]"); if (im) openGallery(t.photos, +im.dataset.rmi); };
  openDlg("room");
}
let gal = [], gi = 0;
function openGallery(list, i = 0) { gal = list; gi = i; showG(); const lb = $("#lb"); lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $("#lbX").focus(); }
function showG() { const g = gal[gi]; $("#lbImg").src = IMG(g.img); $("#lbImg").alt = g.caption || ""; $("#lbCap").textContent = gal.length > 1 ? `${g.caption} · ${gi + 1}/${gal.length}` : g.caption; $("#lbP").hidden = $("#lbN").hidden = gal.length < 2; }
function closeG() { const lb = $("#lb"); lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); if (!$(".dlg.open") && !$("#bk").classList.contains("open")) document.body.style.overflow = ""; }
const GAL = { leisure: C.leisure.gallery, events: C.events.gallery, dining: C.dining.images };

/* 6 ---------- navegação ---------- */
function closeNav() { document.body.classList.remove("nav-open"); $("#burger").setAttribute("aria-expanded", "false"); $("#mnav").setAttribute("aria-hidden", "true"); }
function setupUI() {
  $("#burger").onclick = () => { const o = !document.body.classList.contains("nav-open"); document.body.classList.toggle("nav-open", o); $("#burger").setAttribute("aria-expanded", o); $("#mnav").setAttribute("aria-hidden", !o); };
  $$("#mnav a[href^='#']").forEach(a => a.addEventListener("click", closeNav));

  document.addEventListener("click", e => {
    const t = e.target;
    if (t.closest("[data-book]")) { e.preventDefault(); return openBooking(); }
    const room = t.closest("[data-room]"); if (room) return openRoom(room.dataset.room);
    const g = t.closest("[data-gal]"); if (g) return openGallery(GAL[g.dataset.gal], +g.dataset.i);
    const c = t.closest("[data-close]"); if (c) return c.closest(".bk") ? closeBooking() : closeDlg(c.closest(".dlg"));
  });
  $("#bkBar").onclick = () => $("#bk").classList.contains("open") ? closeBooking() : openBooking();
  $("#lbX").onclick = closeG;
  $("#lbP").onclick = () => { gi = (gi - 1 + gal.length) % gal.length; showG(); };
  $("#lbN").onclick = () => { gi = (gi + 1) % gal.length; showG(); };
  $("#lb").addEventListener("click", e => { if (e.target.id === "lb") closeG(); });
  /* deslizar para trocar foto no celular */
  let sx = 0; $("#lb").addEventListener("touchstart", e => sx = e.touches[0].clientX, { passive: true });
  $("#lb").addEventListener("touchend", e => { const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 50 && gal.length > 1) (dx < 0 ? $("#lbN") : $("#lbP")).click(); });
  document.addEventListener("keydown", e => {
    if ($("#lb").classList.contains("open")) { if (e.key === "Escape") closeG(); if (e.key === "ArrowRight") $("#lbN").click(); if (e.key === "ArrowLeft") $("#lbP").click(); return; }
    if (e.key === "Escape") { const d = $(".dlg.open"); if (d) return closeDlg(d); if ($("#bk").classList.contains("open")) return closeBooking(); closeNav(); }
  });

  /* menu marca a seção visível */
  const links = $$(".hdr-nav a");
  const spy = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) links.forEach(l => l.classList.toggle("on", l.hash === "#" + en.target.id)); }), { rootMargin: "-40% 0px -55% 0px" });
  ["hotel", "acomodacoes", "lazer", "gastronomia", "eventos", "localizacao"].forEach(id => spy.observe(document.getElementById(id)));

  /* animação suave de entrada */
  $$(".s-head, .split > *, .facts, .amen, .policies, .icons, .gallery, .ev > *, .cta-in").forEach(el => el.classList.add("rv"));
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: .08, rootMargin: "0px 0px -40px 0px" });
  $$(".rv").forEach(el => io.observe(el));
}

render(); setupVideo(); setupBooking(); setupUI();
