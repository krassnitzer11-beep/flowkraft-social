// Test-Reel dynamisch A (28.12.2026): Thema Fr 01.01. aus KW 53 (Bäckerei, Bestellungen), Texte wie freigegeben.
// Daniel: „Halte dich am aktuellen Stil, nur mach es viel dynamischer … Elemente von oben, links, rechts, unten … interaktiver.“
// Bestellungen in den Grafiken sind Beispieldaten.
window.REEL = {
  name: 'dyn-a-baeckerei', theme: 'navy',
  build(R) {
    const {box, words, enter, leave, pop, finger, typeText, phone, card, line, okDot, chip, fball, beat, TR, outro, ev, upd, A, ic, GRAD, AMBER, TH, E} = R;

    // ---------- Takt 1: Problem ----------
    const B1 = beat(0, 6.6), n1 = B1.n;
    const t1 = words(n1, [{t: 'Bäckerei:', st: 'ol'}, {t: '\n'}, {t: 'Tortenbestellung im WhatsApp, Backstube weiß', st: 'b'}, {t: 'nichts.', st: 'sc'}], {t0: .3});
    const ph = phone(n1, 600, 800, 380, 760, {time: '18:42', title: 'Kundin', sub: 'WhatsApp'});
    enter(ph.a, .9, 'right', {dist: 600, rot: 10, d: .8});
    const dots = box(ph.sc, 30, 210, 120, 64, `<div class="row" style="gap:10px;justify-content:center;height:100%">${[0, 1, 2].map(() => `<i style="display:block;width:14px;height:14px;border-radius:50%;background:${TH.sub}"></i>`).join('')}</div>`, '', `border-radius:28px 28px 28px 8px;background:${TH.soft}`);
    pop(A(dots), 1.6); A(dots).k_(2.3, {o: 1}).k_(2.4, {o: 0}, 'lin');
    upd(t => [...dots.querySelectorAll('i')].forEach((d, i) => { d.style.transform = `translateY(${(Math.sin(t * 9 - i * .9) * 5).toFixed(1)}px)`; }));
    const msg = box(ph.sc, 30, 210, 290, null, `<div style="font-size:30px;line-height:1.25;color:#eaf0f5">Schokotorte für Samstag, bitte!</div><div style="font-size:20px;color:rgba(234,240,245,.6);text-align:right;margin-top:6px">18:42</div>`, '', `padding:20px 24px;border-radius:28px 28px 28px 8px;background:${GRAD}`);
    pop(A(msg), 2.4, {from: .5});
    const msg2 = box(ph.sc, 30, 380, 260, null, `<div style="font-size:30px;line-height:1.25;color:#eaf0f5">Und 20 Brötchen dazu.</div>`, '', `padding:20px 24px;border-radius:28px 28px 28px 8px;background:${GRAD}`);
    pop(A(msg2), 3.1, {from: .5});
    const bs = card(n1, 80, 860, 440, 580, 'Backstube');
    enter(bs.a, 1.7, 'left', {dist: 650, rot: -8, d: .8});
    for (let i = 0; i < 3; i++) { const r = box(bs.c, 34, 96 + i * 104, 372, 82, `<div style="margin:30px 26px;height:12px;width:${[60, 44, 70][i]}%;border-radius:6px;background:${TH.line}"></div>`, '', `border-radius:18px;background:${TH.soft}`); A(r).k_(2.2 + i * .12, {o: 0, x: -40}).k_(2.6 + i * .12, {o: 1, x: 0}, 'out'); }
    const q = box(bs.c, 160, 420, 120, 120, `<div style="width:120px;height:120px;border-radius:50%;background:#eaf0f5;color:#17324d;font-size:84px;font-weight:700;display:flex;align-items:center;justify-content:center;box-shadow:0 14px 30px rgba(7,18,30,.45)">?</div>`);
    const qa = A(q); pop(qa, 3.9, {d: .6, from: .1}); qa.k_(4.6, {r: 0}).k_(4.75, {r: -12}, 'out').k_(4.9, {r: 10}, 'out').k_(5.05, {r: -6}, 'out').k_(5.2, {r: 0}, 'out');
    ev(3.9, 'buzz', 490);
    // ---------- Takt 2: Folge (Wischen) ----------
    const B2 = beat(6.2, 15.0), n2 = B2.n;
    TR.block(B1, B2, 6.2, 'right'); B1.t1 = 7.1;   // Block fährt von rechts herein
    const s2 = 7.2;
    const t2 = words(n2, [{t: 'Abends schreibst du alles für die Backstube', st: 'b'}, {t: 'ab.', st: 'sc'}], {t0: s2, mode: 'rise'});
    const moon = box(n2, 80, 760, null, null, chip('Abends', {icon: 'moon', size: 30}));
    enter(A(moon), s2 + .5, 'top', {dist: 400, d: .7});
    const notes = [['mail', 'Mail', 'Schokotorte, Samstag', -6], ['chat', 'WhatsApp', 'Brötchen, Freitag', 5], ['mail', 'Mail', 'Kuchen, Sonntag', -3]];
    const na = notes.map(([icn, src, txt, rot], i) => {
      const c = box(n2, 80 + (i % 2) * 26, 880 + i * 170, 420, 140, `<div class="row" style="height:100%;padding:0 26px;gap:20px"><div style="flex:none;width:62px;height:62px;border-radius:18px;background:${GRAD};display:flex;align-items:center;justify-content:center">${ic(icn, 34, '#eaf0f5', 2)}</div><div><div class="lab" style="font-size:20px">${src}</div><div style="font-size:32px;font-weight:700;color:${TH.ink};white-space:nowrap">${txt}</div></div></div>`, 'card');
      const a = A(c); a.k_(0, {r: rot}); enter(a, s2 + .9 + i * .3, ['left', 'bottom', 'left'][i], {dist: 700, rot: rot * 3, d: .75}); a.k_(s2 + 1.65 + i * .3, {r: rot}); return {c, a};
    });
    const list = card(n2, 560, 880, 440, 480, 'Backstuben-Liste');
    enter(list.a, s2 + 1.3, 'right', {dist: 650, d: .8});
    const rowsTxt = ['Schokotorte · Sa', 'Brötchen · Fr', 'Kuchen · So'];
    const tapT = [s2 + 2.5, s2 + 3.7, s2 + 4.9];
    rowsTxt.forEach((tx, i) => {
      const r = box(list.c, 30, 96 + i * 110, 380, 88, '', '', `border-radius:18px;background:${TH.soft};padding:24px 24px;font-size:32px;font-weight:700;color:${TH.ink};white-space:nowrap`);
      typeText(r, tapT[i] + .35, tx, 16);
      na[i].a.k_(tapT[i] + .2, {o: 1, s: 1}).k_(tapT[i] + .6, {o: .45, s: .96}, 'out');
    });
    finger(n2, [{t: tapT[0] - .6, x: 300, y: 950}, {t: tapT[0], x: 300, y: 950, tap: true}, {t: tapT[1], x: 320, y: 1120, tap: true}, {t: tapT[2], x: 300, y: 1290, tap: true, out: tapT[2] + 1.2}]);
    // ---------- Takt 3: Lösung (F-Ball) ----------
    const tb = 14.0, B3 = beat(tb + 1.1, 22.2), n3 = B3.n;
    TR.ball(B2, B3, tb, R.over);
    const s3 = tb + 1.55;
    words(n3, [{t: 'KI liest jede Bestellung und trägt sie', st: 'b'}, {t: 'ein.', st: 'sc'}], {t0: s3});
    const ball = fball(n3, 150); ball.k_(0, {x: 540, y: 860, o: 0}); pop(ball, s3 + .4, {d: .6, from: .2}); ball.k_(s3 + 1, {x: 540, y: 860});
    const srcs = [['mail', 'Bestellung', -700, 0], ['chat', 'Bestellung', 700, 0], ['mail', 'Bestellung', 0, 700]];
    srcs.forEach(([icn, txt, dx, dy], i) => {
      const c = box(n3, 540 - 150, 830, 300, 70, chip(txt, {icon: icn, size: 28}), '', 'display:flex;justify-content:center');
      const a = A(c), t = s3 + .9 + i * .45;
      a.k_(t, {x: dx, y: dy || 0, o: 0, b: 10}, 'lin').k_(t + .15, {o: 1}, 'lin').k_(t + .55, {x: dx * .35, y: (dy || 0) * .35, b: 0}, 'out').k_(t + .95, {x: 0, y: 0, s: .15, o: 0}, 'in');
      ev(t, 'whoosh', 540 + dx / 2, {d: .5});
      ball.k_(t + .95, {s: 1}).k_(t + 1.05, {s: 1.22}, 'out').k_(t + 1.3, {s: 1}, 'out'); ev(t + .95, 'pop');
    });
    const pl = card(n3, 120, 1010, 840, 500, 'Backstuben-Liste');
    enter(pl.a, s3 + 1.3, 'bottom', {dist: 800, d: .8, ease: 'soft'});
    const rows = [['cake', 'Schokotorte', 'Abholung Samstag', okDot(54)], ['cake', 'Brötchen', 'Abholung Freitag', okDot(54)], ['cake', 'Kuchen', 'Abholtag unklar', chip('Du prüfst', {bg: AMBER, size: 24, pad: '10px 20px'})]];
    rows.forEach(([icn, tx, sb, rt], i) => {
      const l = line(pl.c, 30, 96 + i * 128, 780, {icon: icn, text: tx, sub: sb, right: rt, h: 108});
      const t = s3 + 2.6 + i * .7; enter(l.a, t, 'right', {dist: 500, d: .6, blur: 8});
      const r = l.r.querySelector('.rt'); const ra = A(r); ra.k_(0, {s: 0, o: 0}); pop(ra, t + .45); ev(t + .5, i < 2 ? 'coin' : 'tick', 800);
    });
    // ---------- Takt 4: Nutzen (Zoom durch) ----------
    const tp = 21.6, B4 = beat(tp, 29), n4 = B4.n;
    TR.cube(B3, B4, tp, 'x', 1); B3.t1 = tp + 1.05;   // Würfel kippt nach unten
    const s4 = tp + 1.1;
    const t4 = words(n4, [{t: 'Morgens liegt die Liste für die Backstube', st: 'b'}, {t: 'bereit.', st: 'sc'}], {t0: s4, y: 470, size: 116, align: 'center', mode: 'blur', step: .09});
    const sun = box(n4, 470, 1080, 140, 140, `<div style="width:140px;height:140px;border-radius:50%;background:${GRAD};display:flex;align-items:center;justify-content:center;box-shadow:0 0 60px rgba(156,203,240,.45)">${ic('sun', 76, '#eaf0f5', 2)}</div>`);
    const sa = A(sun); sa.k_(s4 + .6, {y: 260, o: 0}, 'lin').k_(s4 + 1.4, {y: 0, o: 1}, 'soft'); ev(s4 + .6, 'whoosh', 540, {d: .7});
    upd(t => { sun.firstChild.style.transform = `rotate(${(t * 12).toFixed(1)}deg)`; });
    const rd = card(n4, 250, 1290, 580, 130, '', 'display:flex;align-items:center;padding:0 34px;gap:22px');
    rd.c.innerHTML = `${ic('list', 44, TH.ink, 2)}<div style="flex:1;font-size:36px;font-weight:700;color:${TH.ink}">Liste Backstube</div><div class="tg" style="width:110px;height:60px;border-radius:30px;background:rgba(140,157,176,.35);position:relative"><i style="position:absolute;left:6px;top:6px;width:48px;height:48px;border-radius:50%;background:#eaf0f5;box-shadow:0 4px 10px rgba(7,18,30,.4)"></i></div>`;
    enter(rd.a, s4 + 1.2, 'bottom', {dist: 500, d: .7});
    const tg = rd.c.querySelector('.tg'), knob = tg.firstChild, tOn = s4 + 2.7;
    upd(t => { const u = E.back(clamp01((t - tOn - .1) / .35)); knob.style.left = (6 + 50 * u) + 'px'; tg.style.background = t > tOn + .1 ? GRAD : 'rgba(140,157,176,.35)'; });
    finger(n4, [{t: tOn - .6, x: 745, y: 1355}, {t: tOn, x: 745, y: 1355, tap: true, out: tOn + .8}]);
    ev(tOn + .2, 'ding', 745);
    // ---------- Schluss ----------
    const tEnd = Math.max(t4.end + t4.read, tOn + 2.2);
    R.setT(tEnd + 2.6);
    B4.t1 = tEnd + .05; leave(B4.a, tEnd - .4, 'top', {d: .45, dist: 300});
    outro(tEnd - .1);
    function clamp01(x) { return Math.max(0, Math.min(1, x)); }
  },
};
