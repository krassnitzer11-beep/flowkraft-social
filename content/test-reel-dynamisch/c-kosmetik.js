// Test-Reel dynamisch C (28.12.2026): Thema Mi 30.12. aus KW 53 (Kosmetikerin, Mailbox), Texte aus dem freigegebenen Karussell,
// für das Reel auf höchstens 8 Wörter pro Takt gekürzt (Takt 3: „Die KI hört ab und schreibt die Eckdaten.“). Namen in den Grafiken sind Beispieldaten.
window.REEL = {
  name: 'dyn-c-kosmetik', theme: 'dark',
  build(R) {
    const {box, words, enter, leave, pop, finger, phone, card, line, okDot, chip, wave, fball, beat, TR, outro, ev, upd, A, ic, GRAD, AMBER, TH, E, BLUE, LIGHT, typeText} = R;
    const cl = x => Math.max(0, Math.min(1, x));
    const vrow = (parent, x, y, w, name, time, seed) => box(parent, x, y, w, 120, `<div class="row" style="height:100%;padding:0 22px;gap:18px"><div class="pl" style="flex:none;width:64px;height:64px;border-radius:50%;background:${GRAD};display:flex;align-items:center;justify-content:center">${ic('play', 30, '#eaf0f5', 2.4)}</div><div style="flex:1;min-width:0"><div style="display:flex;justify-content:space-between;font-size:28px;font-weight:700;color:${TH.ink}"><span>${name}</span><span style="font-weight:400;color:${TH.sub};font-size:24px">${time}</span></div><div style="position:relative;margin-top:8px">${wave(24, 'rgba(156,203,240,.35)', 34, seed)}<div class="pg" style="position:absolute;left:0;top:0;height:100%;width:0;overflow:hidden">${wave(24, LIGHT, 34, seed)}</div></div></div></div>`, '', `border-radius:22px;background:${TH.soft}`);

    // ---------- Takt 1: Problem ----------
    const B1 = beat(0, 7.0), n1 = B1.n;
    const t1 = words(n1, [{t: 'Kosmetikerin behandelt,', st: 'ol'}, {t: '\n'}, {t: 'Kundinnen sprechen auf die', st: 'b'}, {t: 'Mailbox.', st: 'sc'}], {t0: .3});
    const beh = box(n1, 80, 860, null, null, chip('In Behandlung', {icon: 'user', size: 32, bg: 'rgba(234,240,245,.12)'}));
    enter(A(beh), 1.0, 'left', {dist: 600, d: .7});
    const bell = box(n1, 150, 1010, 140, 140, `<div style="width:140px;height:140px;border-radius:50%;background:${TH.soft};display:flex;align-items:center;justify-content:center">${ic('phone', 64, TH.ink, 1.8)}</div>`);
    pop(A(bell), 1.4, {d: .5});
    const rings = [2.0, 2.9, 3.8];
    upd(t => { const k = rings.find(r => t > r && t < r + .6); bell.firstChild.style.transform = k ? `rotate(${(Math.sin((t - k) * 50) * 14).toFixed(1)}deg)` : 'none'; });
    const ph = phone(n1, 560, 790, 420, 800, {time: '11:50', title: 'Mailbox', sub: 'neue Nachrichten'});
    enter(ph.a, .8, 'right', {dist: 700, rot: 8, d: .85});
    const badge = box(ph.sc, 300, 100, 66, 66, `<div style="width:66px;height:66px;border-radius:50%;background:${GRAD};color:#eaf0f5;font-size:34px;font-weight:700;display:flex;align-items:center;justify-content:center" class="bn">0</div>`);
    upd(t => { badge.querySelector('.bn').textContent = rings.filter(r => t > r + .35).length; });
    const ba = A(badge); ba.k_(0, {o: 0}).k_(2.3, {o: 0, s: .2}, 'lin').k_(2.6, {o: 1, s: 1}, 'back');
    rings.forEach((r, i) => { ba.k_(r + .35, {s: 1}).k_(r + .45, {s: 1.3}, 'out').k_(r + .65, {s: 1}, 'out');
      const v = vrow(ph.sc, 18, 200 + i * 136, 356, ['Lisa M.', 'Petra K.', 'Unbekannt'][i], ['10:12', '11:47', '14:30'][i], i + 1);
      enter(A(v), r + .35, 'top', {dist: 400, d: .6, blur: 8}); ev(r + .35, 'pop', 770); ev(r, 'buzz', 220); });
    // ---------- Takt 2: Folge (F-Ball) ----------
    const tb = 6.3, B2 = beat(tb + 1.1, 15.0), n2 = B2.n;
    B1.t1 = tb + 1.0; TR.ball(B1, B2, tb, R.over);
    const s2 = tb + 1.5;
    const t2 = words(n2, [{t: 'Abends hörst du jede Nachricht einzeln', st: 'b'}, {t: 'ab.', st: 'sc'}], {t0: s2, mode: 'drop'});
    const moon = box(n2, 88, 700, null, null, chip('Abends', {icon: 'moon', size: 30}));
    enter(A(moon), s2 + .6, 'top', {dist: 500, d: .7});
    const mb = card(n2, 120, 820, 840, 560, 'Mailbox · 3 Nachrichten');
    enter(mb.a, s2 + .9, 'bottom', {dist: 900, d: .8, ease: 'soft'});
    const plays = [s2 + 2.1, s2 + 3.7, s2 + 5.3];
    plays.forEach((p, i) => {
      const v = vrow(mb.c, 30, 90 + i * 146, 780, ['Lisa M.', 'Petra K.', 'Unbekannt'][i], ['10:12', '11:47', '14:30'][i], i + 1);
      enter(A(v), s2 + 1.2 + i * .15, 'right', {dist: 600, d: .6, blur: 8});
      const pg = v.querySelector('.pg'), pl = v.querySelector('.pl');
      upd(t => { const u = cl((t - p - .15) / 1.35); pg.style.width = (u * 100).toFixed(1) + '%'; pl.innerHTML = t > p + .1 && u < 1 ? ic('<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>', 30, '#eaf0f5', 2.4) : u >= 1 ? ic('check', 32, '#eaf0f5', 3) : ic('play', 30, '#eaf0f5', 2.4); });
    });
    finger(n2, [{t: plays[0] - .6, x: 204, y: 970}, {t: plays[0], x: 204, y: 970, tap: true}, {t: plays[1], x: 204, y: 1116, tap: true}, {t: plays[2], x: 204, y: 1262, tap: true, out: plays[2] + 1.2}]);
    const clk = box(n2, 820, 700, 80, 80, `<div style="width:80px;height:80px;border-radius:50%;border:4px solid ${TH.ink};position:relative;box-sizing:border-box"><i class="h1" style="position:absolute;left:34px;top:8px;width:4px;height:30px;background:${TH.ink};transform-origin:2px 28px;border-radius:2px"></i><i class="h2" style="position:absolute;left:34px;top:16px;width:4px;height:22px;background:${LIGHT};transform-origin:2px 20px;border-radius:2px"></i></div>`);
    enter(A(clk), s2 + .7, 'right', {dist: 500, d: .7});
    upd(t => { clk.querySelector('.h1').style.transform = `rotate(${(t - s2) * 240}deg)`; clk.querySelector('.h2').style.transform = `rotate(${(t - s2) * 20}deg)`; });
    // ---------- Takt 3: Lösung (Blatt von unten) ----------
    const ts = Math.max(t2.end + t2.read, plays[2] + 1.7), B3 = beat(ts, 40), n3 = B3.n;
    B2.t1 = ts + .9; TR.block(B2, B3, ts, 'bottom');   // Block fährt von unten herein
    const s3 = ts + .95;
    const t3 = words(n3, [{t: 'Die KI hört ab und schreibt die', st: 'b'}, {t: 'Eckdaten.', st: 'sc'}], {t0: s3});
    const ball = fball(n3, 150); ball.k_(0, {x: 540, y: 820}); pop(ball, s3 + .7, {d: .6, from: .2});
    [-1, 1, 0].forEach((side, i) => {
      const w = box(n3, 540 - 130, 790, 260, 60, wave(20, LIGHT, 50, i + 1), '', 'display:flex;justify-content:center');
      const a = A(w), t = s3 + 1.1 + i * .4, dx = side * 560, dy = side ? 0 : 520;
      a.k_(t, {x: dx, y: dy, o: 0, b: 8}, 'lin').k_(t + .15, {o: 1}, 'lin').k_(t + .5, {x: dx * .3, y: dy * .3, b: 0}, 'out').k_(t + .85, {x: 0, y: 0, s: .1, o: 0}, 'in');
      ev(t, 'whoosh', 540 + dx / 2, {d: .5}); ball.k_(t + .85, {s: 1}).k_(t + .95, {s: 1.2}, 'out').k_(t + 1.2, {s: 1}, 'out');
    });
    const tab = card(n3, 100, 960, 880, 500, 'Eckdaten');
    enter(tab.a, s3 + 1.4, 'bottom', {dist: 900, d: .8, ease: 'soft'});
    box(tab.c, 34, 80, 812, null, `<div style="display:grid;grid-template-columns:200px 1fr 120px;font-size:22px;letter-spacing:.14em;color:${TH.sub};font-weight:700"><span>NAME</span><span>ANLIEGEN</span><span style="text-align:right">STATUS</span></div>`);
    const data = [['Lisa M.', 'Termin Gesichtspflege', true], ['Petra K.', 'Frage zum Gutschein', true], ['?', 'unklar, selbst anhören', false]];
    data.forEach(([nm, an, ok], i) => {
      const r = box(tab.c, 30, 130 + i * 112, 820, 96, `<div style="display:grid;grid-template-columns:200px 1fr 120px;align-items:center;height:100%;padding:0 20px;font-size:30px;font-weight:700;color:${TH.ink}"><span class="c1"></span><span class="c2" style="font-weight:400"></span><span class="c3" style="display:flex;justify-content:flex-end"></span></div>`, '', `border-radius:18px;background:${ok ? TH.soft : 'rgba(224,160,48,.14)'};${ok ? '' : `box-shadow:inset 0 0 0 2px ${AMBER}`}`);
      const t = s3 + 2.5 + i * 1.0; A(r).k_(t - .2, {o: 0, x: 60}).k_(t + .2, {o: 1, x: 0}, 'out');
      typeText(r.querySelector('.c1'), t, nm, 20, false); typeText(r.querySelector('.c2'), t + .3, an, 28);
      const c3 = r.querySelector('.c3'); c3.innerHTML = ok ? okDot(48) : chip('prüfen', {bg: AMBER, size: 22, pad: '8px 16px'}); const ca = A(c3.firstChild); ca.k_(0, {o: 0}); pop(ca, t + .9); ev(t + .95, ok ? 'coin' : 'tick', 900);
    });
    // ---------- Takt 4: Nutzen (Wischen) ----------
    const tw = Math.max(t3.end + t3.read, s3 + 5.6), B4 = beat(tw + .4, 60), n4 = B4.n;
    B3.t1 = tw + .85; TR.zoomWord(B3, B4, tw, t3.list[t3.list.length - 1].s);   // Zoom ins Schmuckwort „Eckdaten.“
    const s4 = tw + .8;
    const t4 = words(n4, [{t: 'Am Abend wartet eine Rückrufliste, Terminwünsche ganz', st: 'b'}, {t: 'vorne.', st: 'sc'}], {t0: s4});
    const rl = card(n4, 120, 830, 840, 600, 'Rückrufliste');
    enter(rl.a, s4 + .8, 'right', {dist: 900, d: .8});
    const items = [['Petra K.', 'Frage zum Gutschein', false], ['Lisa M.', 'Terminwunsch', true], ['Unbekannt', 'unklar', false], ['Anna S.', 'Terminwunsch', true]];
    const order = [1, 3, 0, 2];   // Terminwünsche nach vorne
    const tSort = s4 + 2.8;
    items.forEach(([nm, an, tw_], i) => {
      const l = line(rl.c, 30, 92 + i * 122, 780, {icon: tw_ ? 'calendar' : 'phone', text: nm, sub: an, h: 108, right: tw_ ? chip('Terminwunsch', {size: 22, pad: '8px 16px'}) : ''});
      enter(l.a, s4 + 1.2 + i * .15, 'left', {dist: 700, d: .6, blur: 8});
      const to = order.indexOf(i), dy = (to - i) * 122;
      l.a.k_(tSort + i * .05, {y: 0}).k_(tSort + .7 + i * .05, {y: dy}, 'xio');
      if (tw_) { l.a.k_(tSort, {s: 1}).k_(tSort + .3, {s: 1.04}, 'out').k_(tSort + .8, {s: 1}, 'out'); l.r.style.boxShadow = 'none';
        upd(t => { l.r.style.boxShadow = t > tSort + .2 ? `inset 0 0 0 2px ${BLUE}` : 'none'; }); }
    });
    ev(tSort, 'whoosh', 540, {d: .7}); ev(tSort + .75, 'coin', 540);
    const tCall = tSort + 1.8;
    finger(n4, [{t: tCall - .6, x: 230, y: 976}, {t: tCall, x: 230, y: 976, tap: true, out: tCall + 1}]);
    ev(tCall + .2, 'ding', 230);
    // ---------- Schluss ----------
    const tEnd = Math.max(t4.end + t4.read, tCall + 2.2);
    R.setT(tEnd + 2.6); B4.t1 = tEnd + .05; leave(B4.a, tEnd - .4, 'top', {d: .45, dist: 300}); outro(tEnd - .1);
  },
};
