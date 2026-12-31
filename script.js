(() => {
  const $ = (s) => document.querySelector(s), modal = $("#ageModal"), yes = $("#yesBtn"), no = $("#noBtn");
  if (!modal.hidden) { document.body.style.overflow = "hidden"; yes.focus(); }
  yes.addEventListener("click", () => {
    try { localStorage.setItem("adulto", "si"); } catch (_) {}
    modal.hidden = true;
    document.body.style.overflow = "";
  });
  no.addEventListener("click", () => { location.href = "https://www.google.es"; });
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab") return;
    e.preventDefault();
    (document.activeElement === yes ? no : yes).focus();
  });

  const burger = $("#burger"), nav = $("#nav");
  const menu = (open) => { nav.classList.toggle("open", open); burger.classList.toggle("open", open); burger.setAttribute("aria-expanded", open); };
  burger.addEventListener("click", () => menu(!nav.classList.contains("open")));
  nav.addEventListener("click", () => menu(false));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") menu(false); });

  const box = $("#datos");
  if (!box) return;
  const { m, p } = JSON.parse(box.textContent), c1 = $("#c1"), c2 = $("#c2"), res = $("#res");
  const n = (x) => (x >= 10000 ? String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0") : String(x));
  const el = (t, txt, cls) => { const e = document.createElement(t); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
  const pinta = () => {
    const A = m[c1.value], B = m[c2.value];
    res.replaceChildren();
    if (c1.value === c2.value) { res.append(el("p", "Elige dos modelos distintos.")); return; }
    const t = el("table"), tb = el("tbody"), h = el("tr");
    h.append(el("td"));
    [A, B].forEach((x) => { const th = el("th"), l = el("a", x[0], "lnk"); l.href = x[6]; th.scope = "col"; th.append(l); h.append(th); });
    const th = el("thead"); th.append(h); t.append(th, tb);
    [["Nicotina", 2, " mg/ml"], ["Caladas", 1, ""], ["Líquido", 3, " ml"], ["Batería", 4, " mAh"], ["Sabores", 5, ""]].forEach(([k, i, u]) => {
      const r = el("tr"), rh = el("th", k); rh.scope = "row"; r.append(rh);
      [[A, B], [B, A]].forEach(([x, y]) => {
        const txt = i === 2 && !x[2] ? "Sin nicotina" : !x[i] ? "Sin dato" : n(x[i]) + u.replace(" ", "\u00a0");
        r.append(el("td", txt, i !== 2 && x[i] && y[i] && x[i] > y[i] ? "mx" : ""));
      });
      tb.append(r);
    });
    res.append(t);
    const url = p[c1.value + "-" + c2.value] || p[c2.value + "-" + c1.value];
    if (A[2] !== B[2]) res.append(el("p", "Ojo: no llevan la misma nicotina.", "ojo"));
    if (url) { const l = el("a", "Leer la comparativa completa", "btn"); l.href = url; res.append(l); }
  };
  c1.addEventListener("change", pinta); c2.addEventListener("change", pinta); pinta();
})();
