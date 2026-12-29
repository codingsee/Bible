/* 감람나무(올리브나무) 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '감람나무' 와 '올리브나무' 둘 다 (index.html의 TREES 이름 중 어느 쪽이든 동작)
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   1~9%: 둔덕 아래 흙 속(단면)에 씨앗이 묻혀 있음. 1% 물을 머금어 부풂 -> 3% 껍질이 갈라지고 뿌리 끝이 나옴
         -> 5% 뿌리가 내리고 고리 모양 싹이 흙 속을 올라감 -> 7% 싹이 둔덕을 뚫고 나옴 -> 9~10% 씨껍질을 벗고 떡잎이 열림
         땅속 단면은 새싹 단계(10~24%) 동안 계속 보이며 곁뿌리가 더 뻗고, 24~32%에 사라짐
   10~30%: 곧은 줄기에 좁고 긴 잎이 마주나기로 한 쌍씩 쌓임 (끝은 작은 새잎, 아래는 큰 잎)
   12~30%: 줄기 꼭대기 마디에서 가운데 순과 곁가지가 차례로 나와 잎이 붙고, 아래쪽 잎부터 떨어짐
   26~66%: 곁가지가 큰 갈래 가지가 되고, 그 끝에서 잎 뭉치 11개가 차례로 가지를 뻗고 잔가지·잎을 채움
           (모든 잎·꽃·열매는 가지 위의 점에서 돋음, 방금 돋은 잎은 연두색)
   58~80%: 잎겨드랑이에 크림색 꽃송이 -> 78% 이후 초록 열매가 맺혀 자주·검보라로 익음
   90% 이후: 줄기에 고목의 옹이 구멍이 생기고, 열매가 하나씩 땅에 떨어짐
   신구약 전체(1189장) 마무리:
     90%부터 밑동 둘레에서 어린 순 다섯이 차례로 돋음 ("네 자식들은 식탁에 둘린 어린 감람나무 같으리로다" 시 128:3)
     95%부터 오른쪽 가지 하나에 접붙인 가지가 자라 열매를 맺음 (끈으로 묶은 자리, 짙고 가는 잎, 롬 11:17)
   신약만·구약만: 마무리 없이 끝남 (90%까지는 목표와 상관없이 같은 그림) */
(function () {




  /* =====================================================================
   ★★★ [도구] ★★★
   도구: 0~1로 자르기(cp), 부드러운 0→1 전환(ss), 숫자를 소수 한 자리로(f1), 색 섞기(mx)·밝게/어둡게(lt), 번호마다 늘 같은 '불규칙' 값(R, rr)
   ===================================================================== */
  window.TREEFX = window.TREEFX || {};
  const cp = x => Math.max(0, Math.min(1, x)),
    ss = (a, b, x) => {
      const t = cp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    },
    f1 = n => {
      let m = Math.round(n * 10);
      if (m === 0) return '0';
      const g = m < 0 ? '-' : '';
      if (m < 0) m = -m;
      const i = (m / 10) | 0,
        d = m - i * 10;
      return g + (i ? i : '') + (d ? '.' + d : i ? '' : '0');
    },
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
    lt = (h, k) => rgb(hx(h).map(v => (k >= 0 ? v + (255 - v) * k : v * (1 + k))));
  const R = n => {
      let t = (n + 0x6d2b79f5) | 0;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    rr = (a, b, n) => a + (b - a) * R(n);
  const D2R = Math.PI / 180;
  const SOIL =
      '<ellipse cx="100" cy="177" rx="86" ry="10" fill="#EBDCC5"/><ellipse cx="100" cy="172" rx="66" ry="9" fill="#CBA882"/><ellipse cx="100" cy="169" rx="44" ry="5.5" fill="#BB9269"/>',
    MOUND = '<ellipse cx="100" cy="170" rx="20" ry="4.2" fill="#B58C63"/>';
  const LF = 'M0 0C3-2.2 10-2.7 15 0C10 2.7 3 2.2 0 0Z';
  /* ===================== [도구] 끝 ===================== */




  /* =====================================================================
   ★★★ [잎 색·잎 모양] ★★★
   잎 색 6가지와 잎 한 장 모양
   ===================================================================== */
  /* 잎 색: 그늘 잎, 짙은 잎, 보통 잎, 은빛 잎, 햇빛 받은 잎, 새잎 (시안 2와 같은 색) */
  const LC = ['#3A5836', '#4E7046', '#6C8C5E', '#9EAF92', '#C3CFAE', '#BCD68E'];
  let ID = '',
    UID = 0;
  const defs = () =>
    '<defs>' +
    LC.map(
      (c, i) =>
        '<g id="o' +
        ID +
        i +
        '"><path d="' +
        LF +
        '" fill="' +
        c +
        '" stroke="' +
        lt(c, -0.25) +
        '" stroke-width=".3"/><path d="M1 0H13.5" stroke="' +
        lt(c, 0.3) +
        '" stroke-width=".35" opacity=".8"/></g>'
    ).join('') +
    '</defs>';
  /* 잎 하나를 path 조각으로: 잎자루 끝 (x,y), 잎끝 방향 a(위가 0도), 크기 k */
  const leafD = (x, y, a, k) => {
    const r = (a - 90) * D2R,
      c = Math.cos(r) * k,
      s = Math.sin(r) * k,
      P = (u, v) => f1(c * u - s * v) + ' ' + f1(s * u + c * v);
    return 'M' + f1(x) + ' ' + f1(y) + 'q' + P(7.5, -3.4) + ' ' + P(15, 0) + 'q' + P(-7.5, 3.4) + ' ' + P(-15, 0) + 'z';
  };
  const leaf = (x, y, a, k, v) =>
    '<use xlink:href="#o' + ID + v + '" transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + Math.round(a - 90) + ') scale(' + f1(k) + ')"/>';
  const DCOL = [
    [0, '#8DB04A'],
    [0.25, '#BFCB4E'],
    [0.45, '#B88A46'],
    [0.62, '#9A3E5A'],
    [0.8, '#5A2A55'],
    [1, '#2A1B33'],
  ];
  const dcolor = v => {
    v = cp(v);
    for (let i = 1; i < DCOL.length; i++)
      if (v <= DCOL[i][0]) {
        const a = DCOL[i - 1],
          b = DCOL[i];
        return mx(a[1], b[1], (v - a[0]) / (b[0] - a[0]));
      }
    return DCOL[5][1];
  };

  /* ===================== [잎 색·잎 모양] 끝 ===================== */




  /* =====================================================================
   ★★★ [잎 뭉치·꽃·열매 자리 (미리 정해 둠)] ★★★
   다 자란 모양을 처음에 한 번 정해 두고, 진행률에 따라 보이는 것만 늘어남
   ===================================================================== */
  /* 시안 2의 잎 뭉치 11개 (수관 중심 기준, 다 자란 크기) */
  const CB = [
    [-50, 12, 22],
    [-28, -6, 26],
    [0, -16, 28],
    [28, -6, 26],
    [52, 12, 22],
    [-12, 10, 24],
    [14, 10, 24],
    [-64, 26, 13],
    [66, 26, 13],
    [-38, 22, 16],
    [40, 22, 16],
  ];
  const LIMOF = dx => (dx < -35 ? 0 : dx < -4 ? 1 : dx < 30 ? 2 : 3);
  /* 뭉치마다: 가운데 아래쪽 한 점(마디)에서 잔가지가 사방으로 뻗고, 잔가지 위에 잎이 마주남 (단위 좌표) */
  function buildClump(dx, dy, r, sd) {
    const hub = [dx, dy + r * 0.3],
      tw = [],
      lv = [],
      n = Math.max(5, Math.round(r / 3.1));
    for (let k = 0; k < n; k++) {
      const e = sd + k * 31,
        a0 = -160 + (320 * (k + 0.5)) / n + rr(-10, 10, e),
        down = Math.abs(a0) > 105,
        L = r * rr(0.7, 1.02, e + 1) * (down ? 0.55 : 1);
      const P = [[hub[0], hub[1]]];
      let a = a0,
        x = hub[0],
        y = hub[1];
      for (let j = 1; j <= 3; j++) {
        a += (j % 2 ? 1 : -1) * rr(6, 14, e + j) + (a0 > 0 ? 4 : -4);
        x += (Math.sin(a * D2R) * L) / 3;
        y -= (Math.cos(a * D2R) * L) / 3;
        P.push([x, y]);
      }
      tw.push(P);
      /* 곁잔가지 하나 */
      const m = P[2],
        sa = a + (R(e + 5) < 0.5 ? -1 : 1) * rr(30, 45, e + 6),
        sl = L * 0.42,
        Q = [
          [m[0], m[1]],
          [m[0] + Math.sin(sa * D2R) * sl, m[1] - Math.cos(sa * D2R) * sl],
        ];
      tw.push(Q);
      /* 잎: 잔가지를 따라 마주나기, 끝에 세 장 */
      [
        [P, 0.22],
        [Q, 0.25],
      ].forEach(([T, from], w) => {
        const seg = [];
        let tot = 0;
        for (let j = 1; j < T.length; j++) {
          const l = Math.hypot(T[j][0] - T[j - 1][0], T[j][1] - T[j - 1][1]);
          seg.push(l);
          tot += l;
        }
        const pt = f => {
          let d = f * tot;
          for (let j = 0; j < seg.length; j++) {
            if (d <= seg[j] || j == seg.length - 1) {
              const u = Math.min(1, d / seg[j]),
                A = T[j],
                B = T[j + 1];
              return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, Math.atan2(B[0] - A[0], -(B[1] - A[1])) / D2R];
            }
            d -= seg[j];
          }
        };
        const step = (w ? 7 : 5.8) / tot;
        let c = 0;
        for (let f = from; f <= 1.001; f += step, c++) {
          const p = pt(Math.min(1, f)),
            ee = e * 7 + w * 100 + c;
          for (const s of [-1, 1])
            lv.push({
              x: p[0],
              y: p[1],
              a: p[2] + s * rr(34, 58, ee + (s > 0 ? 3 : 5)),
              k: rr(0.62, 1.04, ee + 9 + s) * (1.08 - 0.28 * f),
              f,
              th: 0.55 * R(ee + 11 + s) + 0.45 * f,
              e: ee * 2 + (s > 0 ? 1 : 0),
            });
        }
        const tp = pt(1);
        (w ? [-14, 14] : [-24, 0, 24]).forEach((da, q) =>
          lv.push({
            x: tp[0],
            y: tp[1],
            a: tp[2] + da,
            k: rr(0.5, 0.74, e + q * 3 + w),
            f: 1,
            th: 0.5 + 0.5 * R(e + q * 5 + w),
            e: e * 3 + q + w * 11,
          })
        );
      });
    }
    return { hub, tw, lv, dx, dy, r };
  }
  const CL = CB.map(([dx, dy, r], c) => buildClump(dx, dy, r, 10000 + c * 977));
  /* 꽃·열매 자리: 잔가지 위의 점 (수관 아래쪽 2/3) */
  const ANC = [];
  CL.forEach((C, c) => {
    C.tw.forEach((T, t) => {
      if (t % 2) return;
      const e = 20000 + c * 90 + t;
      if (R(e) > 0.55) return;
      const f = 0.45 + 0.45 * R(e + 1),
        j = Math.min(T.length - 2, Math.floor(f * (T.length - 1))),
        u = f * (T.length - 1) - j,
        A = T[j],
        B = T[j + 1],
        x = A[0] + (B[0] - A[0]) * u,
        y = A[1] + (B[1] - A[1]) * u;
      if (y < -24) return;
      ANC.push({ c, x, y, n: R(e + 3) < 0.35 ? 2 : 1, o: R(e + 4), e });
    });
  });

  /* ===================== [잎 뭉치·꽃·열매 자리 (미리 정해 둠)] 끝 ===================== */




  /* =====================================================================
   ★★★ [가지·수관 그리기] ★★★
   가지(path, tube), 잎 뭉치가 달린 수관(crown), 어린 가지의 마주난 잎(youngLeaves)
   ===================================================================== */
  /* 마디마다 꺾이며 뻗는 가지 (시안 2와 같음) */
  function path(x, y, a, len, n, sd, curve) {
    const P = [[x, y]];
    for (let k = 0; k < n; k++) {
      a += curve + (k % 2 ? 1 : -1) * rr(5, 12, sd + k);
      const r = a * D2R;
      x += (Math.sin(r) * len) / n;
      y -= (Math.cos(r) * len) / n;
      P.push([x, y]);
    }
    return P;
  }
  function tube(P, w0, w1, col, edge) {
    const n = P.length - 1,
      L = [],
      Q = [];
    for (let k = 0; k <= n; k++) {
      const A = P[Math.max(0, k - 1)],
        B = P[Math.min(n, k + 1)],
        a = Math.atan2(B[0] - A[0], -(B[1] - A[1])),
        w = (w0 + (w1 - w0) * Math.pow(k / n, 0.8)) / 2;
      L.push(f1(P[k][0] - Math.cos(a) * w) + ' ' + f1(P[k][1] - Math.sin(a) * w));
      Q.push(f1(P[k][0] + Math.cos(a) * w) + ' ' + f1(P[k][1] + Math.sin(a) * w));
    }
    return (
      '<path d="M' +
      L.join('L') +
      'L' +
      Q.reverse().join('L') +
      'Z" fill="' +
      col +
      '"' +
      (edge ? ' stroke="' + edge + '" stroke-width=".5" stroke-linejoin="round"' : '') +
      '/>'
    );
  }

  /* 수관 하나 그리기: 가지 끝(start)에서 뭉치 마디까지 가지를 잇고, 마디에서 잔가지·잎 */
  function crown(cx, cy, S, dens, start, opt, clumps) {
    let br = '',
      twg = '',
      lvA = [[], [], [], [], [], []],
      anc = [];
    const gc = opt.gc == null ? 1 : opt.gc;
    if (gc < 0.02) return { br: '', tw: '', lv: '' };
    const ks = 0.55 + 0.45 * S,
      bark = opt.bark,
      twc = opt.twig;
    (clumps || CL).forEach((C, c) => {
      const [gcC, dC] = opt.cg ? opt.cg(c) : [gc, dens];
      if (gcC < 0.02) return;
      let H = [cx + C.hub[0] * S, cy + C.hub[1] * S];
      const s0 = start(C, c);
      /* 가지: 시작점에서 마디까지 두 번 꺾여 이어짐 */
      const gb = Math.min(1, gcC / 0.4),
        H0 = H;
      H = [s0[0] + (H0[0] - s0[0]) * gb, s0[1] + (H0[1] - s0[1]) * gb];
      const mxp = (s0[0] + H[0]) / 2 + (R(c * 13 + opt.sd) - 0.5) * 6 * S,
        myp = (s0[1] + H[1]) / 2 + (R(c * 17 + opt.sd) - 0.5) * 4 * S;
      br += tube([s0, [mxp, myp], H], opt.bw * S + 0.8, 0.9 + 0.6 * S, bark, opt.edge);
      const g2 = cp((gcC - 0.4) / 0.6);
      if (g2 < 0.02) return;
      C.tw.forEach((T, t) => {
        const m = g2 * (T.length - 1);
        let d = 'M' + f1(cx + T[0][0] * S) + ' ' + f1(cy + T[0][1] * S);
        for (let j = 1; j < T.length && j - 1 < m; j++) {
          const u = Math.min(1, m - (j - 1)),
            A = T[j - 1],
            B = T[j];
          d += 'L' + f1(cx + (A[0] + (B[0] - A[0]) * u) * S) + ' ' + f1(cy + (A[1] + (B[1] - A[1]) * u) * S);
        }
        twg += d;
      });
      C.lv.forEach((L, li) => {
        if (L.th > dC || L.f > g2 + 0.02 || (opt.skip && li % opt.skip)) return;
        if (L.l0 == null) {
          const ux = C.dx + (L.x - C.hub[0]) * 0.6 + C.hub[0] * 0.4,
            edge = Math.hypot(L.x - C.hub[0], L.y - C.hub[1]) / C.r;
          L.l0 = 0.4 - L.y / 70 - ux / 190 + 0.3 * (edge - 0.5) + (R(L.e) - 0.5) * 0.5;
          L.r2 = R(L.e + 2);
          const r = (L.a - 90) * D2R;
          L.c = Math.cos(r);
          L.s = Math.sin(r);
        }
        const light = cp(L.l0 + (opt.lt || 0));
        let v = light > 0.78 ? 4 : light > 0.56 ? 3 : light > 0.34 ? 2 : light > 0.14 ? 1 : 0;
        if (L.r2 < (opt.nw || 0) || (dC < 0.99 && dC - L.th < 0.07)) v = 5;
        const k = L.k * ks,
          c = L.c * k,
          sn = L.s * k;
        lvA[v].push(
          'M' +
            f1(cx + L.x * S) +
            ' ' +
            f1(cy + L.y * S) +
            'q' +
            f1(7.5 * c + 3.4 * sn) +
            ' ' +
            f1(7.5 * sn - 3.4 * c) +
            ' ' +
            f1(15 * c) +
            ' ' +
            f1(15 * sn) +
            'q' +
            f1(-7.5 * c - 3.4 * sn) +
            ' ' +
            f1(3.4 * c - 7.5 * sn) +
            ' ' +
            f1(-15 * c) +
            ' ' +
            f1(-15 * sn) +
            'z'
        );
      });
    });
    return {
      br,
      tw: twg
        ? '<path d="' +
          twg +
          '" stroke="' +
          twc +
          '" stroke-width="' +
          f1(0.45 + 0.5 * S) +
          '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'
        : '',
      lv: LC.map((c, v) =>
        lvA[v].length ? '<path d="' + lvA[v].join('') + '" fill="' + c + '" stroke="' + lt(c, -0.25) + '" stroke-width=".3"/>' : ''
      ).join(''),
    };
  }

  /* 어린 가지에 마주난 잎: 끝은 작은 새잎, 잎 뭉치가 생기면 아래부터 떨어짐 */
  function youngLeaves(P, i, gi, t0, p, ks) {
    ks = ks || 1;
    let seg = [],
      tot = 0;
    for (let j = 1; j < P.length; j++) {
      const l = Math.hypot(P[j][0] - P[j - 1][0], P[j][1] - P[j - 1][1]);
      seg.push(l);
      tot += l;
    }
    const at = d => {
      for (let j = 0; j < seg.length; j++) {
        if (d <= seg[j] || j == seg.length - 1) {
          const u = Math.min(1, d / Math.max(0.01, seg[j])),
            A = P[j],
            B = P[j + 1];
          return [A[0] + (B[0] - A[0]) * u, A[1] + (B[1] - A[1]) * u, Math.atan2(B[0] - A[0], -(B[1] - A[1])) / D2R];
        }
        d -= seg[j];
      }
    };
    let o = '';
    for (let k = 0; ; k++) {
      const d = 2.5 + k * 3.6;
      if (d > tot - 0.8) break;
      const fall = 1 - ss(t0 + 0.2 + 0.02 * k, t0 + 0.3 + 0.02 * k, p);
      if (fall < 0.03) continue;
      const pt = at(d),
        age = ss(0.5, 8, tot - d),
        side = (k + i) % 2 === 0;
      for (const s of [-1, 1]) {
        const e = 900 + i * 60 + k * 5 + (s > 0 ? 2 : 0),
          kk = (side ? 1 : 0.72) * rr(0.8, 1.2, e) * (0.3 + 0.7 * age) * 1.1 * ks;
        o += leaf(
          pt[0],
          pt[1],
          pt[2] + s * (side ? rr(38, 52, e + 1) : rr(12, 20, e + 1)) + s * 14 * (1 - fall),
          kk * (0.6 + 0.4 * fall),
          age < 0.5 ? 5 : side ? 2 : 3
        );
      }
    }
    if (gi < 0.97) {
      const tp = at(tot);
      o += leaf(tp[0], tp[1], tp[2] - 12, 0.32 * ks, 5) + leaf(tp[0], tp[1], tp[2] + 12, 0.28 * ks, 5);
    }
    return o;
  }
  /* ===================== [가지·수관 그리기] 끝 ===================== */




  /* =====================================================================
   ★★★ [땅속 단면 (1~32%)] ★★★
   씨앗·뿌리·흙 속을 올라가는 싹. 새싹 단계(10~24%)까지 보이다가 24~32%에 사라짐
   ===================================================================== */
  /* ---- 땅속 단면 (1~32%): 흙 속에 씨앗이 묻혀 있고, 뿌리가 내리고 싹이 흙 속을 올라감 ----
   둔덕(index.html의 MOUND, y 166~174)이 나무 그림 위에 덮이므로 땅속은 y 174~190 사이에 보임
   올리브는 딱딱한 씨(핵)가 흙 속에 남고, 싹은 얇은 씨껍질만 모자처럼 쓰고 올라옴 */
  const PIT = 'M-5 0C-3-2.8 3-2.8 5.4 0C3 2.8-3 2.8-5 0Z',
    OV = 'M0 0C2-3 8-3.6 10.5 0C8 3.6 2 3 0 0Z';
  const gt = (x, y, a, k, s) => '<g transform="translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + a + ') scale(' + f1(k) + ')">' + s + '</g>',
    ell = (x, y, rx, ry) =>
      'M' +
      f1(x - rx) +
      ' ' +
      f1(y) +
      'a' +
      f1(rx) +
      ' ' +
      f1(ry) +
      ' 0 1 0 ' +
      f1(2 * rx) +
      ' 0a' +
      f1(rx) +
      ' ' +
      f1(ry) +
      ' 0 1 0 ' +
      f1(-2 * rx) +
      ' 0Z';
  const SX = 89.4,
    SY = 181,
    SK = 2.05,
    SA = -6 /* 씨앗 자리·크기·기울기 */,
    GX = SX + 5.4 * SK * Math.cos(SA * D2R),
    GY = SY + 5.4 * SK * Math.sin(SA * D2R) /* 씨앗 끝: 뿌리와 싹이 나오는 자리 */,
    RT = [
      [GX, GY + 0.4],
      [GX + 2.8, GY + 2.2],
      [GX + 2.2, GY + 5.8],
      [GX + 1.2, 189.3],
    ] /* 곧은 뿌리 (베지에 곡선) */,
    bz = (P, t) => {
      const u = 1 - t;
      return [
        u * u * u * P[0][0] + 3 * u * u * t * P[1][0] + 3 * u * t * t * P[2][0] + t * t * t * P[3][0],
        u * u * u * P[0][1] + 3 * u * u * t * P[1][1] + 3 * u * t * t * P[2][1] + t * t * t * P[3][1],
      ];
    };
  function under(p) {
    const o = 1 - ss(0.24, 0.32, p);
    if (o <= 0.02) return '';
    const u = cp(p / 0.1),
      id = 'u' + ID,
      W = '#F6F0DA';
    let s =
      '<defs><radialGradient id="' +
      id +
      '"><stop offset="0" stop-color="#946840" stop-opacity=".95"/><stop offset=".7" stop-color="#A47A52" stop-opacity=".8"/><stop offset="1" stop-color="#A47A52" stop-opacity="0"/></radialGradient></defs>' +
      '<g opacity="' +
      f1(o) +
      '"><ellipse cx="100" cy="180.6" rx="46" ry="9.8" fill="url(#' +
      id +
      ')"/>' +
      '<path d="' +
      [
        [74, 178.6, 1.3],
        [121, 183.4, 1.5],
        [110, 188.2, 1],
        [115, 176.4, 1.1],
        [67, 182.6, 0.9],
        [129, 179.4, 0.8],
        [83, 188.4, 0.8],
      ]
        .map(([x, y, r]) => ell(x, y, r, r * 0.6))
        .join('') +
      '" fill="#B89062" opacity=".8"/>';
    /* 물방울: 씨앗이 물을 머금음 (1~3%) */
    const wd = ss(0, 0.06, u) * (1 - ss(0.25, 0.4, u));
    if (wd > 0.03)
      s +=
        '<path d="' +
        [
          [75.4, 178.8],
          [84, 175.6],
          [96.6, 175.8],
          [77.6, 185.2],
          [93, 187.4],
        ]
          .map(([x, y]) => 'M' + x + ' ' + f1(y - 1.2) + 'q.8 1 .8 1.6a.8 .8 0 0 1-1.6 0q0-.6.8-1.6z')
          .join('') +
        '" fill="#D3E8F3" stroke="#93BCD2" stroke-width=".25" opacity="' +
        f1(wd) +
        '"/>';
    /* 씨앗: 부풀고(1~2%) 껍질이 갈라짐(2~3%), 싹이 난 뒤 흐려짐 */
    const sd = 1 - ss(0.16, 0.26, p),
      sw = 1 + 0.12 * ss(0, 0.3, u),
      cr = ss(0.16, 0.3, u);
    if (sd > 0.02) {
      s +=
        '<g opacity="' +
        f1(sd) +
        '" transform="translate(' +
        SX +
        ' ' +
        SY +
        ') rotate(' +
        SA +
        ') scale(' +
        (SK * sw * (0.85 + 0.15 * sd)).toFixed(2) +
        ')"><path d="' +
        PIT +
        '" fill="' +
        mx('#CDB889', '#E2D1A2', ss(0, 0.25, u)) +
        '" stroke="#7E6A42" stroke-width=".3"/><path d="M-3.6 -.5C-1-1.3 1.6-1.3 4 -.3M-3.4 .8C-1 1.5 1.6 1.5 3.8 .6" stroke="#A8956A" stroke-width=".25" fill="none"/><ellipse cx="-1.6" cy="-1" rx="1.6" ry=".45" fill="#fff" opacity=".35"/>';
      if (cr > 0.02)
        s +=
          '<path d="M-4.4 .05C-2 ' +
          f1(0.5 * cr) +
          ' 1 ' +
          f1(-0.6 * cr) +
          ' 5.4 0" stroke="#4E3E22" stroke-width="' +
          (0.2 + 0.25 * cr).toFixed(2) +
          '" fill="none"/>';
      s += '</g>';
    }
    /* 곧은 뿌리 (3~6%), 곁뿌리 (5~9%, 10% 뒤 조금 더), 뿌리털 (6~9%) */
    const f = ss(0.18, 0.55, u);
    if (f > 0.02) {
      const P = [];
      for (let k = 0; k <= 14; k++) P.push(bz(RT, (f * k) / 14));
      s +=
        '<path d="M' +
        P.map(q => f1(q[0]) + ' ' + f1(q[1])).join('L') +
        '" stroke="' +
        W +
        '" stroke-width="' +
        (1.3 + 0.7 * ss(0.1, 0.24, p)).toFixed(2) +
        '" stroke-linecap="round" fill="none"/>';
    }
    const la = 0.6 * ss(0.45, 0.85, u) + 0.4 * ss(0.1, 0.22, p);
    if (la > 0.03) {
      let d = '';
      [
        [0.5, -15, 2.6],
        [0.72, 14, 1.8],
        [0.88, -8, 0.8],
      ].forEach(([t, dx, dy]) => {
        const q = bz(RT, t);
        d +=
          'M' +
          f1(q[0]) +
          ' ' +
          f1(q[1]) +
          'Q' +
          f1(q[0] + dx * 0.4 * la) +
          ' ' +
          f1(q[1] + 0.2) +
          ' ' +
          f1(q[0] + dx * la) +
          ' ' +
          f1(q[1] + dy * la);
      });
      /* 새싹 단계(12~24%): 곁뿌리 둘이 더 나와 옆으로 길게 뻗음 */
      const l2 = ss(0.12, 0.24, p);
      if (l2 > 0.03)
        [
          [0.36, 20, 1.6],
          [0.6, -19, 2.8],
        ].forEach(([t, dx, dy]) => {
          const q = bz(RT, t);
          d +=
            'M' +
            f1(q[0]) +
            ' ' +
            f1(q[1]) +
            'Q' +
            f1(q[0] + dx * 0.45 * l2) +
            ' ' +
            f1(q[1] + 0.4) +
            ' ' +
            f1(q[0] + dx * l2) +
            ' ' +
            f1(q[1] + dy * l2);
        });
      s += '<path d="' + d + '" stroke="' + W + '" stroke-width="' + f1(0.75 + 0.25 * ss(0.1, 0.24, p)) + '" stroke-linecap="round" fill="none"/>';
    }
    const hr = ss(0.55, 0.85, u);
    if (hr > 0.05) {
      let d = '';
      [0.78, 0.88, 0.96].forEach((t, k) => {
        const q = bz(RT, t);
        d +=
          'M' +
          f1(q[0] - 0.5) +
          ' ' +
          f1(q[1]) +
          'l' +
          f1(-1.3) +
          ' ' +
          f1(k % 2 ? 0.5 : -0.3) +
          'M' +
          f1(q[0] + 0.5) +
          ' ' +
          f1(q[1] + 0.4) +
          'l1.3 ' +
          f1(k % 2 ? -0.3 : 0.5);
      });
      s += '<path d="' + d + '" stroke="' + W + '" stroke-width=".4" opacity="' + f1(hr) + '"/>';
    }
    /* 싹: 씨앗 끝에서 흙 속을 고리 모양으로 올라감 (4~7%), 둔덕 속은 가려짐 */
    const sh = ss(0.4, 0.72, u);
    if (sh > 0.02) {
      const y0 = GY - 0.5,
        top = y0 - (y0 - 165.6) * sh,
        my = (y0 + top) / 2,
        sc = '#E3EDBE',
        sw2 = (1.4 + 0.5 * ss(0.1, 0.2, p)).toFixed(2);
      if (top > 171)
        s +=
          '<path d="M' +
          f1(GX) +
          ' ' +
          f1(y0) +
          'Q' +
          f1(GX - 0.7) +
          ' ' +
          f1(my) +
          ' 100 ' +
          f1(top + 1.4) +
          'Q100 ' +
          f1(top - 0.8) +
          ' 101.9 ' +
          f1(top + 0.7) +
          '" stroke="' +
          sc +
          '" stroke-width="' +
          sw2 +
          '" stroke-linecap="round" fill="none"/>' +
          '<ellipse cx="102.3" cy="' +
          f1(top + 1.6) +
          '" rx=".9" ry="1.5" fill="#D9E6A6" transform="rotate(-20 102.3 ' +
          f1(top + 1.6) +
          ')"/>';
      else
        s +=
          '<path d="M' +
          f1(GX) +
          ' ' +
          f1(y0) +
          'Q' +
          f1(GX - 0.7) +
          ' ' +
          f1(my) +
          ' 100 ' +
          f1(top) +
          '" stroke="' +
          sc +
          '" stroke-width="' +
          sw2 +
          '" stroke-linecap="round" fill="none"/>';
    }
    return s + '</g>';
  }

  /* ===================== [땅속 단면 (1~32%)] 끝 ===================== */




  /* =====================================================================
   ★★★ [꽃·열매] ★★★
   꽃송이(58~80%)와 열매(78~100%)
   ===================================================================== */
  function flower(x, y, a, o, i) {
    /* 꽃자루가 가지 위의 점에서 나와 작은 꽃이 모여 핌 */
    const ex = x + Math.sin(a) * 5,
      ey = y - Math.cos(a) * 5;
    let s = '',
      d = '';
    for (let k = 0; k < 6; k++) {
      const t = 0.3 + k * 0.14,
        px = x + Math.sin(a) * 5 * t + (k % 2 ? 1 : -1) * 1.4 * Math.cos(a),
        py = y - Math.cos(a) * 5 * t + (k % 2 ? 1 : -1) * 1.4 * Math.sin(a),
        r = (o > 0.35 ? 1.15 : 0.7) * Math.min(1, o * 1.5);
      s +=
        'M' +
        f1(px - r) +
        ' ' +
        f1(py) +
        'a' +
        f1(r) +
        ' ' +
        f1(r) +
        ' 0 1 0 ' +
        f1(2 * r) +
        ' 0a' +
        f1(r) +
        ' ' +
        f1(r) +
        ' 0 1 0 ' +
        f1(-2 * r) +
        ' 0Z';
      d += 'M' + f1(px - 0.15) + ' ' + f1(py) + 'h.3';
    }
    return (
      '<path d="M' +
      f1(x) +
      ' ' +
      f1(y) +
      'L' +
      f1(ex) +
      ' ' +
      f1(ey) +
      '" stroke="#9CA672" stroke-width=".5"/><path d="' +
      s +
      '" fill="' +
      (o > 0.35 ? '#FFF8E0' : '#E2E5B4') +
      '" stroke="#D2C79C" stroke-width=".3"/>' +
      (o > 0.35 ? '<path d="' + d + '" stroke="#E5B22A" stroke-width=".6" stroke-linecap="round"/>' : '')
    );
  }
  function olv(x, y, g, v, e) {
    /* 꼭지가 가지 위의 점(x,y)에서 나와 열매가 매달림 */
    const c = dcolor(v),
      k = g,
      ox = x + (R(e) - 0.5) * 2.4,
      oy = y + 4.2 * k;
    return (
      '<path d="M' +
      f1(x) +
      ' ' +
      f1(y) +
      'Q' +
      f1(ox) +
      ' ' +
      f1(y + 0.5) +
      ' ' +
      f1(ox) +
      ' ' +
      f1(oy - 2.8 * k) +
      '" stroke="#7F8A5C" stroke-width=".5" fill="none"/><ellipse cx="' +
      f1(ox) +
      '" cy="' +
      f1(oy) +
      '" rx="' +
      f1(2.3 * k) +
      '" ry="' +
      f1(3 * k) +
      '" fill="' +
      c +
      '" stroke="' +
      lt(c, -0.42) +
      '" stroke-width=".45" transform="rotate(' +
      Math.round((R(e + 1) - 0.5) * 30) +
      ' ' +
      f1(ox) +
      ' ' +
      f1(oy) +
      ')"/><ellipse cx="' +
      f1(ox - 0.75 * k) +
      '" cy="' +
      f1(oy - 1.1 * k) +
      '" rx="' +
      f1(0.65 * k) +
      '" ry="' +
      f1(1 * k) +
      '" fill="#fff" opacity=".55"/>'
    );
  }

  /* ===================== [꽃·열매] 끝 ===================== */




  /* =====================================================================
   ★★★ [그리기 본체] ★★★
   진행률 p에 맞춰 모든 조각을 순서대로 쌓아 SVG 글자를 만듦
   ===================================================================== */
  function oliveT(T, p, r, tot) {
    ID = String(++UID);
    p = cp(p);
    const full = tot >= 1189,
      E = full && p > 0.9 ? 0.1 + (0.9 * (p - 0.9)) / 0.1 : 0.2 * ss(0.8, 1, p);
    let h = defs();
    /* 1) 1~9%: 땅속 단면 + 둔덕 위로 올라오는 싹 */
    if (p < 0.1) {
      const u = cp(p / 0.1);
      h += under(p);
      let t = '';
      /* 싹이 흙을 밀고 올라오면 둔덕 위 흙이 들썩임 */
      const hv = ss(0.6, 0.7, u) * (1 - 0.5 * ss(0.85, 1, u));
      if (hv > 0.03)
        t +=
          '<path d="' +
          ell(97.4, 165.6, 1.4 * hv, 0.7 * hv) +
          ell(102.6, 165.7, 1.2 * hv, 0.6 * hv) +
          ell(95, 166, 0.8 * hv, 0.45 * hv) +
          '" fill="#B08560"/>';
      const H = 5 + 11 * ss(0.66, 0.96, u),
        hk = 1 - ss(0.76, 0.88, u),
        k = ss(0.8, 0.94, u);
      if (u > 0.66) {
        const y = 171 - H;
        if (hk > 0.05) {
          t +=
            '<path d="M100 171V' +
            f1(y + 2 * hk) +
            'Q100 ' +
            f1(y - 1) +
            ' ' +
            f1(100 + 3 * hk) +
            ' ' +
            f1(y + 1.5 * hk) +
            '" stroke="#CFE9A0" stroke-width="1.7" stroke-linecap="round" fill="none"/>' +
            '<ellipse cx="' +
            f1(100 + 3.6 * hk) +
            '" cy="' +
            f1(y + 2.8 * hk) +
            '" rx="1.4" ry="2.4" fill="#9FCB64" transform="rotate(-25 ' +
            f1(100 + 3.6 * hk) +
            ' ' +
            f1(y + 2.8 * hk) +
            ')"/>';
        } else
          t +=
            '<path d="M100 171Q100.4 ' +
            f1(171 - H / 2) +
            ' 100 ' +
            f1(y) +
            '" stroke="#CFE9A0" stroke-width="1.8" stroke-linecap="round" fill="none"/>';
        /* 얇은 씨껍질 모자 -> 벗겨져 둔덕 위에 떨어짐 */
        const cap = 1 - ss(0.82, 0.9, u),
          off = ss(0.86, 0.94, u);
        if (cap > 0.05) {
          const cx = hk > 0.05 ? 100 + 3.6 * hk : 100,
            cy = hk > 0.05 ? y + 2.8 * hk : y - 2;
          t +=
            '<ellipse cx="' +
            f1(cx) +
            '" cy="' +
            f1(cy - 0.4) +
            '" rx="1.7" ry="1.8" fill="#E2D5B4" stroke="#A8936A" stroke-width=".3" opacity="' +
            f1(cap) +
            '"/>';
          if (hk <= 0.05)
            t += '<path d="M100 ' + f1(y) + 'l-.9-3M100 ' + f1(y) + 'l.9-3" stroke="#9FCB64" stroke-width="1.3" stroke-linecap="round"/>';
        }
        if (off > 0.05)
          t +=
            '<ellipse cx="105.4" cy="165.3" rx="1.7" ry="1" fill="#E2D5B4" stroke="#A8936A" stroke-width=".3" opacity="' +
            f1(off) +
            '" transform="rotate(20 105.4 165.3)"/>';
        const tl = ss(0.9, 1, u);
        if (tl > 0.05) t += leaf(100, y - 0.5, -32, 0.55 * tl, 5) + leaf(100, y - 0.5, 32, 0.53 * tl, 5);
        if (k > 0.02)
          t +=
            gt(100, y, -160 + 20 * (1 - k), 0.95 * k, '<path d="' + OV + '" fill="#B4E07A"/>') +
            gt(100, y, -20 - 20 * (1 - k), 0.95 * k, '<path d="' + OV + '" fill="#A5D86B"/>');
      }
      return h + t;
    }
    h += under(p);
    const q = ss(0.15, 0.75, p),
      qH = Math.pow(cp((p - 0.1) / 0.5), 0.6),
      S = 0.2 + 0.8 * Math.pow(cp((p - 0.13) / 0.74), 0.8),
      dens = 1;
    const CT = [0.42, 0.3, 0.26, 0.32, 0.46, 0.36, 0.4, 0.62, 0.66, 0.52, 0.56],
      LT = [0.24, 0.12, 0.18, 0.3],
      cg = c => {
        const t = CT[c];
        return [ss(t, t + 0.12, p), 0.55 * ss(t + 0.04, t + 0.13, p) + 0.45 * ss(t + 0.13, t + 0.42, p)];
      };
    const bark = mx('#8E8A60', '#6E5D4B', ss(0.35, 0.9, p)),
      bdk = lt(bark, -0.4),
      bli = lt(bark, 0.22),
      twc = mx(bark, '#8C8A66', 0.5);
    const Ht = 16 + 42 * qH,
      fy = 171 - Ht,
      ccy = fy - 50 * S - 2,
      tw = t => (1.2 + 7.8 * q + 2.5 * E) * (1 + 1.1 * Math.pow(1 - t, 3) * q) + (t > 0.9 ? (t - 0.9) * 14 * q : 0);
    let st = '',
      sk = '',
      gf = '',
      fl = '',
      fr = '',
      fa = '';

    /* 드러난 뿌리 */
    const rt = ss(0.4, 1, p);
    [
      [-1, 24],
      [1, 22],
      [-1, 14],
      [1, 16],
    ].forEach(([s, L0], i) => {
      const L = L0 * rt + (full ? 20 : 6) * E;
      if (L < 2) return;
      const w = (2 + 1.6 * E) * rt,
        x0 = 100 + s * 4;
      st +=
        '<path d="M' +
        f1(x0) +
        ' ' +
        f1(165 + i) +
        'C' +
        f1(x0 + s * L * 0.4) +
        ' ' +
        f1(166 + i) +
        ' ' +
        f1(x0 + s * L * 0.8) +
        ' 169 ' +
        f1(x0 + s * L) +
        ' ' +
        f1(172 + i * 0.5) +
        'C' +
        f1(x0 + s * L * 0.5) +
        ' 172 ' +
        f1(x0) +
        ' 171 ' +
        f1(x0) +
        ' 171Z" fill="' +
        bark +
        '" stroke="' +
        bdk +
        '" stroke-width=".5"/>';
    });

    /* 갈래 가지: 여기서 뭉치마다 가지가 이어짐 */
    const lg = ss(0.14, 0.4, p),
      LM = [
        [-44, 40, -4],
        [-12, 42, 1],
        [22, 40, 4],
        [52, 34, 6],
      ],
      tips = [];
    let limbs = '',
      ljv = '',
      LP = [];
    const wT = tw(1),
      xT = 100 + 5 * Math.sin(4.5) * q;
    LM.forEach(([a, l, cv], i) => {
      const gi = ss(LT[i] - 0.02, LT[i] + 0.22, p),
        P = path(xT + ((i - 1.5) / 1.5) * wT * 0.7, fy + 3, a, Math.max(0.5, l * (0.35 + 0.65 * S) * gi), 4, 50000 + i * 13, cv * 0.3);
      LP.push(P);
      if (gi > 0.02) ljv += youngLeaves(P, i, gi, LT[i], p, 1.15);
      if (gi > 0.02) limbs += tube(P, (1.2 + 6.3 * q + E) * (i == 1 ? 0.85 : 1), 0.9 + 1.1 * q, mx(bark, '#8F9168', 0.15), bdk);
      tips.push(gi > 0.02 ? P[P.length - 1] : [xT, fy + 2]);
    });

    /* 몸통 */
    const n = 20,
      Lp = [],
      Qp = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n,
        y = 171 - Ht * t,
        x = 100 + 5 * Math.sin(t * 4.2 + 0.3) * q,
        w = tw(t);
      Lp.push(f1(x - w) + ' ' + f1(y));
      Qp.push(f1(x + w) + ' ' + f1(y));
    }
    st += '<path d="M' + Lp.join('L') + 'L' + Qp.reverse().join('L') + 'Z" fill="' + bark + '" stroke="' + bdk + '" stroke-width=".6"/>';
    const tq = ss(0.4, 0.7, p);
    if (tq > 0.03)
      for (let s = 0; s < 4; s++) {
        let d = '',
          d2 = '';
        for (let k = 1; k < n; k++) {
          const t = k / n,
            y = 171 - Ht * t,
            x = 100 + 5 * Math.sin(t * 4.2 + 0.3) * q,
            w = tw(t),
            o = ((s - 1.5) / 2 + 0.25 * Math.sin(t * 6 + s * 1.9)) * w * 0.9;
          d += (d ? 'L' : 'M') + f1(x + o) + ' ' + f1(y);
          d2 += (d2 ? 'L' : 'M') + f1(x + o + 1) + ' ' + f1(y);
        }
        st +=
          '<path d="' +
          d2 +
          '" stroke="' +
          bli +
          '" stroke-width="1.1" fill="none" opacity="' +
          f1(0.55 * tq) +
          '"/><path d="' +
          d +
          '" stroke="' +
          bdk +
          '" stroke-width=".8" fill="none" opacity="' +
          f1(0.85 * tq) +
          '"/>';
      }
    /* 고목의 옹이 구멍 (90% 이후 천천히) */
    const sp = ss(0.9, 0.98, p);
    if (sp > 0.03) {
      const hy = 171 - Ht * 0.28;
      st +=
        '<ellipse cx="101" cy="' +
        f1(hy) +
        '" rx="' +
        f1(3.2 * sp) +
        '" ry="' +
        f1(5.4 * sp) +
        '" fill="#24170F" stroke="' +
        bli +
        '" stroke-width=".9"/><ellipse cx="101.6" cy="' +
        f1(hy + 1.4) +
        '" rx="' +
        f1(1.5 * sp) +
        '" ry="' +
        f1(2.8 * sp) +
        '" fill="#0F0805"/>';
    }

    /* ② 신구약 전체 90% 이후: 밑동 둘레에 어린 순이 돋고, 그중 셋은 양옆 땅에서 어린 올리브나무로 자람
    ("네 자식들은 식탁에 둘린 어린 감람나무 같으리로다" 시 128:3) - 큰 나무 줄기를 가리지 않게 떨어뜨려 세움 */
    if (full) {
      /* 밑동 옆의 작은 순 둘 */
      [
        [70, -12, 26, 0.91],
        [130, 10, 24, 0.925],
      ].forEach(([x0, a, L, t0], i) => {
        const g = ss(t0, t0 + 0.05, p);
        if (g < 0.03) return;
        const P = path(x0, 170.4, a, L * (0.2 + 0.8 * g), 4, 46000 + i * 17, (a < 0 ? -1 : 1) * 1.5);
        sk += tube(P, 1.6 + 0.4 * g, 0.6, mx('#9BA26E', bark, 0.25)) + youngLeaves(P, 20 + i, g, 9, p, 0.5);
      });
      /* 어린 나무 셋: 순 -> 곧은 줄기에 마주난 잎 -> 줄기 끝에 은빛 잎 머리 (뒤에 있는 작은 나무부터 그림) */
      YT.forEach(([x0, sz, t0, a], i) => {
        const k = cp((p - t0) / (1 - t0));
        if (k < 0.02) return;
        const y0 = 171 + 3 * Math.pow(Math.abs(x0 - 100) / 60, 2),
          H = sz * (6 + 34 * Math.pow(k, 0.75)),
          P = path(x0, y0, a, H, 5, 46500 + i * 23, -a * 0.12),
          Tp = P[P.length - 1],
          yc = mx('#A7AE78', bark, 0.25 + 0.45 * k);
        sk += tube(P, (1.2 + 2.8 * k) * sz + 0.6, 0.7 + 0.5 * k, yc, lt(yc, -0.35));
        sk += youngLeaves(P, 30 + i, k, t0 + 0.45 * (1 - t0) - 0.2, p, 0.55 * sz + 0.15);
        const S = sz * 0.3 * (0.35 + 0.65 * ss(0.25, 1, k)),
          gc = ss(0.2, 0.65, k);
        if (gc > 0.02) {
          const C2 = crown(
            Tp[0] + a * 0.15,
            Tp[1] - 5 * gc - 8 * S,
            S,
            ss(0.25, 0.9, k),
            () => Tp,
            { bark: yc, twig: mx(yc, '#8C8A66', 0.4), edge: lt(yc, -0.35), bw: 5, sd: i * 7 + 300, lt: 0.22, skip: 3, nw: 1 - ss(0.55, 0.95, k), gc },
            SCL
          );
          sk += C2.br + C2.tw + C2.lv;
        }
      });
    }

    /* 어린 줄기의 마주난 잎 (싹 ~ 어린 나무, 줄기에 붙어 있다가 떨어짐) */
    let jv = '';
    const sx = d => 100 + 5 * Math.sin((d / Ht) * 4.2 + 0.3) * q;
    for (let k = 0; k < 12; k++) {
      const d = 18.5 + k * 3.8;
      if (d > Ht - 1) break;
      const fall = 1 - ss(0.28 + 0.018 * k, 0.36 + 0.018 * k, p);
      if (fall < 0.03) continue;
      const age = ss(d + 0.5, d + 9, Ht),
        side = k % 2 === 0,
        w = tw(d / Ht);
      for (const s of [-1, 1]) {
        const e = 700 + k * 7 + (s > 0 ? 3 : 0),
          a = s * (side ? rr(40, 54, e) : rr(12, 22, e)) + s * 16 * (1 - fall),
          kk = (side ? 1 : 0.72) * rr(0.82, 1.18, e + 1) * (0.3 + 0.7 * age) * 1.25;
        jv += leaf(sx(d) + s * w * 0.7, 171 - d, a, kk * (0.6 + 0.4 * fall), age < 0.55 ? 5 : side ? 2 : 3);
      }
    }
    if (p < 0.3) {
      const tx = sx(Ht),
        ty = 171 - Ht;
      jv += leaf(tx, ty + 0.4, -10, 0.38, 5) + leaf(tx, ty + 0.4, 12, 0.34, 5);
    }
    const co = 1 - ss(0.2, 0.3, p);
    if (co > 0.02)
      jv +=
        '<g opacity="' +
        f1(co) +
        '">' +
        gt(sx(16), 155, -160, 0.95, '<path d="' + OV + '" fill="#B4E07A"/>') +
        gt(sx(16), 155, -20, 0.95, '<path d="' + OV + '" fill="#A5D86B"/>') +
        '</g>';

    /* 수관: 뭉치마다 갈래 가지 끝(없으면 줄기 꼭대기)에서 가지가 이어지고 잔가지·잎 */
    const top = [100 + 5 * Math.sin(4.5) * q, fy + 2];
    const C = crown(100, ccy, S, dens, Cl => (lg > 0.02 ? tips[LIMOF(Cl.dx)] : top), {
      bark: mx(bark, '#8F9168', 0.2),
      twig: twc,
      edge: bdk,
      bw: 3.2,
      sd: 1,
      nw: 0,
      gc: 1,
      cg,
    });

    /* ③ 신구약 전체 95% 이후: 오른쪽 가지에 접붙인 가지 (롬 11:17) - 끈으로 묶은 자리, 짙고 가는 잎, 늦게 맺는 열매 */
    if (full && p > 0.95) {
      const g = ss(0.95, 0.99, p),
        P3 = LP[3],
        A = P3[1],
        B = [A[0] + GR[0], A[1] + GR[1]],
        wc = mx(bark, '#8F9168', 0.15);
      gf += tube([A, [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2 - 0.4], B], 5, 3.6, wc, bdk);
      const P = path(B[0], B[1], GR[2], GR[3] * (0.15 + 0.85 * g), 4, 47000, -4),
        sc = mx('#7E8A5A', bark, 0.2);
      gf += tube(P, 2.4, 0.7, sc, lt(sc, -0.35));
      let lv = '';
      const Lt = GR[3] * (0.15 + 0.85 * g);
      for (let k = 0; ; k++) {
        const d = 3 + k * 3.4;
        if (d > Lt - 1) break;
        const pt = ptOn(P, d),
          e = 47100 + k * 5,
          age = ss(0.5, 7, Lt - d);
        for (const s of [-1, 1])
          lv += gleaf(
            pt[0],
            pt[1],
            pt[2] + s * rr(36, 52, e + (s > 0 ? 1 : 0)),
            rr(0.62, 0.8, e + 2) * (0.3 + 0.7 * age),
            age < 0.5 ? '#9CB874' : k % 2 ? '#3B5534' : '#2F4A30'
          );
      }
      const tp = ptOn(P, Lt);
      if (g < 0.97) lv += gleaf(tp[0], tp[1], tp[2] - 10, 0.3, '#9CB874') + gleaf(tp[0], tp[1], tp[2] + 12, 0.26, '#9CB874');
      gf += lv;
      /* 묶은 끈 */
      const wa = Math.atan2(B[0] - A[0], -(B[1] - A[1])),
        cx = Math.cos(wa),
        sxx = Math.sin(wa);
      let wd = '';
      for (let k = -1; k <= 1; k++) {
        const ox = B[0] - sxx * (1.1 + k * 1.1),
          oy = B[1] + cx * (1.1 + k * 1.1);
        wd +=
          'M' +
          f1(ox - cx * 2.4 + sxx * 0.5) +
          ' ' +
          f1(oy - sxx * 2.4 - cx * 0.5) +
          'L' +
          f1(ox + cx * 2.4 - sxx * 0.5) +
          ' ' +
          f1(oy + sxx * 2.4 + cx * 0.5);
      }
      gf +=
        '<path d="' +
        wd +
        '" stroke="#8A7650" stroke-width="1.5" stroke-linecap="round"/><path d="' +
        wd +
        '" stroke="#E9DDBC" stroke-width=".9" stroke-linecap="round"/>';
      /* 접붙인 가지의 열매 */
      const gq = ss(0.975, 0.995, p);
      if (gq > 0.05)
        [
          [0.45, 1],
          [0.75, -1],
        ].forEach(([f, s], j) => {
          const pt = ptOn(P, Lt * f);
          fr += olv(pt[0] + s * 0.6, pt[1] + 1, gq, 0.2 + 0.45 * gq, 47300 + j);
        });
    }

    /* 꽃 (60~80%) -> 열매 (78~100%) */
    const fo = ss(0.58, 0.66, p) * (1 - ss(0.8, 0.86, p)),
      fq = ss(0.78, 0.86, p),
      ripe = ss(0.82, 1, p);
    ANC.forEach((A, i) => {
      const x = 100 + A.x * S,
        y = ccy + A.y * S,
        fe = fo,
        ok = cg(A.c)[0] > 0.98;
      if (!ok) return;
      if (fe > 0.03) fl += flower(x, y, Math.PI * (0.75 + 0.5 * R(A.e + 7)), fe, i);
      if (fq > 0.05) for (let j = 0; j < A.n; j++) fr += olv(x + j * 1.2, y + j * 0.6, fq, ripe * (0.5 + 0.6 * A.o) + 0.04 * j, A.e + j);
    });
    /* 떨어진 열매 (100%에는 넷 모두 제 크기) */
    [
      [64, 176, 0.92],
      [138, 175, 0.945],
      [118, 180, 0.965],
      [82, 181, 0.98],
    ].forEach(([x, y, t], j) => {
      const g = ss(t, t + 0.02, p);
      if (g < 0.05) return;
      const c = dcolor(0.85 + 0.15 * R(j));
      fa +=
        '<ellipse cx="' +
        x +
        '" cy="' +
        y +
        '" rx="' +
        f1(2.3 * g) +
        '" ry="' +
        f1(2.9 * g) +
        '" fill="' +
        c +
        '" stroke="' +
        lt(c, -0.4) +
        '" stroke-width=".4" transform="rotate(' +
        (30 + j * 40) +
        ' ' +
        x +
        ' ' +
        y +
        ')"/>';
    });
    /* 비둘기 (신구약 전체를 다 읽었을 때) */
    let dv = '';
    if (full && r >= tot)
      dv =
        DMOVE +
        '<path d="M' +
        (DV[0] - 31) +
        ' ' +
        (DV[1] + 17.4) +
        'Q' +
        (DV[0] - 23) +
        ' ' +
        (DV[1] + 16.2) +
        ' ' +
        (DV[0] - 15) +
        ' ' +
        (DV[1] + 17.6) +
        '" stroke="' +
        twc +
        '" stroke-width=".9" fill="none" stroke-linecap="round"/>' +
        '<g transform="translate(' +
        DV[0] +
        ' ' +
        DV[1] +
        ')"><g class="olvGo"><g class="olvSit" opacity="0">' +
        DSIT() +
        '</g><g class="olvAir"><g class="olvFly">' +
        DFLY() +
        '</g></g></g></g>';
    return h + st + sk + limbs + C.br + jv + ljv + C.tw + C.lv + gf + fl + fr + fa + dv;
  }
  /* ===================== [그리기 본체] 끝 ===================== */




  /* =====================================================================
   ★★★ [신구약 전체 마무리: 접붙인 가지·어린 나무·비둘기] ★★★
   시 128:3 어린 감람나무, 롬 11:17 접붙인 가지, 창 8:11 비둘기
   ===================================================================== */
  /* 접붙인 가지: 시작 자리(오른쪽 갈래 가지 아래쪽 마디에서 dx, dy) - 수관 아래 빈 곳으로 뻗어 보이게, 뻗는 방향, 길이 */
  const GR = [9, 2.5, 100, 34];
  /* 어린 나무 셋: 자리 x, 크기, 돋는 때, 기울기 (뒤의 작은 나무부터) */
  const YT = [
    [29, 0.55, 0.935, -3],
    [47, 1, 0.9, -4],
    [153, 0.9, 0.915, 5],
  ];
  /* 어린 나무의 잎 머리 (큰 나무 잎 뭉치 배치를 작게) */
  const SCL = CB.filter((c, i) => i < 7).map(([dx, dy, r], c) => buildClump(dx, dy, r, 40000 + c * 577));
  /* ---- 100%(신구약 전체): 비둘기가 가지에 앉아 새 잎사귀를 따서 물고 오른쪽 위로 날아올라 머묾 (창 8:11) ----
   오른쪽을 보는 모양, 몸 가운데가 원점. 동작 줄이기를 켠 기기와 정지 그림에서는 날아오른 뒤 모습만 보임 */
  const DS = '#AEB7C3',
    DW = '#FAFBFC';
  const DHEAD = lf =>
    '<circle cx="6.6" cy="-3.6" r="2.4" fill="' +
    DW +
    '" stroke="' +
    DS +
    '" stroke-width=".4"/>' +
    '<path d="M8.7 -3.9L10.9 -3.2L8.8 -2.6Z" fill="#C98A6A"/><circle cx="7.3" cy="-4.1" r=".55" fill="#222"/>' +
    lf;
  /* 부리에 문 잔가지와 잎 넷 */
  const DLEAF = () =>
    '<path d="M10.6 -3.2Q13.2 -2.4 15.6 .4" stroke="#7F8A5C" stroke-width=".5" fill="none" stroke-linecap="round"/>' +
    leaf(12, -2.7, 60, 0.36, 2) +
    leaf(13.3, -2, 150, 0.38, 3) +
    leaf(14.5, -0.9, 70, 0.34, 3) +
    leaf(15.6, 0.4, 135, 0.36, 2);
  /* 날아가는 비둘기: 통통한 가슴, 작은 머리, 끝이 세 갈래로 갈라진 V자 날개, 부채꼴 꼬리 */
  const DFLY = () =>
    '<path d="M-6 .2L-13 -2.6Q-14.6 -1.8 -13.9 -.5Q-15.2 .6 -14.2 1.8Q-15 3.2 -13.2 3.8L-6 2.6Z" fill="#E8ECF1" stroke="' +
    DS +
    '" stroke-width=".35" stroke-linejoin="round"/>' +
    '<path d="M-13.6 -.6L-8.4 .9M-13.8 1.8L-8.4 1.9" stroke="#C3CAD4" stroke-width=".35"/>' +
    '<path class="olvWL" d="M-1.8 -1.8C-3.6 -6.6 -6.4 -10.4 -10 -13Q-10.2 -11.4 -9.6 -10.6Q-11.4 -10.8 -12.2 -9.6Q-10.8 -8.8 -10.6 -8Q-12 -7.4 -12.2 -6.6C-8.6 -5.6 -4.6 -3 .2 0Z" fill="#D9DFE7" stroke="' +
    DS +
    '" stroke-width=".35" stroke-linejoin="round"/>' +
    '<path d="M-1.4 4.2l-1.5 1.4M.4 4.4l-1.2 1.5" stroke="#C98A84" stroke-width=".7" stroke-linecap="round"/>' +
    '<path d="M-7 .8C-6.2 -3.2 -1.6 -4.6 3 -4.2C7.4 -3.8 8.8 -.8 7.4 1.8C5.6 4.8 -1.2 5.2 -7 .8Z" fill="' +
    DW +
    '" stroke="' +
    DS +
    '" stroke-width=".4"/>' +
    '<g class="olvWR"><path d="M-.8 -2C.4 -8.6 3.8 -13.4 8.8 -15.4Q8.6 -13.8 9.2 -12.8Q10.6 -13.8 12 -13.4Q11 -12.2 10.6 -11.2Q12 -11 12.8 -9.8Q11 -9.2 9.4 -8C6.8 -5.6 4 -3 1 -.6Z" fill="#F3F5F8" stroke="' +
    DS +
    '" stroke-width=".4" stroke-linejoin="round"/>' +
    '<path d="M1.4 -3.4Q3.6 -5 5.8 -5.4M2.4 -6.4Q4.8 -8 7 -8.2" stroke="#C7CED8" stroke-width=".4" fill="none" stroke-linecap="round"/></g>' +
    DHEAD(DLEAF());
  /* 앉아 있는 비둘기: 날개를 접고(비늘 모양 깃털 줄), 고개를 숙여 잎을 땀 */
  const DSIT = () =>
    '<path d="M-6.6 2.4L-12.6 5Q-12.6 6.2 -11.4 6.6Q-11.2 7.6 -10 7.4L-5.4 4Z" fill="#E4E8EE" stroke="' +
    DS +
    '" stroke-width=".35" stroke-linejoin="round"/>' +
    '<path d="M-1 4.4l-.4 1.8M1.6 4.4l.3 1.8" stroke="#C98A84" stroke-width=".7" stroke-linecap="round"/>' +
    '<path d="M-7 2.6C-6.4 -1.8 -1.6 -4 3 -3.8C6.6 -3.4 8 -.6 6.6 1.8C5 4.4 -1.4 5 -7 2.6Z" fill="' +
    DW +
    '" stroke="' +
    DS +
    '" stroke-width=".4"/>' +
    '<path d="M-6.8 2.2C-5.4 -1.6 -.8 -2.8 3 -1.6C1.4 .8 -2.6 2.8 -6.8 2.2Z" fill="#E6EAF0" stroke="' +
    DS +
    '" stroke-width=".35"/>' +
    '<path d="M-1.6 -1.6q.9 1.2 2 .4M.6 -1.8q.9 1.2 2 .4M-4.2 -.4q.9 1.2 2 .4M-2 -.2q.9 1.2 2 .4M-6 1.2l1.2-1M-5 1.8l2.4-1.6" stroke="#B2BAC6" stroke-width=".35" fill="none" stroke-linecap="round"/>' +
    '<g class="olvPeck">' +
    DHEAD('<g class="olvGet" opacity="0">' + DLEAF() + '</g>') +
    '</g>';
  const DMOVE =
    '<style>' +
    '.olvGo{animation:olvGo 4.6s cubic-bezier(.45,0,.3,1) 1 both}' +
    '@keyframes olvGo{0%,45%{transform:translate(-23px,11px)}100%{transform:translate(0,0)}}' +
    '.olvSit{animation:olvSit 4.6s linear 1 both}@keyframes olvSit{0%,42%{opacity:1}47%,100%{opacity:0}}' +
    '.olvAir{animation:olvAir 4.6s linear 1 both}@keyframes olvAir{0%,42%{opacity:0}47%,100%{opacity:1}}' +
    '.olvPeck{transform-box:fill-box;transform-origin:20% 80%;animation:olvPeck 4.6s ease-in-out 1 both}' +
    '@keyframes olvPeck{0%,8%{transform:rotate(0)}16%,22%{transform:rotate(28deg)}30%,100%{transform:rotate(0)}}' +
    '.olvGet{animation:olvGet 4.6s linear 1 both}@keyframes olvGet{0%,19%{opacity:0}23%,100%{opacity:1}}' +
    '.olvFly{animation:olvFloat 3.2s ease-in-out 4.6s infinite alternate}' +
    '@keyframes olvFloat{from{transform:translate(0,0)}to{transform:translate(3px,-2px)}}' +
    '.olvWL{transform-box:fill-box;transform-origin:100% 100%;animation:olvFlapL .7s ease-in-out infinite alternate}' +
    '.olvWR{transform-box:fill-box;transform-origin:0 100%;animation:olvFlapR .7s ease-in-out infinite alternate}' +
    '@keyframes olvFlapL{from{transform:rotate(-6deg)}to{transform:rotate(16deg)}}' +
    '@keyframes olvFlapR{from{transform:rotate(6deg)}to{transform:rotate(-16deg)}}' +
    /* seen: 앱이 '이미 본 완성 장면'이라고 표시한 그림 → 앉았다 날아오르는 장면 없이 날아오른 뒤 모습부터 (날갯짓·떠 있기는 계속) */
    '.seen .olvGo,.seen .olvSit,.seen .olvAir,.seen .olvPeck,.seen .olvGet{animation:none!important}.seen .olvFly{animation-delay:0s!important}' +
    '@media (prefers-reduced-motion:reduce){.olvGo,.olvSit,.olvAir,.olvPeck,.olvGet,.olvFly,.olvWL,.olvWR{animation:none!important}}' +
    '</style>';
  /* 비둘기 자리: 날아오른 뒤 (오른쪽 위), 앉았던 가지는 그보다 (-23, +11) */
  const DV = [171, 30];
  /* 꺾은선 위의 점 */
  function ptOn(P, d) {
    for (let i = 1; i < P.length; i++) {
      const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
      if (d <= l || i === P.length - 1) {
        const u = cp(d / Math.max(0.01, l));
        return [
          P[i - 1][0] + (P[i][0] - P[i - 1][0]) * u,
          P[i - 1][1] + (P[i][1] - P[i - 1][1]) * u,
          Math.atan2(P[i][0] - P[i - 1][0], -(P[i][1] - P[i - 1][1])) / D2R,
        ];
      }
      d -= l;
    }
    return P[P.length - 1];
  }
  /* 접붙인 가지의 잎: 보통 잎보다 가늘고 짙음 */
  const gleaf = (x, y, a, k, c) => {
    const r = (a - 90) * D2R,
      cs = Math.cos(r) * k,
      sn = Math.sin(r) * k;
    return (
      '<path d="M' +
      f1(x) +
      ' ' +
      f1(y) +
      'q' +
      f1(7.5 * cs + 2.4 * sn) +
      ' ' +
      f1(7.5 * sn - 2.4 * cs) +
      ' ' +
      f1(16 * cs) +
      ' ' +
      f1(16 * sn) +
      'q' +
      f1(-8.5 * cs - 2.4 * sn) +
      ' ' +
      f1(2.4 * cs - 8.5 * sn) +
      ' ' +
      f1(-16 * cs) +
      ' ' +
      f1(-16 * sn) +
      'z" fill="' +
      c +
      '" stroke="' +
      lt(c, -0.3) +
      '" stroke-width=".3"/>'
    );
  };
  /* ===================== [신구약 전체 마무리: 접붙인 가지·어린 나무·비둘기] 끝 ===================== */




  /* =====================================================================
   ★★★ [등록] ★★★
   ns=1: 완성 때 앱의 반짝이(✦)를 생략. 아래 두 이름 모두 이 그림을 씀
   ===================================================================== */
  oliveT.ns = 1;
  window.TREEFX['감람나무'] = oliveT;
  window.TREEFX['올리브나무'] = oliveT;
  /* ===================== [등록] 끝 ===================== */




})();
