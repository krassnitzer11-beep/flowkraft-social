// Test-Reel dynamisch B (28.12.2026): Thema Di 29.12. aus KW 53 (Reinigungsfirma, Ausfall um 6 Uhr), Texte wie freigegeben.
// Variante mist: Schrift, Outline, Schmuckwort und Icons dunkel (nie Weiß auf Weiß). Personen und Objekte in den Grafiken sind Beispieldaten.
window.REEL = {
  name: 'dyn-b-reinigung', theme: 'mist',
  build(R) {
    const {box, words, enter, leave, pop, finger, counter, phone, card, line, okDot, xDot, chip, fball, beat, TR, outro, ev, upd, A, ic, GRAD, AMBER, TH, E, BLUE} = R;
    const cl = x => Math.max(0, Math.min(1, x));

    // ---------- Takt 1: Problem ----------
    const B1 = beat(0, 6.4), n1 = B1.n;
    const t1 = words(n1, [{t: 'Reinigungsfirma, 6 Uhr:', st: 'ol'}, {t: '\n'}, {t: 'Mitarbeiterin fällt heute', st: 'b'}, {t: 'aus.', st: 'sc'}], {t0: .3});
    const ph = phone(n1, 80, 790, 400, 780, {});
    enter(ph.a, .8, 'bottom', {dist: 900, d: .85, ease: 'soft'});
    const clk = box(ph.sc, 0, 120, 372, null, `<div style="text-align:center;font-size:110px;font-weight:700;color:${TH.ink};letter-spacing:-.02em"><span class="hh">05</span>:<span class="mm">57</span></div><div style="text-align:center;font-size:26px;color:${TH.sub}">Firmenhandy</div>`);
    const mm = clk.querySelector('.mm'), hh = clk.querySelector('.hh');
    upd(t => { const k = Math.floor(cl((t - 1.2) / 1.2) * 3); const m = 57 + k; hh.textContent = m >= 60 ? '06' : '05'; mm.textContent = String(m >= 60 ? m - 60 : m).padStart(2, '0'); });
    [1.6, 2.0, 2.4].forEach(t => ev(t, 'tick', 280, {f: 2400}));
    const sms = box(ph.sc, 18, 330, 336, null, `<div class="row" style="gap:14px"><div style="flex:none;width:50px;height:50px;border-radius:14px;background:${GRAD};display:flex;align-items:center;justify-content:center">${ic('chat', 28, '#eaf0f5', 2.2)}</div><div><div class="lab" style="font-size:18px">SMS · jetzt</div><div style="font-size:30px;font-weight:700;color:${TH.ink}">Fällt heute aus</div></div></div>`, 'card', 'padding:18px 20px;border-radius:24px');
    enter(A(sms), 2.7, 'top', {dist: 380, d: .6}); ev(2.95, 'buzz', 280);
    const plan = card(n1, 530, 800, 470, 380, 'Einsatzplan');
    enter(plan.a, 1.5, 'right', {dist: 700, d: .8});
    const cells = [];
    ['Mo', 'Di', 'Mi', 'Do', 'Fr'].forEach((d, c) => {
      box(plan.c, 40 + c * 80, 82, 64, null, `<div style="text-align:center;font-size:22px;color:${TH.sub}">${d}</div>`);
      for (let r = 0; r < 3; r++) { const on = (c * 3 + r) % 4 === 1; const cell = box(plan.c, 40 + c * 80, 122 + r * 76, 64, 62, '', '', `border-radius:14px;background:${on ? BLUE : 'rgba(23,50,77,.08)'}`); cells.push({cell, on, c, r}); A(cell).k_(1.9 + c * .06 + r * .04, {s: .3, o: 0}).k_(2.25 + c * .06 + r * .04, {s: 1, o: 1}, 'back'); }
    });
    const gap = cells.filter(x => x.c === 2 && x.r < 2);
    upd(t => gap.forEach(x => { const on = t > 3.2; x.cell.style.background = on ? `rgba(224,160,48,${.55 + .45 * Math.abs(Math.sin((t - 3.2) * 3))})` : BLUE; x.cell.style.boxShadow = on ? '0 0 0 3px #E0A030' : 'none'; }));
    ['Büro Huber offen', 'Kanzlei offen'].forEach((tx, i) => {
      const c = box(n1, 560, 1230 + i * 120, null, null, `<div class="chip card" style="font-size:32px;color:${TH.ink};padding:20px 28px;gap:16px;background:#fff"><i style="display:block;width:20px;height:20px;border-radius:50%;background:${AMBER}"></i>${tx}</div>`);
      enter(A(c), 3.6 + i * .35, 'right', {dist: 600, d: .7});
    });
    // ---------- Takt 2: Folge (Blatt von unten) ----------
    const ts = 6.0, B2 = beat(ts, 13.3), n2 = B2.n;
    TR.cube(B1, B2, ts, 'y', 1); B1.t1 = ts + 1.05;   // Würfel dreht zur Seite
    const s2 = ts + 1.1;
    const t2 = words(n2, [{t: 'Du telefonierst herum, bis jemand', st: 'b'}, {t: 'zusagt.', st: 'sc'}], {t0: s2});
    const cnt = box(n2, 88, 640, null, null, `<div class="chip" style="background:rgba(23,50,77,.08);color:${TH.ink};font-size:30px;padding:14px 26px">${ic('phone', 30, TH.ink, 2)}Anrufe <b class="n" style="min-width:24px">0</b></div>`);
    enter(A(cnt), s2 + .6, 'left', {dist: 500, d: .6});
    const list = card(n2, 120, 790, 840, 600, 'Wer kann einspringen?');
    enter(list.a, s2 + .8, 'bottom', {dist: 900, d: .8, ease: 'soft'});
    const people = ['Kollegin aus Team Nord', 'Kollegin aus Team Süd', 'Kollegin aus Team Mitte'];
    const calls = [s2 + 2.0, s2 + 3.1, s2 + 4.2], res = [xDot(54), xDot(54), okDot(54)], resTx = ['keine Antwort', 'besetzt', 'sagt zu'];
    people.forEach((p, i) => {
      const l = line(list.c, 30, 100 + i * 156, 780, {icon: 'user', text: p, sub: '', right: `<div class="call" style="width:66px;height:66px;border-radius:50%;background:${GRAD};display:flex;align-items:center;justify-content:center">${ic('phone', 32, '#eaf0f5', 2.2)}</div>`, h: 132, ink: TH.ink});
      enter(l.a, s2 + 1.1 + i * .2, 'left', {dist: 700, d: .6, blur: 8});
      const sub = l.r.querySelector('.t1').parentNode, st = document.createElement('div'); st.style.cssText = `font-size:26px;color:${TH.sub};height:34px`; sub.appendChild(st);
      const call = l.r.querySelector('.call'), rt = l.r.querySelector('.rt');
      const callHTML = rt.innerHTML;
      upd(t => { const ring = t > calls[i] + .1 && t < calls[i] + .95, done = t >= calls[i] + .95; st.textContent = ring ? 'klingelt …' : done ? resTx[i] : '';
        const want = done ? 'r' : 'c'; if (rt.dataset.s !== want) { rt.innerHTML = done ? res[i] : callHTML; rt.dataset.s = want; }
        const c = rt.querySelector('.call'); if (c) c.style.boxShadow = ring ? `0 0 0 ${(8 + 10 * Math.abs(Math.sin((t - calls[i]) * 8))).toFixed(1)}px rgba(40,120,181,.25)` : 'none'; });
      if (i < 2) ev(calls[i] + .95, 'buzz', 870); else ev(calls[i] + .95, 'ding', 870);
      [0, .3, .6].forEach(d => ev(calls[i] + .2 + d, 'tick', 870, {f: 1400}));
    });
    upd(t => { const k = calls.filter(c => t >= c + .1).length; cnt.querySelector('.n').textContent = k; });
    finger(n2, [{t: calls[0] - .6, x: 878, y: 955}, {t: calls[0], x: 878, y: 955, tap: true}, {t: calls[1], x: 878, y: 1111, tap: true}, {t: calls[2], x: 878, y: 1267, tap: true, out: calls[2] + 1}]);
    // ---------- Takt 3: Lösung (Zoom durch) ----------
    const tp = 12.9, B3 = beat(tp, 19.8), n3 = B3.n;
    TR.block(B2, B3, tp, 'left'); B2.t1 = tp + .9;   // Block fährt von links herein
    const s3 = tp + .95;
    const t3 = words(n3, [{t: 'KI schlägt Ersatz vor, du', st: 'b'}, {t: 'entscheidest.', st: 'sc'}], {t0: s3});
    const flow = [['chat', 'Ausfall', 'left', 180], [null, '', 'scale', 540], ['calendar', 'Einsatzplan', 'right', 900]];
    const fy = 760;
    flow.forEach(([icn, tx, dir, x], i) => {
      if (!icn) { const b = fball(n3, 150); b.k_(0, {x, y: fy + 75}); pop(b, s3 + .9, {d: .6, from: .2}); upd(t => {}); b.bob = {t0: s3 + 1.5, t1: 99, amp: 6, per: 2.4, ph: 0}; return; }
      const c = box(n3, x - 120, fy + 6, 240, null, `<div style="display:flex;flex-direction:column;align-items:center;gap:10px"><div style="width:110px;height:110px;border-radius:30px;background:${GRAD};display:flex;align-items:center;justify-content:center;box-shadow:0 14px 30px rgba(23,50,77,.3)">${ic(icn, 56, '#eaf0f5', 2)}</div><div style="font-size:28px;font-weight:700;color:${TH.ink}">${tx}</div></div>`);
      enter(A(c), s3 + .6 + i * .3, dir, {dist: 600, d: .7});
    });
    [[250, 455], [625, 845]].forEach(([x0, x1], i) => {
      const ln = box(n3, x0, fy + 72, x1 - x0, 6, '', '', `border-radius:3px;background:repeating-linear-gradient(90deg,${BLUE} 0 14px,transparent 14px 26px);transform-origin:0 50%`);
      const a = A(ln); a.k_(s3 + 1.5 + i * .5, {sx: 0}).k_(s3 + 2.0 + i * .5, {sx: 1}, 'io');
      upd(t => { ln.style.backgroundPositionX = `${(t * 60) % 26}px`; });
    });
    const sug = card(n3, 120, 1000, 840, 470, 'Vorschlag');
    enter(sug.a, s3 + 2.4, 'bottom', {dist: 900, d: .8, ease: 'soft'});
    box(sug.c, 34, 84, 772, null, `<div class="row" style="gap:22px"><div style="width:84px;height:84px;border-radius:50%;background:rgba(40,120,181,.12);display:flex;align-items:center;justify-content:center">${ic('user', 46, BLUE, 2)}</div><div><div style="font-size:38px;font-weight:700;color:${TH.ink}">Kollegin aus Team Nord</div><div style="font-size:28px;color:${TH.sub}">frei, in der Nähe · übernimmt Büro Huber</div></div></div>`);
    const btns = box(sug.c, 34, 222, 772, 100, `<div class="row" style="gap:20px;height:100%"><div class="send" style="flex:1;height:96px;border-radius:24px;background:${GRAD};color:#eaf0f5;font-size:36px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:14px">${ic('send', 36, '#eaf0f5', 2.2)}Senden</div><div style="flex:1;height:96px;border-radius:24px;background:rgba(23,50,77,.07);color:${TH.ink};font-size:36px;font-weight:700;display:flex;align-items:center;justify-content:center">Ändern</div></div>`);
    A(btns).k_(s3 + 2.9, {o: 0, y: 30}).k_(s3 + 3.4, {o: 1, y: 0}, 'out');
    const wait = box(sug.c, 34, 352, 772, 70, `<div class="chip" style="background:rgba(224,160,48,.16);color:#8a5a0c;font-size:28px;padding:14px 24px"><i style="display:block;width:16px;height:16px;border-radius:50%;background:${AMBER}"></i>Wartet auf deine Entscheidung</div>`);
    const wa = A(wait); wa.k_(s3 + 3.4, {o: 0, x: -30}).k_(s3 + 3.9, {o: 1, x: 0}, 'out');
    upd(t => { const d = wait.querySelector('i'); if (d) d.style.opacity = (.4 + .6 * Math.abs(Math.sin(t * 3))).toFixed(2); });
    const hv = finger(n3, [{t: s3 + 4.3, x: 380, y: 1272}, {t: s3 + 5.2, x: 420, y: 1268, out: s3 + 6.1}]);
    // ---------- Takt 4: Nutzen (F-Ball) ----------
    const tb = Math.max(t3.end + t3.read, s3 + 6.3), B4 = beat(tb + 1.1, 40), n4 = B4.n;
    B3.t1 = tb + 1.0;
    TR.ball(B3, B4, tb, R.over, {x: -150, y: 1500});
    const s4 = tb + 1.5;
    const t4 = words(n4, [{t: 'Beim ersten Kaffee prüfst du einen', st: 'b'}, {t: 'Vorschlag.', st: 'sc'}], {t0: s4, y: 430, size: 116, align: 'center', mode: 'blur', step: .09});
    const cup = box(n4, 460, 900, 160, 160, `<div style="position:relative;width:160px;height:160px;border-radius:50%;background:rgba(40,120,181,.12);display:flex;align-items:center;justify-content:center">${ic('cup', 84, TH.ink, 1.8)}</div>`);
    enter(A(cup), s4 + .6, 'top', {dist: 500, d: .7});
    const steam = [0, 1, 2].map(i => box(n4, 505 + i * 24, 860, 6, 46, '', '', `border-radius:3px;background:${TH.ink};opacity:.25`));
    upd(t => steam.forEach((s, i) => { const u = ((t * .7 + i * .33) % 1); s.style.opacity = t < s4 + 1.3 ? 0 : (.35 * Math.sin(u * Math.PI)).toFixed(2); s.style.transform = `translateY(${(-40 * u).toFixed(1)}px) scaleY(${(1 - u * .4).toFixed(2)})`; }));
    const mini = card(n4, 160, 1120, 760, 240, '', 'padding:30px 34px');
    mini.c.innerHTML = `<div class="row" style="gap:20px"><div style="width:70px;height:70px;border-radius:50%;background:rgba(40,120,181,.12);display:flex;align-items:center;justify-content:center">${ic('user', 38, BLUE, 2)}</div><div style="font-size:34px;font-weight:700;color:${TH.ink}">Ersatz für Büro Huber</div></div><div class="snd" style="margin-top:26px;height:88px;border-radius:22px;background:${GRAD};color:#eaf0f5;font-size:34px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:14px"></div>`;
    enter(mini.a, s4 + 1.0, 'bottom', {dist: 700, d: .7});
    const snd = mini.c.querySelector('.snd'), tTap = s4 + 2.8;
    upd(t => { snd.innerHTML = t < tTap + .15 ? `${ic('send', 34, '#eaf0f5', 2.2)}Senden` : `${ic('check', 38, '#eaf0f5', 3)}Gesendet`; snd.style.background = GRAD; });
    finger(n4, [{t: tTap - .6, x: 540, y: 1300}, {t: tTap, x: 540, y: 1300, tap: true, out: tTap + .8}]);
    ev(tTap + .2, 'ding', 540);
    // ---------- Schluss ----------
    const tEnd = Math.max(t4.end + t4.read, tTap + 2.4);
    R.setT(tEnd + 2.6); B4.t1 = tEnd + .05; leave(B4.a, tEnd - .4, 'top', {d: .45, dist: 300}); outro(tEnd - .1);
  },
};
