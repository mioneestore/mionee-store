/* =====================================================
   ATUR DI SINI (dipakai semua halaman)
   ===================================================== */
const CFG = {
  WA: "6282147607733",            // nomor WA mionee (format 62..., tanpa + dan spasi)
  IG: "mionee_premiumstore",      // username Instagram
  SHEET_CSV_URL: "https://docs.google.com/spreadsheets/d/1jf9o0upC66nsFFW4eWiJm3UzpzSwHDZ_mgmO-O9EUb4/pub?gid=30&single=true&output=csv", // tab "Pricelist Customer"
  KEY: { order: "#ORDER MIONEE", tanya: "#TANYA MIONEE", garansi: "#GARANSI MIONEE" },
  DRIVE_TESTI: "https://drive.google.com/drive/folders/1NhXhUakUxu9Qwq94D5CCBtiaxo-mXzbR", // folder Google Drive berisi testimoni
  NAMA_LAMA: ["Ruby Premium", "Octha", "Mionely's Cart", "mionee store"], // nama toko dari dulu sampai sekarang (urut)
  PENGUMUMAN: ""                  // isi kalau mau ada pita pengumuman, contoh: "Promo Netflix 1 bulan Rp25.000 sampai Minggu!"
};

/* Testimoni: taruh screenshot di folder "foto-testimoni", lalu tambahkan barisnya di sini.
   Contoh: { img: "foto-testimoni/netflix-1.jpg", app: "Netflix", ket: "Sharing 1 bulan" }, */
const TESTIMONI = [
];

/* ===================================================== */
const MENU = [["/", "Beranda"], ["/pricelist", "Pricelist"], ["/cara-order", "Cara Order"], ["/testimoni", "Testimoni"], ["/garansi", "Garansi"], ["/faq", "FAQ"]];
const rp = n => "Rp" + Math.round(n).toLocaleString("id-ID");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const $ = id => document.getElementById(id);
const wa = t => `https://wa.me/${CFG.WA}?text=${encodeURIComponent(t)}`;
const setLink = (a, ok, t) => { a.href = ok ? wa(t) : "#"; a.setAttribute("aria-disabled", ok ? "false" : "true"); };
const WA_HALO = CFG.KEY.tanya + "\nHalo kak, aku mau tanya: ";
const SHIELD = '<svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2l8 3v6c0 5-3.4 9.4-8 11-4.6-1.6-8-6-8-11V5z"/></svg>';
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };

/* ---------- header & footer ---------- */
(function shell() {
  const here = (location.pathname.replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/$/, "") || "/");
  const h = document.getElementById("hdr");
  if (h) {
    h.className = "top";
    h.innerHTML = `<div class="wrap">
 <a class="brand" href="/"><img src="logo.jpg" alt="Logo mionee"><span><b>mionee</b><small>Premium Store · <span class="est">EST. 2020</span></small></span></a>
 <nav class="nav" id="nav" aria-label="Menu">${MENU.map(([u, t]) => `<a href="${u}"${u === here ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
 <a class="icon" href="/pricelist#struk" aria-label="Keranjang"><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 18a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4zM6.2 6H21l-2 8H7.4L5.2 2H2v2h1.6z"/></svg><span class="cartn" id="cartn" hidden></span></a>
 <button class="icon" id="mode" type="button" aria-label="Ganti mode siang atau malam">
  <svg class="i-moon" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 14.5A8.5 8.5 0 019.5 4a8.5 8.5 0 1010.5 10.5z"/></svg>
  <svg class="i-sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4.5" fill="currentColor"/><g stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M4.9 19.1l1.8-1.8M17.3 6.7l1.8-1.8"/></g></svg>
 </button>
 <button class="icon menu" id="menuBtn" type="button" aria-label="Buka menu" aria-expanded="false" aria-controls="nav"><svg viewBox="0 0 24 24" aria-hidden="true"><path stroke="currentColor" stroke-width="2.4" stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16"/></svg></button>
</div>`;
    h.insertAdjacentHTML("afterend", `<div class="announce" id="announce" role="status" ${CFG.PENGUMUMAN ? "" : "hidden"}>${esc(CFG.PENGUMUMAN)}</div>`);
    $("menuBtn").addEventListener("click", () => { const o = $("nav").classList.toggle("open"); $("menuBtn").setAttribute("aria-expanded", o); });
  }
  const f = document.getElementById("ftr");
  if (f) {
    f.className = "band";
    f.innerHTML = `<div class="wrap"><p><b>mionee</b> &nbsp;Premium Store · <span class="est">EST. 2020</span></p>
 <p>Instagram <a href="https://instagram.com/${CFG.IG}" target="_blank" rel="noopener">@${CFG.IG}</a> · WhatsApp <a href="${wa(WA_HALO)}" target="_blank" rel="noopener">+${CFG.WA}</a></p></div>`;
  }
  document.body.insertAdjacentHTML("beforeend", '<div class="toast" id="toast" role="status"></div>');
  document.querySelectorAll("[data-wa]").forEach(a => { a.href = wa(WA_HALO); a.target = "_blank"; a.rel = "noopener"; });
})();

/* ---------- mode siang/malam ---------- */
(function theme() {
  const root = document.documentElement, meta = document.querySelector("meta[name=theme-color]");
  const paint = () => { if (meta) meta.content = root.dataset.theme === "day" ? "#fff8ec" : "#2b1d14"; };
  const b = $("mode");
  if (b) b.addEventListener("click", () => { root.dataset.theme = root.dataset.theme === "day" ? "night" : "day"; try { localStorage.setItem("mn-theme", root.dataset.theme); } catch (e) {} paint(); });
  paint();
})();

function toast(t) { const e = $("toast"); e.textContent = t; e.classList.add("on"); clearTimeout(e._t); e._t = setTimeout(() => e.classList.remove("on"), 2800); }

/* ---------- keranjang (tersimpan antar halaman) ---------- */
const p2 = n => String(n).padStart(2, "0");
const newKode = () => { const d = new Date(); return "MN-" + p2(d.getDate()) + p2(d.getMonth() + 1) + String(d.getFullYear()).slice(2) + "-" + Math.floor(1000 + Math.random() * 9000); };
const Cart = {
  items: store.get("mn-cart", []),
  kode: store.get("mn-kode", "") || newKode(),
  save() { store.set("mn-cart", this.items); store.set("mn-kode", this.kode); this.badge(); },
  count() { return this.items.reduce((a, c) => a + c.q, 0); },
  total() { return this.items.reduce((a, c) => a + c.q * c.r, 0); },
  add(app, v, r) { const f = this.items.find(c => c.app === app && c.v === v); if (f) f.q++; else this.items.push({ app, v, r, q: 1 }); this.save(); },
  badge() { const n = this.count(), e = $("cartn"); if (e) { e.hidden = !n; e.textContent = n; } }
};
Cart.save();

/* ---------- data pricelist ---------- */
const CAT_ORDER = ["Streaming", "Musik", "AI", "Desain & Editing", "Belajar & Produktivitas"];
const TIPE_ORDER = ["sharing", "private", "individual", "member", "education", "head", "invite", "akun kamu", "akun mionee", "jasa bayar / link"];
const COLS = { label: "label", app: "aplikasi", cat: "kategori", tipe: "tipe", paket: "paket", dur: "durasi", r: "harga", gar: "garansi", stok: "stok", info: "info aplikasi", pinfo: "info paket", warna: "warna" };
function days(d) { d = String(d || "").toLowerCase(); if (d.includes("lifetime")) return 99999; const m = d.match(/(\d+)\s*(hari|day|minggu|bulan|month|tahun|year)/); if (!m) return 0; return +m[1] * ({ hari: 1, day: 1, minggu: 7, bulan: 30, month: 30, tahun: 365, year: 365 }[m[2]]); }
const rank = (arr, v) => { const i = arr.indexOf(v); return i < 0 ? 99 : i; };
/* Info otomatis kalau kolom "Info paket" kosong (berdasarkan Tipe). Tipe yang tidak ada di sini dibiarkan kosong. */
const INFO_TIPE = {
  "sharing": "Akun dipakai bareng, kamu dapat 1 profil sendiri.",
  "private": "Akun penuh khusus buat kamu sendiri.",
  "invite": "Dipasang ke akun milikmu sendiri lewat undangan email.",
  "akun kamu": "Dipasang ke akun milikmu sendiri lewat undangan email.",
  "akun mionee": "Kamu dapat akun dari mionee, tinggal login.",
  "head": "Kamu jadi head (pemilik) paket, bisa invite email lain jadi premium."
};
const vLabel = v => [v.paket, v.dur].filter(Boolean).join(" · ") || v.tipe || "Paket";
const vName = v => [v.tipe, v.paket, v.dur].filter(Boolean).join(", ");
function group(DATA) {
  const head = DATA[0].map(h => String(h).trim().toLowerCase()), ix = {};
  for (const k in COLS) ix[k] = head.findIndex(h => h.startsWith(COLS[k]));
  const g = (row, k) => ix[k] < 0 ? "" : String(row[ix[k]] ?? "").trim();
  const m = new Map(); let n = 0;
  DATA.slice(1).forEach(row => {
    const app = g(row, "app"), r = +g(row, "r").replace(/[^\d]/g, "") || 0; if (!app || !r) return;
    if (!m.has(app)) m.set(app, { app, cat: g(row, "cat") || "Lainnya", color: "", info: "", label: "", vars: [] });
    const p = m.get(app); if (!p.label && g(row, "label")) p.label = g(row, "label"); if (!p.color && g(row, "warna")) p.color = g(row, "warna"); if (!p.info && g(row, "info")) p.info = g(row, "info");
    p.vars.push({ tipe: g(row, "tipe"), paket: g(row, "paket"), dur: g(row, "dur"), r, gar: g(row, "gar"), pinfo: g(row, "pinfo") || INFO_TIPE[g(row, "tipe").toLowerCase()] || "", ok: g(row, "stok").toLowerCase() !== "kosong", n: n++ });
  });
  const products = [...m.values()];
  products.forEach(p => {
    const pk = {}; p.vars.forEach(v => { const k = v.tipe + "|" + v.paket; if (!(k in pk)) pk[k] = v.n; });
    p.vars.sort((a, b) => rank(TIPE_ORDER, a.tipe.toLowerCase()) - rank(TIPE_ORDER, b.tipe.toLowerCase()) || a.tipe.localeCompare(b.tipe) || pk[a.tipe + "|" + a.paket] - pk[b.tipe + "|" + b.paket] || days(a.dur) - days(b.dur) || a.r - b.r);
    const ok = p.vars.filter(v => v.ok); p.min = Math.min(...(ok.length ? ok : p.vars).map(v => v.r)); p.color = p.color || "#ac8661";
  });
  products.sort((a, b) => rank(CAT_ORDER, a.cat) - rank(CAT_ORDER, b.cat) || a.cat.localeCompare(b.cat) || a.app.localeCompare(b.app, "id", { sensitivity: "base" }));
  return products;
}
function csvRows(t) {
  const rows = []; let row = [], c = "", q = false; t = t.replace(/^﻿/, "");
  for (let i = 0; i < t.length; i++) {
    const ch = t[i];
    if (q) { if (ch == '"') { if (t[i + 1] == '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch == '"') q = true; else if (ch == ",") { row.push(c); c = ""; } else if (ch == "\n" || ch == "\r") { if (ch == "\r" && t[i + 1] == "\n") i++; row.push(c); rows.push(row); row = []; c = ""; } else c += ch;
  }
  if (c || row.length) { row.push(c); rows.push(row); }
  return rows.map(r => r.map(x => x.trim()));
}
/* cb(products, dariSheet) */
function loadProducts(cb) {
  const fallback = () => cb(group(window.FALLBACK || [[]]), false);
  if (!CFG.SHEET_CSV_URL) return fallback();
  fetch(CFG.SHEET_CSV_URL, { cache: "no-store" }).then(r => { if (!r.ok) throw 0; return r.text(); })
    .then(t => { const d = csvRows(t).filter(r => r.some(Boolean)); if (d.length < 2 || !d[0].join(",").toLowerCase().includes("harga")) throw 0; cb(group(d), true); })
    .catch(fallback);
}
