/* 대추야자나무(성경의 종려나무) 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '종려나무' 와 '대추야자나무' 둘 다 (index.html의 TREES 이름 중 어느 쪽이든 동작)
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   몸통은 높고 가늘게 자라 잎이 위쪽에 모이고, 열매 송이는 잎 아래에 작게 달림
   신구약 전체(1189장)를 모두 읽으면 90% 이후 큰 나무 양옆과 샘가에 어린 종려 세 그루가 돋아 자람(큰 줄기와 겹치지 않게)
     또 오른쪽 땅에서 샘이 솟아 돌로 둘린 못이 생기고 갈대가 자람 - 엘림의 물샘 (출 15:27 "물샘 열 둘과 종려 칠십주가 있는지라")
   큰 줄기의 밑동은 100%까지 옆으로 조금씩 굵어짐
   완성(100%, 모든 목표): 꼭대기 가운데 새 잎 셋이 손에 든 종려 가지처럼 좌우로 흔들림 (계 7:9 "손에 종려 가지를 들고")
     신구약 전체는 어린 종려의 잎도 함께 흔들리고, 샘에서 물이 솟아 물결이 퍼짐. 기기에서 '동작 줄이기'를 켜면 멈춤 */
(function () {




  /* =====================================================================
   ★★★ [도구] ★★★
   도구: 0~1로 자르기(cp), 부드러운 0→1 전환(ss), 숫자를 소수 한 자리로(f1), 색 섞기(mx)·밝게/어둡게(lt), 번호마다 늘 같은 '불규칙' 값(R, rr), 쑥쑥 자라다 쉬는 성장 곡선(spurt)
   ===================================================================== */
  window.TREEFX = window.TREEFX || {};
  const cp = x => Math.max(0, Math.min(1, x)),
    ss = (a, b, x) => {
      const t = cp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    },
    f1 = n => (+n).toFixed(1),
    hx = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16)),
    rgb = a =>
      '#' +
      a
        .map(v =>
          Math.round(Math.max(0, Math.min(255, v)))
            .toString(16)
            .padStart(2, '0')
        )
        .join(''),
    mx = (a, b, t) => {
      const A = hx(a),
        C = hx(b);
      return rgb(A.map((v, i) => v + (C[i] - v) * t));
    },
    lt = (h, k) => rgb(hx(h).map(v => (k >= 0 ? v + (255 - v) * k : v * (1 + k)))),
    ci = (x, y, r, c, st) =>
      '<circle cx="' +
      f1(x) +
      '" cy="' +
      f1(y) +
      '" r="' +
      f1(r) +
      '" fill="' +
      c +
      '"' +
      (st ? ' stroke="' + st + '" stroke-width=".35"' : '') +
      '/>';

  /* 정해진 번호마다 늘 같은 값이 나오는 '불규칙' (기기가 달라도 같은 모양) */
  const R = n => {
      let t = (n + 0x6d2b79f5) | 0;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    rr = (a, b, n) => a + (b - a) * R(n);
  /* 쑥쑥 자라다 쉬다 하는 성장 곡선 (0~1 -> 0~1, 줄어들지 않음) */
  const spurt = (sd, x) => {
    const raw = v => {
      let a = 0,
        w = 0;
      for (let i = 0; i < 6; i++) {
        const c = (i + 0.5 + (R(sd * 31 + i) - 0.5) * 0.9) / 6,
          m = 0.4 + R(sd * 17 + i) * 1.2;
        a += m * ss(c - 0.07, c + 0.07, v);
        w += m;
      }
      return 0.4 * v + (0.6 * a) / w;
    };
    return raw(cp(x)) / raw(1);
  };

  /* ===================== [도구] 끝 ===================== */




  /* =====================================================================
   ★★★ [잎(가지)] ★★★
   잎자루 모양(rach), 잎 한 장(frond), 큰 잎 13장 계획(FR), 밑동 새순(SUCK)
   ===================================================================== */
  const N = 16;
  /* ---- 줄기(잎자루) 모양: 맨 아래에서 시작해 갈수록 바깥쪽으로 휘어짐 ---- */
  function rach(F, len, arch) {
    const xs = [],
      ys = [],
      th = [];
    let x = F.bx,
      y = F.by;
    for (let k = 0; k <= N; k++) {
      const t = k / N,
        a = F.th0 + arch * F.cv * Math.pow(t, 1.25);
      th[k] = a;
      xs[k] = x;
      ys[k] = y;
      const r = (a * Math.PI) / 180,
        dl = len / N;
      x += Math.sin(r) * dl;
      y -= Math.cos(r) * dl;
    }
    return { xs: xs, ys: ys, th: th };
  }
  /* 잎 한 장: 처음엔 좁고 곧은 칼 모양 -> 자라면서 깃털처럼 갈라져 펼쳐지고 바깥으로 휘어짐 */
  function frond(F, len, g, col, dcol) {
    if (len < 3) return '';
    const open = ss(0.35, 1, g),
      arch = ss(0.12, 1, g),
      P = rach(F, len, arch);
    let s = '';
    /* 칼 모양 (어린 잎) */
    const bo = 1 - ss(0.2, 0.45, open);
    if (bo > 0.02) {
      const L = [],
        Q = [];
      for (let k = 0; k <= N; k++) {
        const w = ((0.4 + 1.9 * Math.sin(Math.PI * Math.pow(k / N, 0.7))) * (0.8 + 0.4 * (1 - open))) / 2,
          a = (P.th[k] * Math.PI) / 180;
        L.push(f1(P.xs[k] - Math.cos(a) * w) + ' ' + f1(P.ys[k] - Math.sin(a) * w));
        Q.push(f1(P.xs[k] + Math.cos(a) * w) + ' ' + f1(P.ys[k] + Math.sin(a) * w));
      }
      s += '<path d="M' + L.join('L') + 'L' + Q.reverse().join('L') + 'Z" fill="' + col + '" opacity="' + f1(bo) + '"/>';
    }
    /* 깃꼴 (자란 잎) */
    const po = ss(0.2, 0.45, open);
    if (po > 0.02) {
      let rp = 'M' + f1(P.xs[0]) + ' ' + f1(P.ys[0]),
        lf = '';
      for (let k = 1; k <= N; k++) rp += 'L' + f1(P.xs[k]) + ' ' + f1(P.ys[k]);
      const phi = ((6 + 50 * open) * Math.PI) / 180,
        sc = 0.3 + 0.7 * open;
      for (let k = 2; k < N; k++) {
        const t = k / N,
          a = (P.th[k] * Math.PI) / 180,
          ll = F.ll * Math.sin(Math.PI * Math.pow(t, 0.8)) * (0.88 + 0.24 * R(F.sd * 40 + k)) * sc;
        for (let sd = -1; sd <= 1; sd += 2) {
          const b = a + sd * phi;
          lf +=
            'M' + f1(P.xs[k]) + ' ' + f1(P.ys[k]) + 'L' + f1(P.xs[k] + Math.sin(b) * ll) + ' ' + f1(P.ys[k] - Math.cos(b) * ll + ll * 0.28 * open);
        }
      }
      s +=
        '<g opacity="' +
        f1(po) +
        '"><path d="' +
        lf +
        '" stroke="' +
        col +
        '" stroke-width="1.5" stroke-linecap="round" fill="none"/><path d="' +
        rp +
        '" stroke="' +
        dcol +
        '" stroke-width="1.2" stroke-linecap="round" fill="none"/></g>';
    }
    return s;
  }

  /* ---- 잎(가지) 13장의 계획: 각도, 길이, 나오는 때 ---- */
  const FR = [],
    AN = [0, -16, 14, -34, 32, -52, 50, -70, 68, -88, 86, -104, 102];
  AN.forEach((a, i) => {
    const side = a < 0 ? -1 : 1,
      p0 = (i ? 0.1 + i * 0.043 : 0.03) + R(100 + i) * 0.04;
    FR.push({
      th0: a + Math.round((R(110 + i) - 0.5) * 8),
      cv: side * (i ? rr(70, 100, 120 + i) : rr(-14, 14, 120)),
      L: (i ? (Math.abs(a) > 80 ? 40 : 51) : 40) * (0.92 + 0.16 * R(130 + i)),
      ll: (Math.abs(a) > 80 ? 9 : 11) + R(140 + i) * 2.5,
      p0: p0,
      p1: Math.min(0.98, p0 + 0.3 + 0.14 * R(150 + i)),
      sd: 200 + i,
      drop: Math.abs(a) > 80 ? 5 : Math.abs(a) > 40 ? 2.5 : 0,
      bx: 0,
      by: 0,
    });
  });
  /* 밑동의 새순 둘 */
  const SUCK = [
    { x: 84, a: [-26, -6, 16], L: [26, 32, 24], p0: 0.36 },
    { x: 117, a: [-14, 8, 30], L: [24, 30, 26], p0: 0.48 },
  ];

  /* ===================== [잎(가지)] 끝 ===================== */




  /* =====================================================================
   ★★★ [열매 송이] ★★★
   송이 6개, 송이마다 때를 달리해 초록→노랑→주황→적갈색으로 익음
   ===================================================================== */
  /* ---- 열매 송이 6개 ---- */
  const DC = [
    [2, -1.6],
    [3, -0.8],
    [4, 0],
    [5, 0],
    [5, 0],
    [4, 0],
    [3, 0],
    [2, 0],
  ]; /* 줄마다 열매 수 */
  const BU = [];
  [
    [-50, 26, -6, 3],
    [-26, 22, -3, 6],
    [-8, 28, -1.5, 4],
    [10, 24, 1.5, 7],
    [30, 27, 3, 3],
    [52, 22, 6, 5],
  ].forEach((a, j) => {
    BU.push({
      side: a[0] < 0 ? -1 : 1,
      ang: a[0],
      len: a[1],
      sc: 0.6 + 0.18 * R(320 + j),
      tb: 0.5 + 0.28 * R(330 + j),
      e: 0.9 + 0.095 * R(340 + j),
      fin: 0.6 + 0.38 * R(350 + j),
      sd: 360 + j,
      ox: a[2],
      oy: a[3],
    });
  });
  const DCOL = [
    [0, '#8DB548'],
    [0.25, '#D9C24A'],
    [0.5, '#F29A2E'],
    [0.75, '#C94A2B'],
    [1, '#7B4322'],
  ];
  const dcolor = v => {
    v = cp(v);
    for (let i = 1; i < DCOL.length; i++) {
      if (v <= DCOL[i][0]) {
        const a = DCOL[i - 1],
          b = DCOL[i];
        return mx(a[1], b[1], (v - a[0]) / (b[0] - a[0]));
      }
    }
    return DCOL[DCOL.length - 1][1];
  };
  function bunch(B, x0, y0, p) {
    const gr = ss(B.tb, B.tb + (B.gs || 0.12), p);
    if (gr < 0.04) return '';
    const rp = ss(B.tb + (B.rs || 0.1), B.e, p) * B.fin,
      a = (B.ang * Math.PI) / 180,
      s = B.sc * gr;
    /* 줄기: 위에서 아래로 늘어짐 */
    const ex = x0 + Math.sin(a) * B.len * 0.8 * s,
      ey = y0 + Math.cos(a) * B.len * 0.35 * s + 5 * s;
    let out =
      '<path d="M' +
      f1(x0) +
      ' ' +
      f1(y0) +
      'Q' +
      f1(x0 + Math.sin(a) * B.len * 0.6 * s) +
      ' ' +
      f1(y0 - 1 * s) +
      ' ' +
      f1(ex) +
      ' ' +
      f1(ey) +
      '" stroke="#E0A34A" stroke-width="' +
      f1(1.3 * s + 0.2) +
      '" fill="none" stroke-linecap="round"/>';
    const buckets = {};
    let rowY = ey;
    DC.forEach((row, ri) => {
      const n = row[0] + (row[1] > 0 ? 0 : 0),
        cnt = [2, 3, 4, 5, 5, 4, 3, 2][ri];
      for (let c = 0; c < cnt; c++) {
        const e = B.sd * 100 + ri * 10 + c,
          dx = (c - (cnt - 1) / 2) * 3.1 * s + (R(e) - 0.5) * 0.9 * s,
          dy = ri * 3.4 * s + (R(e + 50) - 0.5) * 0.8 * s,
          v = rp + (R(e + 70) - 0.5) * 0.2,
          col = dcolor(v);
        (buckets[col] = buckets[col] || []).push([ex + dx + Math.sin(a) * ri * 0.6 * s, ey + dy + 1.5 * s, 1.75 * s, 2.35 * s]);
      }
    });
    Object.keys(buckets).forEach(col => {
      out +=
        '<path d="' +
        buckets[col]
          .map(
            d =>
              'M' +
              f1(d[0] - d[2]) +
              ' ' +
              f1(d[1]) +
              'a' +
              f1(d[2]) +
              ' ' +
              f1(d[3]) +
              ' 0 1 0 ' +
              f1(2 * d[2]) +
              ' 0a' +
              f1(d[2]) +
              ' ' +
              f1(d[3]) +
              ' 0 1 0 ' +
              f1(-2 * d[2]) +
              ' 0Z'
          )
          .join('') +
        '" fill="' +
        col +
        '" stroke="' +
        lt(col, -0.3) +
        '" stroke-width=".3"/>';
    });
    return out;
  }

  /* ===================== [열매 송이] 끝 ===================== */




  /* =====================================================================
   ★★★ [몸통] ★★★
   높고 가는 마름모 무늬 줄기. 밑동은 100%까지 옆으로 조금씩 굵어짐(신구약 전체는 조금 더)
   ===================================================================== */
  /* ---- 몸통: 마름모 무늬가 있는 곧은 줄기 ---- */
  const HT = 112; /* 다 자란 몸통 높이 */
  const TXY = d => 100 + 4 * Math.sin(d / 38) * cp(d / 20);
  function trunk(Ht, col, dk, p, tot) {
    if (Ht < 4) return '';
    /* 밑동이 옆으로 점점 굵어짐: 뿌리가 튼튼해질수록 100%까지 계속 퍼짐 */
    const fl = p === undefined ? 0 : 4 * ss(0.28, 0.8, p) + (tot >= 1189 ? 13 : 9) * Math.pow(cp((p - 0.8) / 0.2), 1.2),
      n = Math.max(2, Math.ceil(Ht / 3)),
      L = [],
      Q = [];
    for (let k = 0; k <= n; k++) {
      const d = (Ht * k) / n,
        w = (7.2 + 3.4 * Math.pow(Math.max(0, 1 - d / 14), 2) - (1.2 * d) / HT + fl * Math.pow(Math.max(0, 1 - d / 30), 1.15)) / 2,
        x = TXY(d),
        y = 171 - d;
      L.push(f1(x - w) + ' ' + f1(y));
      Q.push(f1(x + w) + ' ' + f1(y));
    }
    let s = '<path d="M' + L.join('L') + 'L' + Q.reverse().join('L') + 'Z" fill="' + col + '"/>',
      pat = '';
    for (let k = 0; ; k++) {
      const d = 7 + k * 5.6;
      if (d > Ht - 2) break;
      const xs = k % 2 ? [0] : [-2.4, 2.4];
      xs.forEach(dx => {
        pat += 'M' + f1(TXY(d) + dx) + ' ' + f1(171 - d - 2.8) + 'l2.4 2.8l-2.4 2.8l-2.4-2.8Z';
      });
    }
    return s + '<path d="' + pat + '" fill="' + lt(col, 0.14) + '" stroke="' + dk + '" stroke-width=".5" stroke-linejoin="round"/>';
  }

  /* ===================== [몸통] 끝 ===================== */




  /* =====================================================================
   ★★★ [땅속 단면] ★★★
   씨앗에서 흰 싹이 나와 뿌리는 아래로, 싹은 위로. 24~34%에 사라짐
   ===================================================================== */
  /* ---- 땅속 단면: 대추야자 씨(길쭉, 붉은 갈색)에서 흰 싹이 나와 뿌리는 아래로, 싹은 위로 ---- */
  let uid = 0;
  function under(p) {
    const o = 1 - ss(0.24, 0.34, p);
    if (o <= 0.02) return '';
    const u = cp(p / 0.1),
      sd = 1 - ss(0.14, 0.26, p),
      lat = ss(0.1, 0.2, p),
      sw = ss(0, 0.4, u),
      id = 'palS' + ++uid;
    let s =
      '<defs><radialGradient id="' +
      id +
      '"><stop offset="0" stop-color="#A47A52" stop-opacity=".92"/><stop offset=".6" stop-color="#A47A52" stop-opacity=".6"/><stop offset="1" stop-color="#A47A52" stop-opacity="0"/></radialGradient></defs>' +
      '<g opacity="' +
      f1(o) +
      '"><ellipse cx="100" cy="180" rx="30" ry="8.2" fill="url(#' +
      id +
      ')"/>';
    if (sd > 0.02) {
      const k = 0.6 + 0.4 * sd;
      s +=
        '<g opacity="' +
        f1(sd) +
        '" transform="translate(95 181) scale(' +
        f1(k) +
        ')"><ellipse rx="' +
        f1(5.4 + 0.4 * sw) +
        '" ry="' +
        f1(2.3 + 0.3 * sw) +
        '" fill="#B9653A" stroke="#7A3F22" stroke-width=".45"/>' +
        '<path d="M-4.2 .1H4.2" stroke="#7A3F22" stroke-width=".5"/><ellipse cx="-1.4" cy="-.9" rx="2" ry=".6" fill="#E3A47F" opacity=".7"/></g>';
    }
    /* 흰 싹: 씨 오른쪽 끝에서 나와 아래로 굽어 뿌리가 됨 */
    const Lr = 7 * ss(0.12, 0.7, u);
    if (Lr > 0.2)
      s +=
        '<path d="M100.4 181C103 181 104.2 ' +
        f1(181 + Lr * 0.3) +
        ' 102.4 ' +
        f1(181 + Lr * 0.8) +
        '" stroke="#F8F4E8" stroke-width="1.5" stroke-linecap="round" fill="none" transform="translate(-2 0)"/>';
    const hr = ss(0.55, 0.9, u);
    if (hr > 0.05) s += '<path d="M100.6 185.2L98.8 185.8M100.8 186.4L102.5 186.9" stroke="#F8F4E8" stroke-width=".5" opacity="' + f1(hr) + '"/>';
    if (lat > 0.05)
      s +=
        '<path d="M100.5 186L' +
        f1(100.5 - 5 * lat) +
        ' ' +
        f1(186 + 1.6 * lat) +
        'M100.8 186.4L' +
        f1(100.8 + 5.5 * lat) +
        ' ' +
        f1(186.4 + 1.6 * lat) +
        '" stroke="#F8F4E8" stroke-width=".8" stroke-linecap="round" fill="none"/>';
    /* 싹: 위로 */
    const sh = 6.4 * ss(0.3, 0.62, u);
    if (sh > 0.1) s += '<path d="M100.4 180.4V' + f1(180.4 - sh) + '" stroke="#D6EDA8" stroke-width="1.6" stroke-linecap="round"/>';
    return s + '</g>';
  }

  /* ===================== [땅속 단면] 끝 ===================== */




  /* =====================================================================
   ★★★ [신구약 전체 마무리: 어린 종려·엘림의 물샘] ★★★
   큰 나무 양옆과 샘가에 돋는 어린 종려 셋, 출 15:27 엘림의 물샘
   ===================================================================== */
  /* ---- 신구약 전체(1189장)를 모두 읽으면: 큰 나무 양옆과 샘가에 어린 종려 세 그루가 돋아 자람 (출 15:27 "종려 칠십 주")
   큰 나무 줄기와 겹치지 않게 떨어뜨려 심음: 왼쪽 둘(x=62, 43), 샘 뒤 오른쪽 하나(x=129) ---- */
  const XP = [
      { x0: 62, lean: -0.5, Hm: 44, p0: 0.9, sd: 81, L: 30 },
      { x0: 129, lean: 0.4, Hm: 34, p0: 0.915, sd: 82, L: 26 },
      { x0: 43, lean: -0.4, Hm: 24, p0: 0.935, sd: 83, L: 22 },
    ],
    XPA = [
      [0, -22, 22, -48, 48, -76, 76],
      [0, -24, 24, -52, 52, -80],
      [0, -26, 26, -56, 56],
    ],
    xpx = (S, d) => S.x0 + S.lean * S.Hm * 0.5 * (1 - Math.pow(1 - cp(d / S.Hm), 2)) + 1.8 * Math.sin(d / 18) * cp(d / 12);
  function xtrunk(S, Ht, col, dk) {
    if (Ht < 3) return '';
    const n = Math.max(2, Math.ceil(Ht / 3)),
      L = [],
      Q = [];
    for (let k = 0; k <= n; k++) {
      const d = (Ht * k) / n,
        w = (6.4 - (1.6 * d) / S.Hm + 3 * Math.pow(Math.max(0, 1 - d / 10), 2)) / 2,
        x = xpx(S, d),
        y = 172 - d;
      L.push(f1(x - w) + ' ' + f1(y));
      Q.push(f1(x + w) + ' ' + f1(y));
    }
    let pat = '';
    for (let k = 0; ; k++) {
      const d = 6 + k * 5.6;
      if (d > Ht - 2) break;
      (k % 2 ? [0] : [-1.6, 1.6]).forEach(dx => {
        pat += 'M' + f1(xpx(S, d) + dx) + ' ' + f1(172 - d - 2.6) + 'l1.8 2.6l-1.8 2.6l-1.8-2.6Z';
      });
    }
    return (
      '<path d="M' +
      L.join('L') +
      'L' +
      Q.reverse().join('L') +
      'Z" fill="' +
      col +
      '"/><path d="' +
      pat +
      '" fill="' +
      lt(col, 0.14) +
      '" stroke="' +
      dk +
      '" stroke-width=".4" stroke-linejoin="round"/>'
    );
  }
  /* ---- 흔들리는 잎 (완성 때): 잎자루 밑(bx,by)을 축으로 좌우로 흔들림. pmW 큰 잎, pmW2 곁줄기 잎 ---- */
  const WAVE =
    '<style>' +
    '.pmW,.pmW2{transform-box:view-box}' +
    '.pmW{animation:pmWave 1.5s ease-in-out infinite alternate}' +
    '.pmW2{animation:pmWave2 1.9s ease-in-out infinite alternate}' +
    '@keyframes pmWave{from{transform:rotate(-7deg)}to{transform:rotate(7deg)}}' +
    '@keyframes pmWave2{from{transform:rotate(-4deg)}to{transform:rotate(4deg)}}' +
    '@media (prefers-reduced-motion:reduce){.pmW,.pmW2{animation:none!important}}' +
    '</style>';
  /* 잎 하나(s)를 흔들리는 묶음으로 감쌈. cls = pmW/pmW2, x,y = 흔들리는 축(잎자루 밑), dl = 시작 박자(초) */
  const waveG = (s, cls, x, y, dl) =>
    '<g class="' + cls + '" style="transform-origin:' + f1(x) + 'px ' + f1(y) + 'px;animation-delay:-' + f1(dl) + 's">' + s + '</g>';
  function xpalms(p, lc, dk, bark, bdk, done) {
    let h = '';
    [2, 0, 1].forEach(ti => {
      const S = XP[ti];
      if (p <= S.p0) return;
      const q = cp((p - S.p0) / (1 - S.p0)),
        Ht = S.Hm * (0.1 + 0.9 * spurt(S.sd, q)),
        xt = xpx(S, Ht),
        yt = 172 - Ht;
      h += xtrunk(S, Ht, bark, bdk);
      XPA[ti].forEach((a, i) => {
        const gi = cp((q - 0.12 - 0.05 * i) / 0.6),
          len = S.L * Math.pow(spurt(S.sd + i + 1, gi), 0.9);
        if (len < 3) return;
        const F = {
            bx: xt + (a < 0 ? -0.5 : 0.5),
            by: yt,
            th0: a,
            cv: (a < 0 ? -1 : 1) * rr(60, 90, S.sd * 7 + i),
            ll: 7 + R(S.sd * 5 + i) * 2,
            sd: S.sd * 10 + i,
          },
          col = mx('#A8D25C', lc, 0.6);
        const fs = frond(F, len, Math.max(gi, 0.15), i % 2 ? col : lt(col, -0.08), dk);
        h += done ? waveG(fs, 'pmW2', F.bx, F.by, ti * 0.7 + i * 0.45) : fs;
      });
      /* 새 나무에도 새 열매 송이가 열려 익음 */
      h += bunch(
        {
          side: ti % 2 ? 1 : -1,
          ang: (ti % 2 ? 1 : -1) * 22,
          len: 18,
          sc: [0.42, 0.36, 0.3][ti],
          tb: S.p0 + 0.005,
          e: 0.995,
          fin: 0.9,
          gs: 0.07,
          rs: 0.05,
          sd: 370 + ti,
          ox: 0,
          oy: 1,
        },
        xt,
        yt + 1,
        p
      );
    });
    return h;
  }

  /* ---- 엘림의 물샘 (신구약 전체 90% 이후, 출 15:27 "물샘 열 둘과 종려 칠십 주"): 오른쪽 땅에서 샘이 솟아 돌 둘레의 못이 됨. g = 0~1
   뒤쪽 돌 -> 물 -> 솟는 물(가운데 볼록한 물 + 물방울) -> 물결 -> 앞쪽 돌 -> 갈대·풀 순서로 그림
   done(완성)이면 물결이 퍼지고 물방울이 통통 튀어 오름. 기기에서 '동작 줄이기'를 켜면 멈춤 ---- */
  const SPW =
    '<style>' +
    '.pmR,.pmD{transform-box:view-box}' +
    '.pmR{animation:pmRip 2.6s ease-out infinite}' +
    '.pmD{animation:pmDrop .9s ease-in-out infinite alternate}' +
    '@keyframes pmRip{from{transform:scale(.25);opacity:.9}to{transform:scale(1);opacity:0}}' +
    '@keyframes pmDrop{from{transform:translateY(0)}to{transform:translateY(-1.4px)}}' +
    '@media (prefers-reduced-motion:reduce){.pmR,.pmD{animation:none!important}}' +
    '</style>';
  function spring(g, p, done) {
    if (g < 0.03) return '';
    const cx = 152,
      cy = 178,
      rx = 21 * g,
      ry = 5 * g;
    let back = '',
      front = '';
    /* 둘레 돌 14개: 못이 커지며 하나씩 놓임. 뒤쪽(위) 돌은 작고 어둡게, 앞쪽(아래) 돌은 크고 밝게 */
    for (let i = 0; i < 14; i++) {
      const k = ss(i * 0.05, i * 0.05 + 0.3, g);
      if (k < 0.05) continue;
      const t = (i / 14) * Math.PI * 2 + 0.2,
        sn = Math.sin(t),
        x = cx + (rx + 1.6) * Math.cos(t),
        y = cy + (ry + 1.1) * sn,
        sz = (0.85 + 0.3 * R(600 + i)) * (sn > 0 ? 1.15 : 0.9) * k,
        c = sn > 0 ? (i % 2 ? '#C3B8A2' : '#B2A68E') : i % 2 ? '#A89C84' : '#978B74';
      const st =
        '<ellipse cx="' +
        f1(x) +
        '" cy="' +
        f1(y) +
        '" rx="' +
        f1(2.8 * sz) +
        '" ry="' +
        f1(1.6 * sz) +
        '" fill="' +
        c +
        '" stroke="#7C715E" stroke-width=".35"/>' +
        (sn > 0
          ? '<ellipse cx="' +
            f1(x - 0.6 * sz) +
            '" cy="' +
            f1(y - 0.5 * sz) +
            '" rx="' +
            f1(1.1 * sz) +
            '" ry="' +
            f1(0.45 * sz) +
            '" fill="#fff" opacity=".35"/>'
          : '');
      if (sn > 0) front += st;
      else back += st;
    }
    /* 물: 가장자리는 짙고 가운데는 밝게, 하늘이 비친 띠 */
    let w =
      '<ellipse cx="' +
      cx +
      '" cy="' +
      cy +
      '" rx="' +
      f1(rx) +
      '" ry="' +
      f1(ry) +
      '" fill="#5D9DBA" stroke="#467E98" stroke-width=".4"/>' +
      '<ellipse cx="' +
      f1(cx - 0.6) +
      '" cy="' +
      f1(cy - 0.3 * g) +
      '" rx="' +
      f1(rx * 0.8) +
      '" ry="' +
      f1(ry * 0.62) +
      '" fill="#86BFD6"/>' +
      '<path d="M' +
      f1(cx - rx * 0.55) +
      ' ' +
      f1(cy - ry * 0.25) +
      'Q' +
      f1(cx - rx * 0.1) +
      ' ' +
      f1(cy - ry * 0.5) +
      ' ' +
      f1(cx + rx * 0.35) +
      ' ' +
      f1(cy - ry * 0.3) +
      '" stroke="#D8EEF6" stroke-width=".7" stroke-linecap="round" fill="none" opacity=".8"/>';
    /* 솟는 물: 바닥에서 물이 솟아 가운데가 살짝 볼록하고, 물방울이 튀어 오름 */
    const k = ss(0.35, 1, g);
    if (k > 0.05) {
      const sx = cx + 3,
        sy = cy - 0.2;
      w +=
        '<ellipse cx="' +
        f1(sx) +
        '" cy="' +
        f1(sy) +
        '" rx="' +
        f1(3.6 * k) +
        '" ry="' +
        f1(1.3 * k) +
        '" fill="#C8E7F2"/>' +
        '<path d="M' +
        f1(sx - 2.2 * k) +
        ' ' +
        f1(sy) +
        'Q' +
        f1(sx) +
        ' ' +
        f1(sy - 3.4 * k) +
        ' ' +
        f1(sx + 2.2 * k) +
        ' ' +
        f1(sy) +
        'Z" fill="#E8F6FB"/>';
      const dr = [
        [-1.8, -3.4, 0.55, 0],
        [0.3, -4.8, 0.7, 0.3],
        [2, -3.2, 0.5, 0.55],
        [-0.6, -6, 0.4, 0.75],
      ]
        .map(([dx, dy, r, dl]) => {
          const c =
            '<circle cx="' +
            f1(sx + dx * k) +
            '" cy="' +
            f1(sy + dy * k) +
            '" r="' +
            f1(r * k) +
            '" fill="#E8F6FB" stroke="#9CCADB" stroke-width=".15"/>';
          return done ? '<g class="pmD" style="animation-delay:-' + dl + 's">' + c + '</g>' : c;
        })
        .join('');
      w += dr;
      /* 물결: 완성이면 솟는 자리에서 동그랗게 퍼져 나감 */
      [
        [0, 6.5, 1.6],
        [1.3, 10, 2.4],
      ].forEach(([dl, a, b]) => {
        const ring =
          '<ellipse cx="' +
          f1(sx) +
          '" cy="' +
          f1(sy + 0.2) +
          '" rx="' +
          f1(a * k) +
          '" ry="' +
          f1(b * k) +
          '" fill="none" stroke="#E6F4F8" stroke-width=".45"';
        w += done
          ? ring + ' class="pmR" style="transform-origin:' + f1(sx) + 'px ' + f1(sy + 0.2) + 'px;animation-delay:-' + dl + 's"/>'
          : ring + ' opacity=".6"/>';
      });
    }
    /* 못가의 갈대와 풀: 뒤쪽 양 끝에 */
    let rd = '';
    const q = ss(0.5, 1, g);
    if (q > 0.05) {
      [
        [-rx - 1, -1, -1],
        [-rx + 1.4, -2.4, -1],
        [-rx + 3.6, -3.4, 1],
        [rx - 1.4, -2.8, -1],
        [rx + 1.2, -1.2, 1],
        [rx - 4.4, -3.6, 1],
        [rx - 6.6, -4.2, -1],
      ].forEach(([dx, dy, sd], i) => {
        const x = cx + dx,
          y = cy + dy,
          hgt = (9 + 4 * R(620 + i)) * q;
        rd +=
          '<path d="M' +
          f1(x) +
          ' ' +
          f1(y) +
          'q' +
          f1(sd * 0.6) +
          ' -' +
          f1(hgt * 0.6) +
          ' ' +
          f1(sd * 1.4) +
          ' -' +
          f1(hgt) +
          '" stroke="#6E9E4E" stroke-width=".95" stroke-linecap="round" fill="none"/>' +
          (i % 3
            ? ''
            : '<ellipse cx="' +
              f1(x + sd * 1.3) +
              '" cy="' +
              f1(y - hgt + 1.2) +
              '" rx=".9" ry="2" fill="#8A5E3A" transform="rotate(' +
              sd * 12 +
              ' ' +
              f1(x + sd * 1.3) +
              ' ' +
              f1(y - hgt + 1.2) +
              ')"/>') +
          '<path d="M' +
          f1(x + 0.4) +
          ' ' +
          f1(y) +
          'q' +
          f1(-sd * 1.6) +
          ' -' +
          f1(hgt * 0.35) +
          ' ' +
          f1(-sd * 2.8) +
          ' -' +
          f1(hgt * 0.5) +
          '" stroke="#86B85C" stroke-width=".6" stroke-linecap="round" fill="none"/>';
      });
    }
    return rd + back + w + front + (done ? SPW : '');
  }

  /* ===================== [신구약 전체 마무리: 어린 종려·엘림의 물샘] 끝 ===================== */




  /* =====================================================================
   ★★★ [그리기 본체] ★★★
   진행률 p에 맞춰 모든 조각을 순서대로 쌓아 SVG 글자를 만듦
   100%: 새로 난 잎이 손에 든 종려 가지처럼 흔들림(요 12:13)
   ===================================================================== */
  function palmT(T, p, r, tot) {
    const lc = mx('#B4DD6E', T.lc, cp((p - 0.1) / 0.6)),
      dk = lt(lc, -0.25),
      bark = mx('#C9B48A', T.tc, ss(0.2, 0.6, p)),
      bdk = lt(bark, -0.3);
    let h = '';
    const done = r >= tot; /* 완성: 가운데 새 잎이 흔들림 */

    /* 1) 씨앗 (0~9%) : 땅속에서 발아해 첫 잎이 땅 위로 올라옴 */
    if (p < 0.1) {
      const u = cp(p / 0.1),
        Ht = 16 * ss(0.5, 1, u);
      h += under(p);
      if (Ht > 0.5)
        h +=
          '<path d="M100 171V' +
          f1(171 - Ht) +
          '" stroke="#BFE08A" stroke-width="' +
          f1(1.8 + 0.8 * ss(0.5, 1, u)) +
          '" stroke-linecap="round" fill="none"/>';
      return h;
    }

    /* 2) 싹 이후 */
    h += under(p);
    const Ht = p < 0.28 ? 0 : HT * spurt(21, (p - 0.28) / 0.72),
      xt = TXY(Ht),
      yt = 171 - Ht;

    /* 밑동의 새순 (어린 잎 몇 장) */
    SUCK.forEach((S, si) => {
      const g = cp((p - S.p0) / (0.98 - S.p0));
      if (g < 0.04) return;
      S.a.forEach((a, k) => {
        const gk = spurt(40 + si * 5 + k, g),
          Lk = S.L[k] * gk;
        if (Lk > 4)
          h += frond(
            { bx: S.x + (k - 1) * 1.5, by: 169, th0: a, cv: (a < 0 ? -1 : 1) * (18 + 10 * k), L: S.L[k], ll: 6, sd: 50 + si * 5 + k },
            Lk,
            Math.min(gk, 0.6) + 0.1 * g,
            mx('#A8D25C', lc, 0.5),
            dk
          );
      });
    });

    /* 몸통 */
    h += trunk(Ht, bark, bdk, p, tot);

    /* 큰 잎: 바깥쪽부터(뒤) 가운데(앞) 순서로 */
    const order = FR.map((f, i) => i).sort((a, b) => Math.abs(AN[b]) - Math.abs(AN[a]));
    order.forEach(i => {
      const F = FR[i],
        g = cp((p - F.p0) / (F.p1 - F.p0));
      if (p < F.p0 && i > 0) return;
      const sp = spurt(F.sd, g),
        len = i === 0 ? 16 + (F.L - 16) * sp : F.L * Math.pow(sp, 0.9);
      if (len < 3) return;
      const f = Object.assign({}, F, {
        bx: xt + (i ? (AN[i] < 0 ? -1 : 1) * Math.min(1.6, Math.abs(AN[i]) / 40) : 0),
        by: yt - (i ? 1 : 0) + F.drop * ss(0.4, 1, Ht / HT),
      });
      const col = mx('#A8D25C', lc, ss(0, 0.7, g));
      const fs = frond(f, len, Math.max(g, i === 0 ? ss(0.1, 0.6, p) : 0), i % 2 ? col : lt(col, -0.1), dk);
      h += done && i < 3 ? waveG(fs, 'pmW', f.bx, f.by, [0, 0.5, 1.1][i]) : fs;
    });

    /* 열매 송이: 잎 아래에 늘어져 달리고, 송이마다 때를 달리해 익음 */
    BU.forEach(B => {
      h += bunch(B, xt + B.side * B.ox, yt + B.oy, p);
    });

    if (tot >= 1189 && p > 0.9) h += xpalms(p, lc, dk, bark, bdk, done) + spring(ss(0.9, 0.97, p), p, done);
    return h + (done ? WAVE : '');
  }

  /* ===================== [그리기 본체] 끝 ===================== */




  /* =====================================================================
   ★★★ [등록] ★★★
   ns=1: 완성 때 앱의 반짝이(✦)를 생략. 아래 두 이름 모두 이 그림을 씀
   ===================================================================== */
  palmT.ns = 1;
  window.TREEFX['종려나무'] = palmT;
  window.TREEFX['대추야자나무'] = palmT;
  /* ===================== [등록] 끝 ===================== */




})();
