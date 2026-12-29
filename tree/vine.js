/* 포도나무 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '포도나무' (index.html의 TREES 이름과 같아야 함). 이 파일은 혼자서 동작함
   ---------------------------------------------------------------------
   ■ 목표와 상관없이 '읽은 장 수' 하나로 세 해를 자람
     첫해    1~260장    씨앗 → 땅속 뿌리·새싹 → 말뚝을 타고 시렁에 오름 → 잎 → 꽃 → 송이 10 (신약만 완독)
     둘째 해 261~929장  가을 → 292장에 송이를 모두 따서 바구니에 → 흐려지고 눈 → 맑아짐 → 가지치기 → 봄 새순 → 줄기에서 새 가지 → 송이 15 (구약만 완독)
     셋째 해 930~1189장 가을 → 939장에 큰 바구니 → 눈 → 가지치기 → 봄 → 가지 셋이 하나씩 담을 넘음 → 송이 22, 담 너머 새싹 (성경 전체 완독)
   ■ 가지는 연한 순이 잎과 덩굴손을 달고 먼저 뻗고, 지나온 자리가 차츰 굵고 짙은 나무 가지로 굳음
   ■ 묵은 가지일수록 가지·잎 색이 짙고 송이가 큼. 땅도 해마다 짙어짐
   ■ 가지치기: 굵은 가지는 남기고 그해에 난 가는 가지만 자름 (요 15:2)
   ■ 때(장 수)를 바꾸려면 [시간표]의 stateAt 숫자만 고치면 됨 */
(function () {
  'use strict';

  /* =====================================================================
   ★★★ [도구] ★★★
   0~1로 자르기(cp), 부드러운 전환(ss), 색 섞기(mx)·밝게/어둡게(lt), 번호마다 늘 같은 불규칙 값(R, rr)
   ===================================================================== */
  window.TREEFX = window.TREEFX || {};
  const cp = (x) => Math.max(0, Math.min(1, x)),
    ss = (a, b, x) => {
      const t = cp((x - a) / (b - a));
      return t * t * (3 - 2 * t);
    },
    f1 = (n) => {
      let m = Math.round(n * 10);
      if (m === 0) return '0';
      const g = m < 0 ? '-' : '';
      if (m < 0) m = -m;
      const i = (m / 10) | 0,
        d = m - i * 10;
      return g + (i ? i : '') + (d ? '.' + d : i ? '' : '0');
    },
    hx = (h) => [1, 3, 5].map((i) => parseInt(h.substr(i, 2), 16)),
    rgb = (a) =>
      '#' +
      a
        .map((v) =>
          Math.round(Math.max(0, Math.min(255, v)))
            .toString(16)
            .padStart(2, '0'),
        )
        .join(''),
    mx = (a, b, t) => {
      const A = hx(a),
        C = hx(b);
      return rgb(A.map((v, i) => v + (C[i] - v) * t));
    },
    lt = (h, k) => rgb(hx(h).map((v) => (k >= 0 ? v + (255 - v) * k : v * (1 + k))));
  /* 정해진 번호마다 늘 같은 값이 나오는 '불규칙' (기기가 달라도 같은 모양) */
  const R = (n) => {
      let t = (n + 0x6d2b79f5) | 0;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    },
    rr = (a, b, n) => a + (b - a) * R(n);
  /* ===================== [도구] 끝 ===================== */

  /* =====================================================================
   ★★★ [포도잎 모양] ★★★
   다섯 갈래 포도잎. 잎 색: 0 짙은 잎, 1 초록, 2 연초록, 3 새잎, 4 노란 잎, 5 붉은 잎, 6 분홍 새순
   ===================================================================== */
  /* ---- 포도잎: 손바닥처럼 다섯 갈래, 가장자리는 톱니, 밑은 하트 모양 (잎자루 끝이 원점, 잎끝이 오른쪽) ---- */
  const LOB = [
      [0, 1],
      [52, 0.88],
      [-52, 0.88],
      [114, 0.64],
      [-114, 0.64],
    ],
    lobR = (th) => {
      let m = 0;
      LOB.forEach(([c, h]) => {
        const d = (th - c) / 33;
        m = Math.max(m, h * Math.exp(-d * d));
      });
      return 6 * (0.7 + 0.3 * m);
    };
  const LEAF = (() => {
      const P = ['3.4 0'],
        n = 72;
      for (let i = 0; i <= n; i++) {
        const th = -162 + (324 * i) / n,
          a = (th * Math.PI) / 180,
          r = lobR(th) * (i % 2 === 0 ? 1.05 : 0.96);
        P.push(f1(5 + Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r));
      }
      return 'M' + P.join('L') + 'Z';
    })(),
    VEIN = LOB.map(([c]) => {
      const a = (c * Math.PI) / 180,
        r = lobR(c) * 0.8;
      return 'M2.9 0L' + f1(5 + Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r);
    }).join(''),
    /* 첫 본잎: 갈래 없는 길쭉한 타원에 잔 톱니 (위로 갈수록 갈래진 포도잎이 됨) */
    SLEAF = (() => {
      const U = [],
        D = [],
        n = 16;
      for (let i = 0; i <= n; i++) {
        const t = i / n,
          x = 2.6 + 9.4 * t,
          w = 3.3 * Math.pow(Math.sin(Math.PI * Math.pow(t, 0.85)), 0.9) * (i % 2 ? 1.08 : 0.9);
        U.push(f1(x) + ' ' + f1(-w));
        D.push(f1(x) + ' ' + f1(w));
      }
      return 'M2.6 0L' + U.join('L') + 'L' + D.reverse().join('L') + 'Z';
    })(),
    SVEIN = 'M2.8 0H11.4M5 0L6.6-2.2M5 0L6.6 2.2M7.4 0L8.8-2M7.4 0L8.8 2';
  let curLid = '';
  /* 잎 종류: 짙은 잎, 보통 잎, 밝은 잎, 새잎, 노랗게 물든 잎, 붉게 물든 잎, 분홍 새순 */
  const LV = 'ABCNYPK',
    raw = (x, y, a, k0, v, sq, sm, k = k0 * 1.18 /* 잎 크기 */) =>
      '<use xlink:href="#vnLf' +
      curLid +
      LV[v] +
      (sm ? 's' : '') +
      '" transform="translate(' +
      f1(x) +
      ' ' +
      f1(y) +
      ') rotate(' +
      Math.round(a) +
      ') scale(' +
      f1(k) +
      ' ' +
      f1(k * (sq || 1)) +
      ')"/>',
    PET = '<path d="M0 0L3.4 0" stroke="#9A5A3C" stroke-width=".65" stroke-linecap="round"/>' /* 잎자루는 붉은 갈색 */,
    LFD = (cols) =>
      cols
        .map(
          (c, i) =>
            '<g id="vnLf' +
            curLid +
            LV[i] +
            '">' +
            PET +
            '<path d="' +
            LEAF +
            '" fill="' +
            c +
            '" stroke="' +
            lt(c, -0.3) +
            '" stroke-width=".35" stroke-linejoin="round"/>' +
            '<path d="' +
            VEIN +
            '" stroke="' +
            lt(c, 0.38) +
            '" stroke-width=".42" stroke-linecap="round" fill="none" opacity=".8"/></g>' +
            '<g id="vnLf' +
            curLid +
            LV[i] +
            's">' +
            PET +
            '<path d="' +
            SLEAF +
            '" fill="' +
            c +
            '" stroke="' +
            lt(c, -0.3) +
            '" stroke-width=".35" stroke-linejoin="round"/>' +
            '<path d="' +
            SVEIN +
            '" stroke="' +
            lt(c, 0.38) +
            '" stroke-width=".4" stroke-linecap="round" fill="none" opacity=".8"/></g>',
        )
        .join('');
  /* ===================== [포도잎 모양] 끝 ===================== */

  /* =====================================================================
   ★★★ [포도송이] ★★★
   송이 모양 일곱 가지와 꽃 → 초록 알 → 알마다 때를 달리해 익는 모습
   ===================================================================== */
  const TC = ['#7E57B5', '#6A3E91', '#A3457F', '#5B4BA0', '#8E6AC0', '#9A4F9A', '#70489E']; /* 다 익은 알의 색 */
  function shape(sd) {
    const nr = 7 + Math.floor(R(sd) * 3),
      wm = 3.5 + R(sd + 1) * 0.9,
      ber = [];
    for (let i = 0; i < nr; i++) {
      const t = i / (nr - 1),
        n = Math.max(1, Math.round(wm * (1 - Math.pow(t, 1.7)) * (0.88 + 0.24 * R(sd * 13 + i)) + (i < 2 ? 0.4 : 0)));
      for (let c = 0; c < n; c++) {
        const e = sd * 97 + i * 11 + c;
        ber.push({
          x: (c - (n - 1) / 2) * 3.25 + (i % 2 ? 0.7 : -0.5) + (R(e + 1) - 0.5) * 0.9,
          y: i * 2.9 + (R(e + 2) - 0.5) * 0.7,
          bk: R(e + 3) < 0.28,
          o: R(e + 4),
          rs: 0.88 + 0.22 * R(e + 5),
          tc: TC[Math.floor(R(e + 6) * TC.length)],
        });
      }
    }
    if (R(sd + 2) < 0.65) {
      const s = R(sd + 3) < 0.5 ? -1 : 1,
        n = 4 + Math.floor(R(sd + 4) * 3);
      for (let c = 0; c < n; c++) {
        const e = sd * 97 + 600 + c;
        ber.push({
          x: s * (wm * 1.7 + (c % 2) * 2.8) + (R(e) - 0.5) * 0.6,
          y: 1.8 + Math.floor(c / 2) * 2.8 + (R(e + 2) - 0.5) * 0.5,
          bk: R(e + 3) < 0.5,
          o: R(e + 4),
          rs: 0.85 + 0.2 * R(e + 5),
          tc: TC[Math.floor(R(e + 6) * TC.length)],
        });
      }
    }
    ber.sort((a, b) => a.y - b.y);
    return { ber: ber, br: 0.94 + 0.12 * R(sd + 6) };
  }
  const SHAPE = [2000, 2013, 2026, 2039, 2052, 2065, 2400].map(shape);
  /* 송이 색: 초록 -> 연두 -> 분홍빛 -> 자주 -> 보라 -> 짙은 보라 (다 익어도 알마다 조금씩 다름) */
  const DCOL = [
    [0, '#9DC45A'],
    [0.2, '#C2CF66'],
    [0.38, '#D58A84'],
    [0.55, '#B8458C'],
    [0.75, '#86409E'],
    [1, '#56307F'],
  ];
  const dcolor = (v) => {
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
  const ell = (x, y, rx, ry) =>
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
  /* 송이 하나: 꽃 -> 작은 초록 알 -> 알이 굵어짐 -> 알마다 때를 달리해 익음 (c는 이 송이의 시계: 진행률 또는 E) */
  function drawBunch(B, c, cr) {
    const ap = ss(B.tf - 0.05, B.tf + 0.02, c);
    if (ap < 0.04) return '';
    const x = B.x,
      y = B.y,
      sc = B.sc * 1.15 /* 송이 크기 */ * (0.6 + 0.4 * ap),
      fl = c < B.ts,
      rg = fl ? 0 : ss(B.ts, B.ts + B.gs, c),
      pk = 0.68 + 0.32 * rg,
      a = (B.tilt * (0.5 + 0.5 * rg) * Math.PI) / 180,
      ca = Math.cos(a),
      sa = Math.sin(a),
      top = y + B.pl * sc,
      P = cp(((cr == null ? c : cr) - B.tv) / (B.te - B.tv));
    let out =
      '<path d="M' +
      f1(x) +
      ' ' +
      f1(y) +
      'Q' +
      f1(x + sa * 2) +
      ' ' +
      f1(y + B.pl * sc * 0.5) +
      ' ' +
      f1(x - sa * 1.2) +
      ' ' +
      f1(top) +
      '" stroke="' +
      (rg > 0.5 ? '#8C7A48' : '#93AD58') +
      '" stroke-width="' +
      f1(0.7 + 0.5 * sc) +
      '" fill="none" stroke-linecap="round"/>';
    const bk = {},
      fr = {};
    let hl = '',
      stm = '',
      dust = '';
    B.ber.forEach((b) => {
      const bx = b.x * pk * sc,
        by = b.y * pk * sc,
        px = x - sa * 1.2 + bx * ca - by * sa,
        py = top + 1.2 * sc + bx * sa + by * ca;
      if (fl) {
        /* 작은 꽃봉오리, 몇 개는 막 핀 꽃 */
        const r = (0.55 + 0.25 * b.rs) * sc * ap,
          T = b.bk ? bk : fr,
          col = b.o < 0.35 ? '#EEF0C2' : b.bk ? '#A9C463' : '#C5DA82';
        T[col] = (T[col] || '') + ell(px, py, r, r);
        if (c > B.ts - 0.035 && b.o < 0.55) {
          const L = 1.6 * sc * ap * ss(B.ts - 0.035, B.ts - 0.02, c);
          for (let m = 0; m < 5; m++) {
            const g = m * 1.26 + b.o * 4,
              ex = px + Math.sin(g) * L,
              ey = py - Math.cos(g) * L;
            stm += 'M' + f1(px) + ' ' + f1(py) + 'L' + f1(ex) + ' ' + f1(ey);
            dust += ell(ex, ey, 0.32 * sc, 0.32 * sc);
          }
        } /* 흰 수술이 별처럼 터짐 */
        return;
      }
      const r = (0.72 + 1.62 * rg) * b.rs * B.br * sc,
        v = cp((P - 0.45 * b.o) / 0.55),
        q = Math.round(v * 10) / 10;
      let col = q < 0.55 ? dcolor(q) : mx(dcolor(0.55), b.tc, (q - 0.55) / 0.45);
      if (b.bk) col = lt(col, -0.22);
      const T = b.bk ? bk : fr;
      T[col] = (T[col] || '') + ell(px + (b.bk ? 0.25 * sc : 0), py - (b.bk ? 0.5 * sc : 0), r, r * 1.08);
      if (!b.bk && r > 0.9) hl += ell(px - 0.36 * r, py - 0.4 * r, 0.32 * r, 0.36 * r);
    });
    const put = (T) =>
      Object.keys(T).forEach((col) => {
        out +=
          '<path d="' + T[col] + '" fill="' + col + '"' + (fl ? '' : ' stroke="' + lt(col, -0.42) + '" stroke-width=".4"') + '/>';
      });
    put(bk);
    put(fr);
    if (stm)
      out +=
        '<path d="' +
        stm +
        '" stroke="#F3EFC8" stroke-width=".35" stroke-linecap="round"/><path d="' +
        dust +
        '" fill="#F2D86A"/>';
    if (hl) out += '<path d="' + hl + '" fill="#fff" opacity="' + f1(0.45 - 0.12 * P) + '"/>';
    return out;
  }
  /* ===================== [포도송이] 끝 ===================== */

  /* =====================================================================
   ★★★ [가지·순·덩굴손] ★★★
   시렁 높이, 가지 나이별 색(AGC), 순이 뻗고 굳는 계산, 가지·잎 순·덩굴손 그리기
   ===================================================================== */
  const BY = 52,
    AGC = ['#A3BC60', '#B18E5C', '#87533B', '#65432F'],
    AGE = new Proxy(
      {},
      {
        get: (_, k) => {
          const v = Math.max(0, Math.min(3, +k)),
            i = Math.min(2, Math.floor(v));
          return mx(AGC[i], AGC[i + 1], v - i);
        },
      },
    );
  const ln = (a, b, x) => cp((x - a) / (b - a)),
    le = (a, b, t) => a + (b - a) * t;
  let Z = {},
    LP = 1,
    BCK = 1.3;
  const leafT = (x, y) => 0.6 * R(Math.round(x * 13 + y * 7)) + 0.4 * cp((75 - y) / 70);
  const leafU = (x, y, a, k, v, sq) => {
    if (Z.au > 0) {
      const t = leafT(x, y);
      if (t < Z.drop * 1.03) return '';
      if (t < Z.au * 1.35) v = R(Math.round(x * 17 + y * 3)) < 0.55 ? 4 : 5;
    }
    return raw(x, y, a, k, v, sq);
  };
  const grow = (e) => {
    const G =
        e >= 9500
          ? 1
          : (e >= 6000 && e < 7300) || (e >= 5400 && e < 5500)
            ? Z.Gw
            : (e >= 5000 && e < 5700) || (e >= 8800 && e < 9100)
              ? Z.Gu
              : Z.G,
      t = 0.9 * R(e + 99);
    return (e >= 9500 ? 1 : ss(t, t + 0.1, G)) * LP;
  };
  const HARD = 60,
    setLim = (C, l, old = 0) => {
      const n = C.length - 1,
        D = [0];
      for (let i = 1; i <= n; i++) D.push(D[i - 1] + Math.hypot(C[i][0] - C[i - 1][0], C[i][1] - C[i - 1][1]));
      const Q = D[n],
        b = old * Q,
        T = l >= 1 ? Q + HARD : b + l * (Q - b + HARD);
      let k = 0;
      while (k < n && D[k + 1] <= T + 1e-6) k++;
      Object.assign(C, { lim: k, D, T, Q, base: b });
      C.forEach((q, i) => {
        q.g = D[i] <= b ? 1 : cp((T - D[i]) / 16);
      });
      return C;
    };
  const woody = (C, k) => (!C.D || C.D[k] <= C.base ? 1 : ss(6, HARD, C.T - C.D[k]));
  function curve(P, m = 10) {
    const o = [];
    for (let i = 0; i < P.length - 1; i++) {
      const a = P[Math.max(0, i - 1)],
        b = P[i],
        c = P[i + 1],
        d = P[Math.min(P.length - 1, i + 2)];
      for (let k = 0; k < m; k++) {
        const t = k / m,
          q = (j) =>
            0.5 *
            (2 * b[j] +
              (c[j] - a[j]) * t +
              (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t +
              (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t),
          z = (b[2] ?? 1) < 0 || (c[2] ?? 1) < 0 ? -1 : 1;
        o.push([q(0), q(1), (b[2] ?? 1) + ((c[2] ?? 1) - (b[2] ?? 1)) * t]);
      }
    }
    const l = P[P.length - 1];
    o.push([l[0], l[1], l[2] ?? 1]);
    return o;
  }
  const lerp = (T, f) => {
    for (let i = 1; i < T.length; i++)
      if (f <= T[i][0]) return [T[i - 1][1], T[i][1], (f - T[i - 1][0]) / (T[i][0] - T[i - 1][0])];
    const l = T[T.length - 1][1];
    return [l, l, 0];
  };
  // 가지: ws 굵기표, ag 나이표 → {b:시렁 뒤, f:시렁 앞}
  function limb(C, ws, ag, th = 1) {
    const N = C.length - 1,
      n = C.lim ?? N,
      out = { b: '', f: '' };
    if (n < 2) return out;
    let run = [];
    const W = (k) => {
        const [a, b, t] = lerp(ws, k / N);
        const w = a + (b - a) * t;
        return Math.min(w, 0.8) + Math.max(0, w - 0.8) * woody(C, Math.min(N, Math.round(k)));
      },
      K = (k) => {
        const [a, b, t] = lerp(ag, k / N);
        let v = a + (b - a) * t;
        return AGE[v * woody(C, Math.min(N, Math.round(k)))];
      };
    const flush = (side) => {
      let a = '',
        b = '',
        c = '';
      for (let i = 0; i < run.length; i += 3) {
        const ks = run.slice(i, i + 3),
          k0 = ks[0],
          k1 = ks[ks.length - 1] + 1,
          mid = (k0 + k1) / 2,
          w = W(mid),
          cc = side == 'b' ? lt(K(mid), -0.16) : K(mid);
        const ln2 = (o) => {
          let q = '';
          for (let k = k0; k <= k1; k++) {
            const j = Math.min(k, N - 1),
              dx = C[j + 1][0] - C[j][0],
              dy = C[j + 1][1] - C[j][1],
              l = Math.hypot(dx, dy) || 1;
            q += (k == k0 ? 'M' : 'L') + f1(C[k][0] + (dy / l) * w * o) + ' ' + f1(C[k][1] - (dx / l) * w * o);
          }
          return q;
        };
        const d = ln2(0),
          cap = i == 0 || i + 3 >= run.length ? 'butt' : 'round';
        a += `<path d="${d}" stroke="${lt(cc, -0.38)}" stroke-width="${f1(w + 0.8)}" stroke-linecap="${cap}"/>`;
        b += `<path d="${d}" stroke="${cc}" stroke-width="${f1(w)}" stroke-linecap="${C.flat && i == 0 ? 'butt' : 'round'}" stroke-linejoin="round"/>`;
      }
      for (let i = 0; i < run.length; i += 8) {
        const k0 = run[i],
          k1 = run[Math.min(run.length, i + 8) - 1] + 1,
          mid = (k0 + k1) / 2,
          w = W(mid),
          cc = side == 'b' ? lt(K(mid), -0.16) : K(mid),
          band = (o) => {
            let q = '';
            for (let k = k0; k <= k1; k += k < k1 && k + 2 > k1 ? 1 : 2) {
              const j = Math.min(k, N - 1),
                dx = C[j + 1][0] - C[j][0],
                dy = C[j + 1][1] - C[j][1],
                l = Math.hypot(dx, dy) || 1,
                u = W(k) * o;
              q += (k == k0 ? 'M' : 'L') + f1(C[k][0] + (dy / l) * u) + ' ' + f1(C[k][1] - (dx / l) * u);
            }
            return q;
          };
        if (w > 2.4)
          (w > 4.4
            ? [
                [-0.4, 0.2, -0.4],
                [-0.27, 0.2, -0.27],
                [-0.12, 0.2, -0.12],
                [0.17, 0.22, 0.1],
                [0.3, 0.16, 0.2],
                [0.41, 0.08, 0.08],
              ]
            : [
                [-0.3, 0.28, -0.25],
                [0.24, 0.2, 0.15],
              ]
          ).forEach(([o, sw, q]) => {
            c += `<path d="${band(o)}" stroke="${lt(cc, q)}" stroke-width="${f1(w * sw)}" stroke-linecap="${C.flat && i == 0 ? 'butt' : 'round'}" stroke-linejoin="round"/>`;
          });
      }
      out[side] += a + b + c;
      run = [];
    };
    C.w = (k) => W(k);
    C.c = (k) => K(k);
    let sd = null;
    for (let k = 0; k < n; k++) {
      const z = C[k][2] + C[k + 1][2] < 0 ? 'b' : 'f';
      if (sd && z != sd) flush(sd);
      sd = z;
      run.push(k);
    }
    flush(sd);
    return out;
  }
  // 시렁을 감는 길
  const wind = (x0, x1, ph, amp) => {
    const o = [];
    for (let x = x0; x <= x1; x += 4) {
      const t = x / 6 + ph;
      o.push([x, BY + amp * Math.sin(t), Math.cos(t) >= 0 ? 1 : -1]);
    }
    return o;
  };
  // 두 갈래 덩굴손: 길게 휘다 갈라져 끝만 말림
  function tendril(x, y, a, L, d, col = '#8DAF52', w = 0.55) {
    let px = x,
      py = y,
      s = `M${f1(x)} ${f1(y)}`;
    const go = (X, Y, A, len, dr, cu) => {
      let q = '';
      const n = 16;
      for (let i = 1; i <= n; i++) {
        const t = i / n;
        A += dr * (4 + cu * Math.pow(t, 3));
        const r = (A * Math.PI) / 180;
        X += (Math.sin(r) * len) / n;
        Y -= (Math.cos(r) * len) / n;
        q += `L${f1(X)} ${f1(Y)}`;
      }
      return [q, X, Y, A];
    };
    const [q, X, Y, A] = go(px, py, a, L * 0.5, d, 3);
    s += q;
    s += `M${f1(X)} ${f1(Y)}` + go(X, Y, A + 8 * d, L * 0.75, d, 46)[0];
    s += `M${f1(X)} ${f1(Y)}` + go(X, Y, A - 45 * d, L * 0.5, -d, 40)[0];
    return `<path d="${s}" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  // 순: 활처럼 휘고 마디마다 잎, 맞은편에 덩굴손, 끝은 작은 잎 뭉치
  function sprig(x, y, a, L, bend, o) {
    const g = grow(o.e);
    if (g < 0.06 || (Z.prune > 0 && R(o.e + 55) < Z.prune * 1.01)) return '';
    if (g < 1) {
      L *= 0.25 + 0.75 * g;
      o = {
        ...o,
        k: o.k * (0.35 + 0.65 * g),
        n: Math.max(2, Math.ceil(o.n * g)),
        t: o.t && g > 0.6 ? o.t : 0,
        v: g < 0.5 ? (f) => (f > 0.6 ? 6 : 3) : o.v,
      };
    }
    if (Z.G < 1 && Z.au == 0 && R(o.e + 13) > Z.G * 1.05 - 0.05) {
      const v0 = o.v;
      o = { ...o, v: (f, e) => Math.min(3, Math.max(v0(f, e), 2) + 0) };
    }
    if (Z.au > 0.3) o = { ...o, t: 0, c: mx('#7FA848', '#94704A', ss(0.3, 1, Z.au)) };
    const n = o.n,
      P = [[x, y]];
    let A = a,
      px = x,
      py = y;
    for (let i = 1; i <= n; i++) {
      A += (bend / n) * (i / n) * 1.6 + (i % 2 ? 4 : -4);
      const r = (A * Math.PI) / 180;
      px += (Math.sin(r) * L) / n;
      py -= (Math.cos(r) * L) / n;
      P.push([px, py, A]);
    }
    const C = curve(
      P.map((p) => [p[0], p[1]]),
      6,
    );
    let s = `<path d="M${C.map((q) => f1(q[0]) + ' ' + f1(q[1])).join('L')}" stroke="${o.c || '#7FA848'}" stroke-width="${o.w || 0.9}" stroke-linecap="round"/>`,
      t = '';
    for (let i = 1; i < n; i++) {
      const sd = (i + (o.f || 0)) % 2 ? 1 : -1,
        e = o.e + i * 7,
        ang = P[i][2] + sd * rr(45, 75, e),
        k = o.k * (1 - (0.45 * i) / n) * rr(0.85, 1.15, e + 1);
      t += leafU(P[i][0], P[i][1], ang - 90, k, o.v(i / n, e), 0.85 + 0.15 * R(e + 2));
      if (o.t && i >= o.t) s += tendril(P[i][0], P[i][1], P[i][2] - sd * 55, o.tl || 9, -sd);
    }
    const q = P[n];
    t +=
      leafU(q[0], q[1], q[2] - 60, o.k * (o.t ? 0.32 : 0.5), o.t ? 3 : o.v(0.5, o.e + 3), 0.8) +
      (o.t ? leafU(q[0], q[1], q[2] - 125, o.k * 0.26, 6, 0.8) : '');
    return s + t;
  }
  const DW = 11,
    mvx = (x) => (x < 30 ? x : x <= 126 ? 30 + ((x - 30) * (96 + DW)) / 96 : 126 + DW + (x - 126) * (1 - (DW + 4) / 72)),
    mcurve = (P) => curve(P.map((q) => [mvx(q[0]), ...q.slice(1)]));
  const nearest = (C, x) => {
    x = mvx(x);
    const p = C.reduce((b, q) => (Math.abs(q[0] - x) < Math.abs(b[0] - x) ? q : b));
    LP = p.g ?? 1;
    return p;
  };
  const at = (C, f) => {
    const p = C[Math.round(f * (C.length - 1))];
    LP = p.g ?? 1;
    return p;
  };
  let bi = 0;
  const bunch = (p, len, sc) => {
    const id = bi++,
      q = SHAPE[(id * 2) % 7],
      c = BCK - 0.3 * R(id * 3 + 1);
    if (LP < 0.6 || c <= 0.05 || (Z.hv > 0 && R(id * 5 + 2) < Z.hv * 1.01)) return '';
    return drawBunch(
      Object.assign({}, q, {
        x: p[0],
        y: p[1],
        sc,
        pl: len * (0.4 + 0.6 * ss(0.1, 0.6, c)),
        tilt: (R((id + 1) * 7) - 0.5) * 9,
        tf: 0.1,
        ts: 0.28,
        tv: 0.5,
        te: 1,
        gs: 0.22,
      }),
      c,
    );
  };
  const SO = [
    ['#EBDCC5', '#CBA882', '#BB9269'],
    ['#DCC6A6', '#AC825B', '#966C49'],
    ['#CDB28D', '#8F6C4C', '#775437'],
  ];

  /* ===================== [가지·순·덩굴손] 끝 ===================== */

  /* =====================================================================
   ★★★ [돌담] ★★★
   시렁 오른쪽 끝을 받치는 돌담
   ===================================================================== */
  const WL = 158,
    WR = 174,
    WT = BY + 5,
    WAL = (() => {
      const ST = '#8C7F6A',
        C = ['#B8AB95', '#B0A28A', '#C2B6A0', '#A99B84'];
      let s =
        '<ellipse cx="' +
        (WL + WR) / 2 +
        '" cy="172.6" rx="12" ry="1.8" fill="#A58460" opacity=".4"/>' +
        '<path d="M' +
        (WL - 0.6) +
        ' 172.5L' +
        WL +
        ' ' +
        WT +
        'H' +
        WR +
        'L' +
        (WR + 0.6) +
        ' 172.5Z" fill="#B8AB95" stroke="' +
        ST +
        '" stroke-width=".5"/>';
      /* 줄마다 높이가 다른 돌을 쌓음 (크기 들쭉날쭉) */
      let y = 172.5,
        r = 0;
      while (y > WT + 2) {
        const hh = Math.min(y - WT, 4.6 + R(4100 + r) * 3.4),
          y0 = y - hh;
        let x = WL + (R(4110 + r) - 0.5) * 2,
          k = 0;
        while (x < WR - 1) {
          const w = Math.min(WR - x, 5 + R(4120 + r * 13 + k) * 6.5),
            x1 = x + w,
            c = C[Math.floor(R(4130 + r * 13 + k) * 4)],
            i = 0.45;
          s +=
            '<path d="M' +
            f1(x + i) +
            ' ' +
            f1(y - i) +
            'L' +
            f1(x + i + 0.3) +
            ' ' +
            f1(y0 + i + 0.2) +
            'Q' +
            f1((x + x1) / 2) +
            ' ' +
            f1(y0 + i - 0.5) +
            ' ' +
            f1(x1 - i) +
            ' ' +
            f1(y0 + i + 0.1) +
            'L' +
            f1(x1 - i - 0.2) +
            ' ' +
            f1(y - i) +
            'Z" fill="' +
            c +
            '" stroke="' +
            ST +
            '" stroke-width=".4" stroke-linejoin="round"/>';
          x = x1;
          k++;
        }
        y = y0;
        r++;
      }
      /* 뒤로 이어지는 옆면 (담이 앞뒤로 길게 이어짐) */
      s +=
        '<path d="M' +
        (WR + 0.6) +
        ' 172.5L' +
        WR +
        ' ' +
        WT +
        'L' +
        (WR + 6) +
        ' ' +
        (WT - 4) +
        'L' +
        (WR + 6.4) +
        ' 168.6Z" fill="#9E907A" stroke="' +
        ST +
        '" stroke-width=".45" stroke-linejoin="round"/>';
      {
        let d = '';
        for (let y = WT + 5; y < 170; y += 6.4)
          d += 'M' + f1(WR + 0.2) + ' ' + f1(y) + 'L' + f1(WR + 6.2) + ' ' + f1(y - 4 + ((0.4 * (y - WT)) / (172 - WT)) * 4);
        s += '<path d="' + d + '" stroke="' + ST + '" stroke-width=".4" opacity=".8"/>';
      }
      /* 갓돌: 앞면과 뒤로 이어지는 윗면 */
      s +=
        '<path d="M' +
        (WL - 1.6) +
        ' ' +
        (WT - 2.9) +
        'L' +
        (WL + 4.4) +
        ' ' +
        (WT - 6.9) +
        'H' +
        (WR + 7.6) +
        'L' +
        (WR + 1.6) +
        ' ' +
        (WT - 2.9) +
        'Z" fill="#DDD3C0" stroke="' +
        ST +
        '" stroke-width=".45" stroke-linejoin="round"/>';
      s +=
        '<path d="M' +
        (WL - 1.6) +
        ' ' +
        (WT + 0.6) +
        'Q' +
        (WL - 1.8) +
        ' ' +
        (WT - 2.8) +
        ' ' +
        (WL + 2) +
        ' ' +
        (WT - 3) +
        'L' +
        (WL + 7) +
        ' ' +
        (WT - 3.3) +
        'L' +
        (WL + 12) +
        ' ' +
        (WT - 2.9) +
        'L' +
        (WR - 2) +
        ' ' +
        (WT - 3.1) +
        'Q' +
        (WR + 1.8) +
        ' ' +
        (WT - 2.8) +
        ' ' +
        (WR + 1.6) +
        ' ' +
        (WT + 0.6) +
        'Z" fill="#D2C7B2" stroke="' +
        ST +
        '" stroke-width=".5"/>' +
        '<path d="M' +
        (WL + 7) +
        ' ' +
        (WT - 3.3) +
        'V' +
        (WT + 0.4) +
        'M' +
        (WL + 12) +
        ' ' +
        (WT - 2.9) +
        'V' +
        (WT + 0.4) +
        '" stroke="' +
        ST +
        '" stroke-width=".4"/>';
      return s;
    })();
  const WALL = '<g transform="translate(18.5 0) scale(.75 1)">' + WAL.replace(/#[0-9A-F]{6}/gi, (c) => lt(c, 0.22)) + '</g>';
  /* ===================== [돌담] 끝 ===================== */

  /* =====================================================================
   ★★★ [흐린 하늘과 눈] ★★★
   겨울에 구름이 끼고 눈이 내려 쌓였다가 녹음
   ===================================================================== */
  const skyArt = (o) => {
    const cl = (x, y, k, c) =>
      `<path transform="translate(${x} ${y}) scale(${k})" d="M-26 8Q-34 8-33 1Q-31-6-23-5Q-20-15-9-13Q-3-21 7-16Q17-17 19-8Q30-9 31 0Q32 8 24 8Z" fill="${c}"/>`;
    return `<g opacity="${f1(o)}"><rect width="200" height="190" rx="8" fill="#DDE5ED"/>${cl(48, 17, 1.15, '#C3CED9')}${cl(150, 15, 1.25, '#C3CED9')}${cl(100, 13, 1.35, '#CFD8E1')}${cl(182, 27, 0.8, '#D0D9E2')}${cl(12, 27, 0.8, '#CDD7E0')}</g>`;
  };
  const snowTop = (Ls, q) => {
    let h = '';
    Ls.forEach(([C, ok, off]) => {
      let d = '',
        on = 0;
      const n = C.lim ?? C.length - 1;
      for (let i = 1; i < n; i += 2) {
        const p = C[i],
          a = C[i - 1],
          b = C[Math.min(n, i + 1)],
          sl = Math.abs(b[1] - a[1]) / (Math.abs(b[0] - a[0]) + 0.01);
        if (ok(p) && sl < 1.5) {
          d += (on ? 'L' : 'M') + f1(p[0]) + ' ' + f1(p[1] - off - 0.3);
          on = 1;
        } else on = 0;
      }
      if (d)
        h += `<path d="${d}" stroke="#C9D6E3" stroke-width="${f1(2.7 * q + 0.3)}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" stroke="#fff" stroke-width="${f1(2.2 * q)}" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 -.2)"/>`;
    });
    return (
      h +
      `<path transform="translate(${DW} 0)" d="M124.4 50.4Q124 ${f1(50.4 - 3 * q)} 129 ${f1(49.6 - 3.4 * q)}Q136 ${f1(49 - 4 * q)} 143 ${f1(47.4 - 2.6 * q)}Q145.6 47 144 49Q134 52.6 124.4 50.4Z" fill="#fff" stroke="#C9D6E3" stroke-width=".4" opacity="${f1(ss(0, 0.25, q))}"/>`
    );
  };
  /* 내리는 눈: '움직임 줄이기'를 켠 기기에서는 멈춰 있음 */
  const flakes = (o) => {
    let h =
      '<style>@keyframes vnSn{from{transform:translateY(0)}to{transform:translateY(190px)}}.vnA{animation:vnSn 9s linear infinite}.vnB{animation:vnSn 13s linear infinite}@media(prefers-reduced-motion:reduce){.vnA,.vnB{animation:none}}</style><g opacity="' +
      f1(o) +
      '">';
    ['vnA', 'vnB'].forEach((c, j) => {
      h += `<g class="${c}">`;
      for (let i = 0; i < 13; i++) {
        const x = rr(4, 196, 1500 + j * 40 + i),
          y = (i + R(1600 + j * 40 + i)) * 14.6,
          r = j ? rr(0.8, 1.2, 1700 + i) : rr(1.2, 1.9, 1700 + i);
        [0, -190].forEach((d) => {
          h += `<circle cx="${f1(x)}" cy="${f1(y + d)}" r="${f1(r)}" fill="#fff" stroke="#B9C8D7" stroke-width=".25"/>`;
        });
      }
      h += '</g>';
    });
    return h + '</g>';
  };

  /* ===================== [흐린 하늘과 눈] 끝 ===================== */

  /* =====================================================================
   ★★★ [뻗어 가는 순 끝·껍질·바구니] ★★★
   어린잎과 덩굴손, 나무껍질의 골과 옹이, 수확 바구니
   ===================================================================== */
  // 뻗어 가는 순 끝: 마디마다 어린잎과 덩굴손, 맨 끝은 분홍 잎 뭉치. 가지가 굳으면 사라지고 곁순 잎이 이어받음
  const tipArt = (C) => {
    if (C.T <= C.base + 1 || C.T >= C.Q + HARD - 1 || C.lim < 3) return '';
    let h = '';
    for (let i = 1, st = 6.5; i * st < C.Q; i++) {
      const sN = i * st,
        a = C.T - sN;
      if (sN < C.base || a < 1 || a > HARD) continue;
      let k = 0;
      while (k < C.length - 1 && C.D[k] < sN) k++;
      const p = C[k],
        q = C[Math.min(C.length - 1, k + 2)],
        o = C[Math.max(0, k - 2)],
        d = Math.atan2(q[0] - o[0], -(q[1] - o[1])) * 57.3,
        sd = i % 2 ? 1 : -1,
        g = ss(0, 24, a) * (1 - ss(44, HARD, a));
      if (g < 0.08) continue;
      if (i % 3 == 1 && a > 9 && a < 46) h += tendril(p[0], p[1], d - sd * 50, 8.5 * ss(6, 20, a), -sd);
      h += raw(p[0], p[1], d + sd * 62 - 90, 0.3 + 0.55 * g, a < 14 ? 6 : a < 34 ? 3 : 2, 0.85);
    }
    if (C.T < C.Q + 20) {
      const p = C[C.lim],
        o = C[Math.max(0, C.lim - 3)],
        d = Math.atan2(p[0] - o[0], -(p[1] - o[1])) * 57.3;
      h += raw(p[0], p[1], d - 90, 0.42, 3, 0.8) + raw(p[0], p[1], d - 140, 0.34, 6, 0.8) + raw(p[0], p[1], d - 45, 0.34, 6, 0.8);
    }
    return h;
  };
  const bark = (C, P, n0, n1, kn) => {
    let dk = '',
      md = '',
      lg = '',
      h = '';
    const cnt = Math.round(le(12, 55, cp(P / 3))),
      N = Math.min(C.lim, n1);
    for (let i = 0; i < cnt; i++) {
      const e = 7700 + i * 11,
        rw = Math.ceil(cnt / 5),
        k0 = Math.round(n0 + ((n1 - n0) * (Math.floor(i / 5) + R(e))) / rw),
        len = 3 + Math.round(7 * R(e + 1)),
        o0 = [-0.36, 0.06, -0.16, 0.36, 0.22][i % 5] + (R(e + 2) - 0.5) * 0.13,
        z = C[k0]?.[2] ?? 1;
      if (k0 + len > N || z < 0) continue;
      let q = '',
        q2 = '';
      for (let j = 0; j <= len; j++) {
        const k = k0 + j,
          a = C[k - 1] || C[k],
          b = C[k + 1] || C[k],
          l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1,
          w = C.w(k),
          o = o0 + 0.05 * Math.sin(j * 0.9 + i) + 0.03 * (R(e + 20 + j) - 0.5),
          x = C[k][0] + ((b[1] - a[1]) / l) * w * o,
          y = C[k][1] - ((b[0] - a[0]) / l) * w * o;
        q += (j ? 'L' : 'M') + f1(x) + ' ' + f1(y);
        q2 += (j ? 'L' : 'M') + f1(x - 0.5) + ' ' + f1(y - 0.15);
      }
      if (i % 3 == 0) dk += q;
      else md += q;
      if (i % 2 == 0) lg += q2;
    }
    const c = C.c(Math.min(n0 + 4, N));
    h += `<path d="${lg}" stroke="${lt(c, 0.3)}" stroke-width=".4" opacity=".75" stroke-linecap="round"/><path d="${md}" stroke="${lt(c, -0.34)}" stroke-width="${f1(0.3 + 0.1 * P)}" stroke-linecap="round"/><path d="${dk}" stroke="${lt(c, -0.48)}" stroke-width="${f1(0.4 + 0.13 * P)}" stroke-linecap="round" stroke-linejoin="round"/>`;
    if (kn > 0)
      [
        [0.3, 0.12],
        [0.62, -0.16],
      ].forEach(([f, o], i) => {
        const k = Math.round(n0 + (n1 - n0) * f);
        if (k > N) return;
        const x = C[k][0] + C.w(k) * o,
          y = C[k][1],
          q = kn * (i ? 0.8 : 1);
        h += `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(2.1 * q)}" ry="${f1(3 * q)}" fill="${lt(c, 0.12)}" stroke="${lt(c, -0.45)}" stroke-width=".5"/><ellipse cx="${f1(x + 0.2)}" cy="${f1(y + 0.3)}" rx="${f1(1.1 * q)}" ry="${f1(1.8 * q)}" fill="${lt(c, -0.5)}"/>`;
      });
    return h;
  };
  /* 수확 바구니: 엮은 바구니에 딴 송이를 수북이 담아 놓음
   (x, y) 바닥 가운데, k 크기, big 1이면 둘째 해의 큰 바구니(송이가 더 높이 쌓임) */
  const basket = (x, y, k, big) => {
    const id = 'vnB' + curLid,
      P2 = Math.PI / 2,
      W = '#C8955A',
      D = '#6E4524',
      L = '#E8C48C';
    /* 포도알 네 가지: 보라, 자주, 남보라, 짙은 보라 (왼쪽 위가 밝고 오른쪽 아래가 어두움) */
    let h =
      '<defs>' +
      [
        ['#B79AE8', '#7443AE', '#351A5E'],
        ['#E39AC6', '#9A3C80', '#4A1540'],
        ['#A9A2E6', '#54459E', '#251B58'],
        ['#A182D2', '#5A3290', '#28104A'],
      ]
        .map(
          (c, i) =>
            `<radialGradient id="${id}g${i}" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="${c[0]}"/><stop offset=".45" stop-color="${c[1]}"/><stop offset="1" stop-color="${c[2]}"/></radialGradient><g id="${id}b${i}"><circle r="2.05" fill="url(#${id}g${i})" stroke="${c[2]}" stroke-width=".22"/><ellipse cx="-.68" cy="-.78" rx=".56" ry=".4" transform="rotate(-35 -.68 -.78)" fill="#fff" opacity=".3"/><path d="M.5 1.45Q1.35 1.05 1.5 .2" stroke="#fff" stroke-width=".22" opacity=".35" stroke-linecap="round"/></g>`,
        )
        .join('') +
      '</defs>';
    /* 송이 하나: 어깨가 넓고 끝이 뾰족. 바깥 알부터 그려 가운데가 도톰하게 */
    const bunchB = (bx, by, s, rot, t, sd) => {
      const B = [];
      [3, 4, 5, 4, 4, 3, 2, 1].forEach((n, j) => {
        for (let i = 0; i < n; i++) {
          const u = i - (n - 1) / 2,
            e = sd * 53 + j * 9 + i;
          B.push([
            u * 3.15 + (R(e) - 0.5) * 0.9,
            2 + j * 2.55 + (R(e + 1) - 0.5) * 0.8,
            Math.abs(u) + (j == 7 ? 2 : 0),
            R(e + 2) < 0.16 ? (t + 1) % 4 : t,
          ]);
        }
      });
      B.sort((a, b) => b[2] - a[2]);
      return (
        `<g transform="translate(${f1(bx)} ${f1(by)}) rotate(${rot}) scale(${s})"><path d="M0 -1.8Q.6 -.4 .1 2" stroke="#7A5A30" stroke-width=".9" stroke-linecap="round"/><path d="M-1.2 -1.5L1.3 -2.2" stroke="#7A5A30" stroke-width=".8" stroke-linecap="round"/><path d="M-4.5 2.5Q0 1.5 4.5 2.5Q7.6 8 4.6 13Q1.6 19.5 0 20Q-1.6 19.5 -4.6 13Q-7.6 8 -4.5 2.5Z" fill="#241040"/>` +
        B.map((b) => `<use xlink:href="#${id}b${b[3]}" x="${f1(b[0])}" y="${f1(b[1])}"/>`).join('') +
        '</g>'
      );
    };
    const hy = big ? -43 : -36;
    h += `<g transform="translate(${x} ${y}) scale(${k})"><ellipse cx="1.5" cy=".9" rx="17.5" ry="2.7" fill="#2A190C" opacity=".3"/>`;
    /* 손잡이: 두 가닥을 꼰 모양 */
    {
      const C = curve(
          [
            [-14.6, -15],
            [-13.2, hy * 0.62],
            [-7.6, hy * 0.93],
            [0, hy],
            [7.6, hy * 0.93],
            [13.2, hy * 0.62],
            [14.6, -15],
          ],
          5,
        ),
        d = 'M' + C.map((p) => f1(p[0]) + ' ' + f1(p[1])).join('L');
      h += `<path d="${d}" stroke="${D}" stroke-width="3" stroke-linejoin="round"/><path d="${d}" stroke="${W}" stroke-width="2.3" stroke-linejoin="round"/>`;
      let a = '',
        b = '';
      for (let i = 1; i < C.length - 1; i++) {
        const q = C[i],
          o = C[i - 1],
          n = C[i + 1],
          l = Math.hypot(n[0] - o[0], n[1] - o[1]),
          tx = (n[0] - o[0]) / l,
          ty = (n[1] - o[1]) / l,
          s = `M${f1(q[0] - tx * 0.8 + ty * 1.05)} ${f1(q[1] - ty * 0.8 - tx * 1.05)}L${f1(q[0] + tx * 0.8 - ty * 1.05)} ${f1(q[1] + ty * 0.8 + tx * 1.05)}`;
        i % 2 ? (a += s) : (b += s);
      }
      h += `<path d="${a}" stroke="${D}" stroke-width=".55" stroke-linecap="round"/><path d="${b}" stroke="${L}" stroke-width=".8" stroke-linecap="round"/>`;
    }
    /* 바구니 안쪽 */
    h += `<ellipse cx="0" cy="-15" rx="15" ry="3.6" fill="#3E2613" stroke="${D}" stroke-width=".5"/>`;
    /* 송이: 뒤에서 앞으로 [x, y, 크기, 기울기, 색] */
    (big
      ? [
          [-4.4, -34, 0.6, 30, 3],
          [4.8, -34.4, 0.6, -30, 0],
          [-10, -29, 0.62, 38, 1],
          [10.4, -29, 0.62, -38, 2],
          [0, -33.4, 0.66, -4, 0],
          [-13, -23.4, 0.6, 26, 3],
          [13.2, -23.4, 0.6, -26, 0],
          [-6.6, -27.4, 0.68, 14, 2],
          [6.8, -27.2, 0.68, -15, 1],
          [-4.2, -21.6, 0.62, -12, 0],
          [4.6, -21.4, 0.62, 14, 3],
          [0, -24.6, 0.7, 2, 0],
          [-9.4, -20, 0.56, 8, 1],
          [9.8, -20, 0.56, -8, 2],
        ]
      : [
          [-4.8, -27, 0.56, 30, 3],
          [5, -27, 0.56, -30, 1],
          [0, -27.4, 0.6, 0, 0],
          [-10, -23, 0.58, 32, 0],
          [10.2, -23, 0.58, -34, 3],
          [-5, -21.6, 0.56, 10, 2],
          [5.4, -21.4, 0.56, -12, 0],
          [0, -22.4, 0.62, -3, 1],
        ]
    ).forEach(([a, b, s, t, c], i) => {
      h += bunchB(a, b, s, t, c, i + 1);
    });
    /* 엮은 몸통: 세로 살을 앞뒤로 넘나드는 가로 살. 오른쪽으로 갈수록 어두움 */
    const N = 12,
      M = 6,
      px = (u, v) => (15 - 4.6 * Math.pow(v, 1.4)) * Math.sin(u * P2),
      py = (u, v) => -15 + 14.2 * v + (3.4 - 0.9 * v) * Math.cos(u * P2);
    const edge = (v, r) => {
      const q = [];
      for (let i = 0; i <= 16; i++) {
        const u = -1 + i / 8;
        q.push(f1(px(r ? -u : u, v)) + ' ' + f1(py(u, v)));
      }
      return q.join('L');
    };
    h += `<path d="M${edge(0)}L${edge(1, 1)}Z" fill="#4A2D16" stroke="${D}" stroke-width=".6" stroke-linejoin="round"/>`;
    for (let j = 0; j < M; j++)
      for (let i = 0; i < N; i++) {
        const v = (j + 0.5) / M,
          a = -0.97 + (1.94 * i) / N,
          b = a + 1.94 / N,
          m = (a + b) / 2,
          up = (i + j) % 2,
          sh = m > 0 ? -0.36 * m : -0.12 * -m,
          c = lt(up ? '#D9A868' : '#A87440', sh),
          g = up && i > 0 && i < N - 1 ? 0.05 : -0.02;
        const s = `M${f1(px(a - g, v))} ${f1(py(a, v))}Q${f1(px(m, v))} ${f1(py(m, v) + (up ? 0.35 : -0.1))} ${f1(px(b + g, v))} ${f1(py(b, v))}`;
        h += `<path d="${s}" stroke="${lt(c, -0.42)}" stroke-width="2.35" stroke-linecap="${up ? 'round' : 'butt'}"/><path d="${s}" stroke="${c}" stroke-width="1.8" stroke-linecap="${up ? 'round' : 'butt'}"/>`;
        if (up)
          h += `<path d="${s}" stroke="${lt(c, 0.38)}" stroke-width=".4" stroke-linecap="round" transform="translate(0 -.48)"/>`;
      }
    /* 아래·위 테두리: 꼬아 돌린 굵은 살 */
    [
      [1, 1.9, 18],
      [0, 2.7, 22],
    ].forEach(([v, w, n]) => {
      const e = 'M' + edge(v);
      h += `<path d="${e}" stroke="${D}" stroke-width="${w + 0.7}" stroke-linecap="round" stroke-linejoin="round"/><path d="${e}" stroke="${W}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
      for (let i = 0; i < n; i++) {
        const u = -0.97 + (1.94 * (i + 0.5)) / n,
          X = px(u, v),
          Y = py(u, v),
          q = 0.9 * Math.cos(u * P2) + 0.25,
          c = lt(i % 2 ? L : '#D3A263', u > 0 ? -0.3 * u : 0);
        h += `<path d="M${f1(X - q)} ${f1(Y + w * 0.3)}Q${f1(X - q * 0.1)} ${f1(Y - w * 0.1)} ${f1(X + q)} ${f1(Y - w * 0.32)}" stroke="${D}" stroke-width="${f1(w * 0.5)}" stroke-linecap="round"/><path d="M${f1(X - q)} ${f1(Y + w * 0.3)}Q${f1(X - q * 0.1)} ${f1(Y - w * 0.1)} ${f1(X + q)} ${f1(Y - w * 0.32)}" stroke="${c}" stroke-width="${f1(w * 0.34)}" stroke-linecap="round"/>`;
      }
    });
    /* 테두리 너머로 늘어진 송이와 잎, 덩굴손 */
    h += bunchB(-10.4, -17.4, big ? 0.56 : 0.5, 12, big ? 1 : 2, 21) + (big ? bunchB(10.8, -17.2, 0.5, -10, 2, 22) : '');
    h +=
      raw(-9.8, -17.4, -165, 0.62, 0) +
      raw(-9.6, -17.8, -60, 0.5, 1) +
      raw(big ? 10.4 : 9.8, -17.2, big ? -20 : 30, big ? 0.5 : 0.62, 1) +
      raw(big ? 10 : 9.6, -17.6, big ? -120 : -70, 0.46, 2);
    return h + tendril(big ? 12.4 : 12, -16.8, 105, 7, 1, '#7FA848', 0.5) + '</g>';
  };

  /* ===================== [뻗어 가는 순 끝·껍질·바구니] 끝 ===================== */

  /* =====================================================================
   ★★★ [그리기 본체] ★★★
   y = 몇째 해의 모양인지(1~3). 자란 정도는 모두 Z(지금 장 수의 상태)에서 읽음
   ===================================================================== */
  let DI = 0;
  function year(y) {
    bi = 0;
    curLid = 'v' + ++DI;
    const bare = Z.drop >= 1,
      m = Z.m,
      P = y - 1 + m,
      V = (a) => (y == 1 ? a[0] : le(a[y - 2], a[y - 1], m)),
      so = Math.min(1.999, Z.soil),
      s = [0, 1, 2].map((i) => mx(SO[Math.floor(so)][i], SO[Math.floor(so) + 1][i], so % 1));
    BCK = Z.bc;
    LP = 1;
    let h = '<defs>' + LFD(['#1E6433', '#3F9246', '#72B450', '#AED86C', '#C9B455', '#C97B4E', '#DDA0A8']) + '</defs>';
    if (Z.cld > 0) h += skyArt(Z.cld);
    h += `<ellipse cx="84" cy="177" rx="112" ry="10" fill="${s[0]}"/><ellipse cx="78" cy="172" rx="100" ry="8.6" fill="${s[1]}"/><ellipse cx="72" cy="169.6" rx="80" ry="5.2" fill="${s[2]}"/>`;
    {
      const nl = Math.round(Z.lit);
      for (let i = 0; i < nl; i++)
        h += raw(
          rr(12, 180, 700 + i),
          rr(170, 182, 730 + i),
          rr(0, 360, 760 + i),
          (Z.lit > 14 ? 0.42 : 0.32) + 0.1 * R(790 + i),
          R(800 + i) < 0.5 ? 4 : 5,
          0.5,
        );
      let g = '';
      for (let i = 0; i < Math.round(Z.gr); i++) {
        const x = rr(10, 188, 820 + i),
          b = rr(172, 183, 870 + i);
        g += `M${f1(x)} ${f1(b)}q-.4 -2 -1.6 -3.4M${f1(x)} ${f1(b)}v-4M${f1(x)} ${f1(b)}q.4 -2 1.6 -3`;
      }
      if (g)
        h += `<path d="${g}" stroke="${mx('#8DB35C', '#6F9F48', cp(Z.soil - 1))}" stroke-width=".6" stroke-linecap="round"/>`;
    }
    for (let i = 0; i < Math.round(Z.fl); i++) {
      const x = rr(40, 186, 900 + i),
        b = rr(174, 182, 930 + i),
        c = ['#F2D060', '#F3EDE0', '#E79BB4'][i % 3];
      h += `<path d="M${f1(x)} ${f1(b)}v-4" stroke="#6F9F48" stroke-width=".5"/>`;
      for (let k = 0; k < 5; k++)
        h += `<circle cx="${f1(x + Math.cos(k * 1.257) * 0.95)}" cy="${f1(b - 4.6 + Math.sin(k * 1.257) * 0.95)}" r=".75" fill="${c}"/>`;
      h += `<circle cx="${f1(x)}" cy="${f1(b - 4.6)}" r=".55" fill="#D79A35"/>`;
    }
    h += Z.early || '';
    if (Z.snow > 0) {
      const q = Z.snow;
      h += `<ellipse cx="84" cy="176.6" rx="111" ry="9.8" fill="#F7FAFD" opacity="${f1(0.95 * ss(0, 0.55, q))}"/><ellipse cx="74" cy="172" rx="98" ry="7.6" fill="#fff" opacity="${f1(ss(0.15, 0.7, q))}"/><path d="M20 176q20 -2 44 0M88 180q18 -2 40 0M146 176q14 -1.5 30 0" stroke="#D5E0EB" stroke-width=".8" stroke-linecap="round" opacity="${f1(ss(0.5, 1, q))}"/>`;
    }
    h += WALL + (Z.stake > 0 ? `<path d="M9 173V${BY}" stroke="#C2A47A" stroke-width="2" opacity="${f1(Z.stake)}"/>` : '');
    const wd = `fill="${V(['#C9A77C', '#B89368', '#9C7850'].map((c) => 0)) || mx('#C9A77C', '#9C7850', cp(P / 3))}" stroke="#8A6A46" stroke-width=".5"`,
      beam = `<rect x="10" y="${BY - 2.1}" width="${130 + DW}" height="4.2" rx="1.3" ${wd}/>`;
    // 굵은 가지
    const amp = V([2.6, 3.4, 4.3]);
    const A0 = [
      [8, 172],
      [7, 149],
      [10, 129],
      [8, 107],
      [9, 87],
      [10, 69],
      [17, 57],
      [28, 53],
    ].concat(wind(38, y == 1 ? 118 : 126, 0, amp));
    if (y == 2) A0.push([134, 46], [145, 44]);
    if (y == 3) A0.push([136, 45], [150, 44], [164, 49], [175, 61], [181, 78], [183, 92], [190, 92]);
    if (y == 3) A0.splice(-1, 1, [190, 91]);
    const sv0 = y == 1 ? le(2, 10, m) : V([10, 13, 16]),
      tx = Math.max(0, sv0 * 0.55 - 7);
    A0.forEach((q) => {
      q[0] += Z.dx * cp((q[1] - 90) / 77) + tx * cp((q[1] - 56) / 20);
    });
    const A = setLim(mcurve(A0), Z.lA, y == 3 ? Math.min(1, Z.bA) : Z.bA);
    A.flat = 1;
    const sv = y == 1 ? le(2, 10, m) : V([10, 13, 16]),
      top = y == 1 ? le(1.5, 5.2, m) : V([5.2, 7.4, 9.2]);
    const wA =
      y == 1
        ? [
            [0, sv],
            [0.35, sv * 0.8],
            [0.5, top],
            [1, 1.5],
          ]
        : y == 2
          ? [
              [0, sv],
              [0.3, sv * 0.82],
              [0.45, top],
              [0.85, top * 0.7],
              [1, 1.6],
            ]
          : [
              [0, sv],
              [0.22, sv * 0.84],
              [0.34, top],
              [0.66, top * 0.66],
              [0.72, 5],
              [1, 1.5],
            ];
    const gA =
      y == 1
        ? [
            [0, P],
            [0.7, P],
            [1, Z.au],
          ]
        : y == 2
          ? [
              [0, P],
              [0.8, P],
              [1, Z.au],
            ]
          : [
              [0, P],
              [0.6, P],
              [0.74, P - 1],
              [0.9, Math.max(0, P - 2)],
              [1, 0],
            ];
    const Ls = [];
    let B, Cc, S;
    // 왼쪽: 해마다 하나씩, 그림 끝에서 잘림
    const L1 = setLim(
        mcurve([
          [8, 102],
          [5, 89],
          [0, 80],
          [-7, 75],
        ]),
        Z.lK,
      ),
      L2 = setLim(
        mcurve([
          [8, 116],
          [4, 105],
          [-1, 99],
          [-7, 96],
        ]),
        Z.lB,
      ),
      L3 = setLim(
        mcurve([
          [10, 78],
          [6, 64],
          [0, 55],
          [-7, 51],
        ]),
        Z.lC,
      );
    const K = setLim(
      mcurve([
        [10, 72],
        [10, 58],
        [6, 46],
        [-1, 37],
        [-7, 33],
      ]),
      Z.lK,
    );
    Ls.push([
      K,
      limb(
        K,
        [
          [0, y == 1 ? le(1.6, 4, m) : V([4, 5.4, 8])],
          [1, y == 1 ? le(0.9, 1.6, m) : V([1.6, 2.4, 3.6])],
        ],
        [
          [0, P],
          [0.6, P],
          [1, Math.max(Math.min(1, P), P - 1)],
        ],
      ),
    ]);
    if (y == 3)
      Ls.push([
        L3,
        limb(
          L3,
          [
            [0, 3.6],
            [1, 1.8],
          ],
          [
            [0, 1],
            [0.6, 1],
            [1, 0],
          ],
        ),
      ]);
    if (y > 1)
      Ls.push([
        L2,
        limb(
          L2,
          y == 2
            ? [
                [0, 3],
                [1, 1.6],
              ]
            : [
                [0, le(3, 5, m)],
                [1, le(1.6, 3, m)],
              ],
          y == 2
            ? [
                [0, m],
                [0.6, m],
                [1, 0],
              ]
            : [
                [0, 1 + m],
                [1, 1 + m],
              ],
        ),
      ]);
    Ls.push([
      L1,
      limb(
        L1,
        [
          [0, y == 1 ? le(1.4, 3.4, m) : V([3.4, 4.6, 6.8])],
          [1, y == 1 ? le(0.8, 1.8, m) : V([1.8, 2.8, 4.2])],
        ],
        [
          [0, P],
          [1, P],
        ],
      ),
    ]);
    if (y > 1) {
      const P0 = [
        [9, 88],
        [20, 84],
        [33, 76],
        [45, 65],
      ].concat(wind(54, y == 2 ? 120 : 126, Math.PI, amp + 0.5));
      if (y == 3) P0.push([134, 43], [141, 44]);
      B = setLim(mcurve(P0), y == 3 ? Z.lB3 : Z.lB, y == 3 ? 0.9 : 0);
      Ls.push([
        B,
        limb(
          B,
          y == 2
            ? [
                [0, le(3, 4.8, m)],
                [0.5, le(2.4, 3.6, m)],
                [1, 1.4],
              ]
            : [
                [0, le(4.8, 7.4, m)],
                [0.5, le(3.6, 5.6, m)],
                [1, le(1.4, 2, m)],
              ],
          y == 2
            ? [
                [0, m],
                [0.65, m],
                [1, Z.au * m],
              ]
            : [
                [0, 1 + m],
                [0.8, 1 + m],
                [1, Math.min(1, 0.5 + m)],
              ],
        ),
      ]);
    }
    if (y == 3) {
      Cc = setLim(
        mcurve(
          [
            [35, 76],
            [49, 73],
            [63, 67],
            [75, 58],
          ].concat(wind(84, 112, Math.PI / 2, amp), [
            [123, 43],
            [136, 33],
            [152, 27],
            [168, 28],
            [181, 37],
            [187, 50],
            [191, 57],
            [195, 51],
          ]),
        ),
        Z.lC,
      );
      S = setLim(
        mcurve([
          [143, 44],
          [151, 51],
          [157, 66],
          [157, 86],
          [158, 106],
          [163, 119],
          [170, 114],
        ]),
        Z.lS,
      );
      Ls.unshift(
        [
          Cc,
          limb(
            Cc,
            [
              [0, 4.8],
              [0.5, 4],
              [0.8, 2.8],
              [1, 1.2],
            ],
            [
              [0, 1],
              [0.7, 1],
              [1, 0],
            ],
          ),
        ],
        [
          S,
          limb(
            S,
            [
              [0, 3.6],
              [1, 1.2],
            ],
            [
              [0, 1],
              [0.5, 1],
              [1, 0],
            ],
          ),
        ],
      );
    }
    const LA = limb(A, wA, gA);
    const TW = [
      [A, 52, -30, 20, 1],
      [A, 92, 24, 18, 1],
      [A, 72, -16, 24, 2],
      [A, 108, 34, 22, 2],
      [B, 64, 18, 22, 2],
      [A, 42, -38, 22, 3],
      [A, 82, 12, 27, 3],
      [B, 100, -12, 25, 3],
      [Cc, 120, -14, 17, 3],
    ]
      .filter((q) => q[4] <= y && q[0])
      .map(([C, x, a, L, by], i) => {
        const g = y - by,
          p = nearest(C, x),
          k = 1 + 0.12 * g,
          t = (a * Math.PI) / 180,
          q = [p[0] + Math.sin(t) * L * k * 0.5 - (i % 2 ? 1.5 : -1.5), p[1] - Math.cos(t) * L * k * 0.5],
          e = [p[0] + Math.sin(t) * L * k * 1.05, p[1] - Math.cos(t) * L * k * 0.95];
        const T =
          by < y
            ? setLim(curve([[p[0], p[1]], q, e]), Z.lT, 0.4)
            : Z.prune > 0
              ? setLim(curve([[p[0], p[1]], q, e]), 0, 1 - 0.6 * Z.prune)
              : setLim(curve([[p[0], p[1]], q, e]), p.g * Z.lT);
        return {
          C: T,
          a,
          g,
          l: limb(
            T,
            [
              [0, [1.9, 2.8, 4][g]],
              [1, [0.9, 1.2, 1.7][g]],
            ],
            [
              [0, g + m],
              [0.7, g + m],
              [1, g + 0.8 * Z.au],
            ],
          ),
        };
      });
    const VA = [(f, e) => (R(e) < 0.68 ? 0 : 1), (f, e) => (R(e) < 0.72 ? 1 : 2), (f, e) => (f > 0.45 || R(e) < 0.45 ? 3 : 2)];
    const lo = y == 1 ? 1 : 0,
      vOld = (f, e) => (f > 0.72 ? 3 : R(e) < 0.5 ? lo : lo + 1),
      vNew = (f, e) => (f > 0.6 ? 3 : R(e) < 0.45 ? 3 : R(e) < 0.8 ? 2 : 1);
    // 뒤쪽 잎 순
    let bk = '',
      ft = '';
    {
      const n = [12, 19, 26][y - 1],
        xe = [116, 130, 136][y - 1];
      for (let i = 0; i < n; i++) {
        const e = 2000 + y * 0 + i * 31,
          x = 27 + ((xe - 27) * (i + 0.5)) / n + (R(e) - 0.5) * 3,
          oc = y == 3 ? i % 5 : i % 3,
          src = y == 3 && oc == 3 ? Cc : y > 1 && oc == 1 ? B : A,
          ag = src == Cc ? 1 : src == B ? y - 1 : y,
          p = nearest(src || A, Math.max(src == A ? 32 : src == B ? 56 : 86, x));
        bk += sprig(p[0], p[1], (R(e + 1) - 0.5) * 80, rr(14, [20, 25, 29][y - 1], e + 2), (R(e + 3) - 0.5) * 60, {
          n: 4,
          k: [1.05, 1.12, 1.22][ag - 1],
          e,
          f: i % 2,
          v: VA[3 - ag],
        });
      }
    }

    let up = '';
    // 지붕 위로 솟아 활처럼 휘는 새 순
    const tip = (f, e) => (f > 0.45 ? 3 : 2);
    ({
      1: [
        [46, -14, 27, -60],
        [72, -6, 31, 50],
        [100, 12, 28, 65],
      ],
      2: [
        [38, -14, 30, -55],
        [60, -6, 35, -45],
        [80, 5, 37, 50],
        [102, 10, 34, -40],
        [126, 22, 30, 70],
      ],
      3: [
        [36, -16, 33, -55],
        [54, -8, 39, -45],
        [70, 2, 42, 40],
        [88, -5, 43, -40],
        [104, 8, 40, 50],
        [118, 14, 36, 55],
      ],
    })[y].forEach(([x, a, L, bd], i) => {
      const p = nearest(A, x);
      up += sprig(p[0], p[1] - 3, a, L, bd, { n: 6, k: 0.72, e: 5000 + i * 41, v: tip, t: 3, tl: 10, w: 1 });
    });
    TW.forEach((t, i) => {
      const T = t.C,
        e = 5600 + i * 47,
        p = T[T.length - 1],
        m = at(T, 0.5);
      up += sprig(p[0], p[1], t.a, 17, i % 2 ? 50 : -50, { n: 5, k: 0.66, e: e + 20, v: tip, t: 2, tl: 8.5, w: 1 });
    });
    {
      const n = [8, 10, 13][y - 1];
      for (let i = 0; i < n; i++) {
        const e = 8300 + i * 37,
          f = i % 2,
          p = f ? at(K, 0.25 + 0.7 * (i / n)) : nearest(A.slice(Math.floor(A.length * 0.3)), 10 + (20 * i) / n),
          ag = i % 4 == 3 ? Math.max(1, y - 1) : y;
        bk += sprig(p[0], p[1], -32 + R(e + 1) * 64, rr(13, [20, 25, 29][y - 1], e + 2), (R(e + 3) - 0.5) * 60, {
          n: 4,
          k: [1.05, 1.12, 1.22][ag - 1],
          e,
          f: i % 2,
          v: VA[3 - ag],
        });
      }
      ({
        1: [
          [0.75, -12, 24, -40],
          [0.35, 8, 28, 40],
        ],
        2: [
          [0.8, -10, 28, -40],
          [0.5, -4, 33, 40],
          [0.15, 14, 32, 40],
        ],
        3: [
          [0.85, -10, 28, -35],
          [0.6, -6, 34, 35],
          [0.35, 4, 38, -40],
          [0.1, 16, 36, 40],
        ],
      })[y].forEach(([f, a, L, bd], i) => {
        const p = at(K, f);
        up += sprig(p[0], p[1], a, L, bd, { n: 6, k: 0.72, e: 8800 + i * 41, v: tip, t: 3, tl: 9, w: 1 });
      });
    }
    h += TW.map((t) => t.l.b + t.l.f).join('') + up + bk;
    if (sv > 4) {
      const ac = AGE[P],
        w = sv * 0.55,
        fl = y == 1 ? 3 * m : V([3, 5.5, 8.5]),
        bx = 8 + Z.dx + tx,
        W2 = sv * 0.5,
        p = (f, yb) => `M${f1(bx + w * f * 0.8)} 158Q${f1(bx + w * f)} 167 ${f1(bx + (W2 + fl * (f > 0 ? 1.5 : 0.9)) * f)} ${yb}`;
      const lx = 8 + Z.dx * 0.9 + tx - 1;
      h += `<path d="M${f1(lx - W2 * 0.6)} 146C${f1(lx - W2)} 160 ${f1(bx - W2 - fl * 0.3)} 169 ${f1(bx - W2 - fl)} 174L${f1(bx - W2 * 0.3)} 176L${f1(bx + W2 * 0.6)} 175.4L${f1(bx + W2 + fl * 1.6)} 174.8C${f1(bx + W2 + fl * 0.5)} 170 ${f1(lx + W2 + 0.4)} 163 ${f1(lx + W2 * 0.6)} 146Z" fill="${ac}" stroke="${lt(ac, -0.38)}" stroke-width=".5"/><path d="M${f1(lx + W2 * 0.6)} 150C${f1(lx + W2 * 0.8)} 163 ${f1(bx + W2 + fl * 0.2)} 171 ${f1(bx + W2 + fl * 0.7)} 175L${f1(bx + W2 + fl * 1.6)} 174.8C${f1(bx + W2 + fl * 0.5)} 170 ${f1(lx + W2 + 0.4)} 163 ${f1(lx + W2 * 0.6)} 146Z" fill="${lt(ac, -0.28)}"/>`;
      Z.root = `<path d="${p(-0.75, 172.6)}${p(-0.2, 174.6)}${p(0.35, 174)}${p(0.8, 173.8)}" stroke="${lt(ac, -0.5)}" stroke-width="${f1(0.4 + 0.2 * P)}" stroke-linecap="round"/><path d="${p(-0.5, 173.4)}${p(0.1, 173.8)}" stroke="${lt(ac, 0.2)}" stroke-width=".7" stroke-linecap="round"/><path d="M${f1(bx - W2 - fl - 3)} 175.2Q${f1(bx - W2)} 173.8 ${f1(bx)} 174.8T${f1(bx + W2 + fl * 1.6 + 3)} 175Q${f1(bx)} 179.5 ${f1(bx - W2 - fl - 3)} 175.2Z" fill="${s[1]}"/>`;
    }
    h +=
      LA.b +
      Ls.map((l) => l[1].b).join('') +
      beam +
      Ls.map((l) => l[1].f).join('') +
      LA.f +
      (Z.ch > 95 ? bark(A, P, 3, 52, y == 1 ? 0 : y == 2 ? m : 1) + bark(A, P * 0.55, 56, Math.min(A.length - 2, 150), 0) : '') +
      (Z.root || '') +
      (Z.bsk > 0 ? basket(74, Z.bsk > 1 ? 179.5 : 178, Z.bsk > 1 ? 1.45 : 1.12, Z.bsk > 1) : '');
    if (Z.spur > 0) {
      const spur = (p, a, l, bud) => {
        const qx = p[0] + Math.sin(a) * l,
          qy = p[1] - 1 - Math.cos(a) * l;
        h += `<path d="M${f1(p[0])} ${f1(p[1])}L${f1(qx)} ${f1(qy)}" stroke="#5e4330" stroke-width="2.5"/><path d="M${f1(p[0])} ${f1(p[1])}L${f1(qx)} ${f1(qy)}" stroke="#94704A" stroke-width="1.8"/><ellipse cx="${f1(qx)}" cy="${f1(qy)}" rx="1.25" ry=".8" fill="#EAD9B5" stroke="#8A6A46" stroke-width=".3"/>`;
        if (bud > 0.05)
          h +=
            raw((p[0] + qx) / 2 + 0.5, (p[1] + qy) / 2, -120, 0.4 * bud, 6) +
            raw((p[0] + qx) / 2 + 0.5, (p[1] + qy) / 2, -60, 0.36 * bud, 6);
      };
      [36, 43, 55, 60, 72, 80, 87, 99, 106, 116].forEach((x, i) => {
        if (Z.spur >= ((i * 7) % 10) / 10)
          spur(
            nearest(A, x),
            ((R(60 + i) - 0.5) * 95 * Math.PI) / 180,
            [3, 6.5, 4, 8, 2.6, 5.5, 3.4, 7, 3, 5][i],
            ss(R(i + 70) * 0.7, R(i + 70) * 0.7 + 0.3, Z.bud),
          );
      });
      [
        [0.35, 50, 4.5],
        [0.62, -20, 6],
      ].forEach(([f, d, l], i) => {
        if (Z.spur >= 0.3 + 0.4 * i) spur(at(K, f), (d * Math.PI) / 180, l, Z.bud);
      });
      LP = 1;
      if (Z.stk > 0)
        for (let i = 0; i < Math.round(9 * Z.stk); i++) {
          const x = rr(40, 120, 1100 + i),
            yy = rr(171, 180, 1120 + i),
            a = rr(-0.5, 0.5, 1140 + i);
          h += `<path d="M${f1(x)} ${f1(yy)}l${f1(9 * Math.cos(a))} ${f1(4 * Math.sin(a))}" stroke="#8A6845" stroke-width="1" stroke-linecap="round"/>`;
        }
    }
    if (Z.snow > 0.05)
      h +=
        snowTop(
          [
            [A, (k) => k[0] > 17 && k[1] < 62, top * 0.45],
            [K, () => 1, V([4, 5.4, 8]) * 0.3],
            [L1, () => 1, 1.4],
          ],
          Z.snow,
        ) + (Z.fall > 0 ? flakes(Z.fall) : '');
    const TIP = [A, B, Cc, S, K, L1, L2, L3]
      .filter((C, i) => C && C.D && (i < 5 || (i >= 5 && y >= [1, 2, 3][i - 5])))
      .map(tipArt)
      .join('');
    // 송이: 순에 달려 잎 사이사이로. 높이를 서로 다르게
    const G = [0, 0.54, 0.65, 0.76];
    const BS = {
      1: [
        [34, 5],
        [44, 13],
        [55, 1],
        [65, 8],
        [76, 17],
        [87, 3],
        [97, 11],
        [107, 1],
        [116, 8],
      ],
      2: [
        [34, 3],
        [43, 12],
        [53, 1],
        [63, 9, 1],
        [73, 17],
        [83, 2],
        [92, 11],
        [102, 1, 1],
        [111, 15],
        [120, 5],
      ],
      3: [
        [34, 3],
        [43, 12],
        [53, 1],
        [63, 10, 2],
        [73, 18],
        [84, 2],
        [94, 12],
        [104, 0, 1],
        [111, 17, 2],
        [121, 4],
      ],
    }[y];
    let b0 = '',
      b1 = '';
    BS.forEach(([x, l, ga], i) => {
      const p = nearest(A, x),
        q = bunch([p[0], BY + [1.5, 3, 4.5][y - 1]], l, G[ga || y] * rr(0.95, 1.05, 40 + i));
      if (i % 2) b0 += q;
      else b1 += q;
    });
    const UP = {
      1: [],
      2: [
        [50, 40],
        [82, 39],
        [107, 37],
      ],
      3: [
        [46, 39],
        [69, 35],
        [92, 38],
        [112, 33],
      ],
    }[y];
    UP.forEach(([x, yy], i) => {
      nearest(A, x);
      const q = bunch([mvx(x), yy - 4], 1, G[y - 1]);
      if (q) b1 += `<path d="M${f1(mvx(x))} ${BY}V${yy - 4}" stroke="#7FA848" stroke-width=".9"/>` + q;
    });
    if (y == 2) b1 += bunch(nearest(A, 134), 4, G[1]);
    h += b0;
    // 앞쪽 잎: 송이 사이를 살짝 가림. 아래는 틔움
    {
      const n = [9, 14, 19][y - 1],
        xe = [114, 130, 136][y - 1];
      for (let i = 0; i < n; i++) {
        const e = 3000 + i * 37,
          x = 32 + ((xe - 32) * (i + 0.5)) / n + (R(e) - 0.5) * 4,
          oc = i % 3,
          src = y == 3 && oc == 2 ? Cc : y > 1 && oc == 1 ? B : A,
          ag = src == Cc ? 1 : src == B ? y - 1 : y,
          p = nearest(src, Math.max(src == A ? 32 : src == B ? 56 : 86, x)),
          dn = i % 3 == 1;
        ft += sprig(
          p[0],
          dn ? BY + 2 : p[1] - [2, 4, 5][y - 1],
          dn ? (R(e + 1) < 0.5 ? -1 : 1) * rr(135, 170, e + 2) : (R(e + 1) - 0.5) * 100,
          dn ? rr(12, 18, e + 3) : rr(10, 18, e + 3),
          (R(e + 4) - 0.5) * 50,
          { n: 3, k: 0.98, e, f: i % 2, v: VA[3 - ag] },
        );
      }
    }
    for (let i = 0; i < [4, 5, 6][y - 1]; i++) {
      const e = 9100 + i * 31,
        ag = i % 3 == 2 ? Math.max(1, y - 1) : y,
        p = i % 2 ? at(K, 0.2 + 0.13 * i) : [9 + i * 4, 58 - i];
      ft += sprig(p[0], p[1], -55 + R(e + 1) * 110, rr(9, 15, e + 2), (R(e + 3) - 0.5) * 50, {
        n: 3,
        k: 1.05,
        e,
        f: i % 2,
        v: VA[3 - ag],
      });
    }
    h += b1 + ft;
    {
      const hang = (f, x, y0, sz, e) => {
        const p = at(K, f),
          q = bunch([x, y0], 1.5, sz);
        if (q)
          h +=
            `<path d="M${f1(p[0])} ${f1(p[1])}Q${f1((p[0] + x) / 2)} ${f1(Math.min(p[1], y0) - 3)} ${x} ${y0}" stroke="#7FA848" stroke-width=".9"/>` +
            q +
            leafU(x - 1.5, y0 + 0.5, -160, 0.8, [2, 1, 0][y - 1], 0.85) +
            leafU(x + 1.5, y0, -35, 0.7, [3, 2, 1][y - 1], 0.85);
      };
      hang(0.3, 8, 47, G[y] * 0.95, 1);
      if (y == 3) hang(0.55, 14, 29, G[2], 2);
    }
    // 왼쪽 잎
    const lf = (C, f0, n, e0, v, k) => {
      let o = '';
      for (let i = 0; i < n; i++) {
        const e = e0 + i * 23,
          p = at(C, f0 + ((0.98 - f0) * (i + 0.5)) / n);
        o += sprig(p[0], p[1], rr(-50, 60, e), rr(9, 15, e + 1), (R(e + 2) - 0.5) * 50, { n: 3, k, e, f: i % 2, v });
      }
      return o;
    };
    h += lf(L1, 0.2, [3, 4, 5][y - 1], 4000, VA[3 - y], 0.95);
    if (y > 1) h += lf(L2, 0.45, y == 2 ? 2 : 3, 4200, y == 2 ? vNew : vOld, 0.85);
    if (y == 3) h += lf(L3, 0.3, 4, 4400, vNew, 0.9);
    const end = (C, a, L, bd, e) => {
      const p = C[C.lim];
      LP = ss(10, 50, C.T - C.Q);
      if (bare || Z.prune > 0) return '';
      return sprig(p[0], p[1], a, L, bd, { n: 4, k: 0.55, e, v: () => 3, t: 2, tl: 8, w: 1 });
    };
    if (y == 1) h += end(A, 75, 13, 30, 5300);
    if (y == 2) h += end(A, 80, 16, 50, 5310);
    if (y == 3) {
      const along = (C, f0, f1_, n, e0, k, L) => {
        let o = '';
        for (let i = 0; i < n; i++) {
          const e = e0 + i * 29,
            p = at(C, f0 + ((f1_ - f0) * (i + 0.5)) / n),
            q = at(C, Math.min(1, f0 + ((f1_ - f0) * (i + 0.5)) / n + 0.03)),
            d = Math.atan2(q[0] - p[0], -(q[1] - p[1])) * 57.3;
          const a = d + (i % 2 ? 1 : -1) * rr(40, 75, e);
          LP = p.g ?? 1;
          const gl = grow(e);
          o +=
            p[0] > 184
              ? gl < 0.1
                ? ''
                : leafU(p[0], p[1], i % 2 ? 200 : 120, k * 0.8 * gl, 2, 0.85)
              : sprig(p[0], p[1], a, rr(L * 0.8, L * 1.2, e + 1), (R(e + 2) - 0.5) * 60, { n: 3, k, e, f: i % 2, v: vNew });
        }
        return o;
      };
      h +=
        along(Cc, 0.6, 0.95, 13, 6000, 0.82, 9) +
        along(A, 0.75, 0.97, 12, 6300, 0.88, 9.5) +
        along(S, 0.08, 0.93, 13, 6600, 0.8, 9);
      // 묵은 가지에서 난 새 줄기
      [
        [134, -10, 24, -45],
        [146, -2, 23, 45],
        [157, 8, 22, -50],
        [169, 18, 21, 55],
        [179, 32, 16, 40],
      ].forEach(([x, a, L, bd], i) => {
        const p = nearest(Cc, x);
        h += sprig(p[0], p[1], a, L, bd, { n: 5, k: 0.62, e: 7200 + i * 43, v: tip, t: 2, tl: 9, w: 1 });
      });
      const o1 = at(A, 0.8),
        o2 = at(Cc, 0.76);
      h +=
        sprig(o1[0], o1[1], 35, 17, -60, { n: 5, k: 0.62, e: 7000, v: tip, t: 2, tl: 9, w: 1 }) +
        sprig(o2[0], o2[1], -8, 15, 70, { n: 4, k: 0.6, e: 7050, v: tip, t: 2, tl: 8, w: 1 });
      const bw = (f, l, z, st) => {
        BCK = 1.3 * ln(st, 1188, Z.ch);
        const p = f();
        h += bunch(p, l, z);
      };
      [
        [() => nearest(A, 135), 4, G[2], 1090],
        [() => at(A, 0.93), 1, G[1], 1132],
        [() => at(S, 0.38), 2, G[1], 1146],
        [() => at(S, 0.74), 1, G[1], 1154],
        [() => at(Cc, 0.79), 2, G[1], 1098],
        [() => at(Cc, 0.91), 3, G[1], 1104],
      ].forEach((q) => bw(...q));
      h += end(A, 20, 10, -40, 5400) + end(S, 15, 11, 40, 5420) + end(Cc, 5, 9, -60, 5440);
      const z = Z.sp;
      if (Z.ch >= 1170) h += `<circle cx="164" cy="177" r="1.7" fill="#70489E" stroke="#46225f" stroke-width=".3"/>`;
      if (z > 0)
        h +=
          `<g transform="translate(170 177) scale(${f1(0.2 + 0.8 * z)}) translate(-170 -177)"><path d="M170 177q-.6 -5 .3 -9" stroke="#93C95F" stroke-width="1.2" stroke-linecap="round"/>` +
          raw(170.3, 168.4, -160, 0.55, 3) +
          raw(170.3, 168.4, -22, 0.6, 3) +
          raw(170.3, 168, -90, 0.32, 6) +
          '</g>';
    }
    // 어린 줄기의 잎과 덩굴손 (첫해, 시렁에 오른 뒤 차츰 짐)
    if (y == 1 && Z.J > 0)
      for (let i = 0; i < 9; i++) {
        const yy = 154 - i * 10.5,
          q = A.filter((p) => p[1] > 50).reduce((b, p) => (Math.abs(p[1] - yy) < Math.abs(b[1] - yy) ? p : b));
        LP = (q.g ?? 1) * ss(i * 0.06, i * 0.06 + 0.4, Z.J);
        const sd = i % 2 ? 1 : -1;
        h += sprig(q[0], q[1], sd * rr(48, 70, 9600 + i), rr(10, 15, 9620 + i), sd * 20, {
          n: 3,
          k: rr(0.75, 1.05, 9640 + i),
          e: 9500 + i * 7,
          f: i % 2,
          v: VA[2],
          t: 2,
          tl: 7,
        });
      }
    h += TIP;
    return h;
  }

  /* ===================== [그리기 본체] 끝 ===================== */

  /* =====================================================================
   ★★★ [시간표] ★★★
   읽은 장 수(c) → 그림 상태(Z). ln(시작 장, 끝 장, c)는 그 사이에 0에서 1로 바뀜
   ===================================================================== */
  const PITQ = 'M-4 0C-4-2.5 .8-3 4.2-.7L5.4 0L4.2 .7C.8 3-4 2.5-4 0Z';
  function earlyArt(c) {
    let h = '';
    const X = 22,
      o = ss(1, 5, c) * (1 - ss(48, 78, c)),
      W = '#F6F0DA';
    if (c < 90) h += `<ellipse cx="${X}" cy="171.5" rx="17" ry="3.6" fill="#B58C63" opacity="${f1(1 - ss(55, 88, c))}"/>`;
    if (o > 0.03) {
      h += `<g opacity="${f1(o)}"><ellipse cx="${X + 4}" cy="180.5" rx="38" ry="8.8" fill="#8F6740" opacity=".9"/>`;
      const r = ss(3, 26, c),
        l = ss(12, 55, c);
      h += `<path d="M${X} 172Q${X + 1.5} ${f1(172 + 8 * r)} ${X} ${f1(172 + 15 * r)}" stroke="${W}" stroke-width="${f1(1 + 0.8 * l)}" stroke-linecap="round"/>`;
      [
        [4, -17, 3],
        [5.5, 18, 3.5],
        [8, -12, 3],
        [9.5, 13, 2.5],
        [12, -7, 1.6],
        [13, 7, 1.2],
      ].forEach(([d, x, y], i) => {
        const q = ss(i * 0.1, i * 0.1 + 0.5, l);
        if (d < 15 * r && q > 0.05)
          h += `<path d="M${X} ${172 + d}q${f1(x * 0.4 * q)} .3 ${f1(x * q)} ${f1(y * q)}" stroke="${W}" stroke-width=".7" stroke-linecap="round"/>`;
      });
      h += '</g>';
    }
    if (c < 34) {
      const u = c / 30,
        up = ss(0.15, 0.35, u),
        hk = 1 - ss(0.5, 0.8, u),
        H = (6 + 13 * ss(0.25, 1, u)) * up,
        ex = X + 5 * hk,
        ey = 170 - H + 5 * hk;
      if (up > 0.03) {
        h += `<path d="M${X} 171V${f1(170 - H + 3 * hk)}Q${f1(X + 0.6 * hk)} ${f1(170 - H - 3 * hk)} ${f1(ex)} ${f1(ey)}" stroke="#AFD877" stroke-width="2.4" stroke-linecap="round"/>`;
        if (u > 0.3) {
          const s = (a, c2) =>
            `<path transform="translate(${f1(ex)} ${f1(ey)}) rotate(${f1(a)}) scale(${f1(0.8 + 0.6 * (1 - hk))})" d="M0 0C2-3 8-3.4 10 0C8 3.4 2 3 0 0Z" fill="${c2}"/>`;
          h += s(le(-150, 80, hk), '#B7E07A') + s(le(-30, 100, hk), '#A6D86B');
        }
        if (u < 0.8)
          h += `<path transform="translate(${f1(ex + 1.5 * hk)} ${f1(ey + (u > 0.55 ? -4 : 7))}) rotate(${u > 0.55 ? -60 : 90}) scale(1.2)" d="${PITQ}" fill="#8B5A3A" stroke="#5B3820" stroke-width=".5"/>`;
        if (u > 0.8) h += raw(ex, ey, -95, 0.5 * ss(0.8, 1, u), 6);
      } else
        h += `<path transform="translate(${X} ${f1(168.6 - u * 3)}) rotate(-18) scale(1.6)" d="${PITQ}" fill="#8B5A3A" stroke="#5B3820" stroke-width=".5"/>`;
    } else if (c < 75) {
      const k = 1 - ss(52, 75, c),
        s = (a, c2) =>
          `<path transform="translate(${X - 0.3} 152.5) rotate(${a}) scale(${f1(1.4 * k)})" d="M0 0C2-3 8-3.4 10 0C8 3.4 2 3 0 0Z" fill="${mx('#D8C866', c2, k)}"/>`;
      Z.cot = s(-155, '#B4E07A') + s(-25, '#A5D86B');
    }
    return h;
  }
  function draw(ch) {
    ch = Math.max(0, Math.min(1189, ch));
    const c = ch;
    Z = {
      ch,
      m: 1,
      lA: 1,
      bA: 0,
      lB: 1,
      lB3: 1,
      lC: 1,
      lS: 1,
      lK: 1,
      lT: 1,
      G: 1,
      Gu: 1,
      Gw: 1,
      au: 0,
      drop: 0,
      prune: 0,
      hv: 0,
      bc: 1.3,
      spur: 0,
      bud: 0,
      stk: 0,
      stake: 0,
      J: 0,
      dx: 0,
      lit: 0,
      gr: 0,
      fl: 0,
      soil: 0,
      sp: 0,
      cot: '',
      cld: 0,
      snow: 0,
      fall: 0,
      bsk: 0,
    };
    let y;
    if (c <= 260) {
      y = 1;
      const f = c < 34 ? 0 : c < 104 ? le(0.065, 0.42, ln(34, 104, c)) : le(0.42, 1, ln(104, 214, c));
      Object.assign(Z, {
        m: ss(40, 258, c),
        lA: f,
        lK: ln(106, 215, c),
        lT: ln(150, 225, c),
        G: ln(112, 226, c),
        Gu: ln(160, 245, c),
        bc: 1.3 * ln(186, 259, c),
        J: ss(36, 48, c) * (1 - ss(140, 205, c)),
        dx: 14 * (1 - ss(45, 170, c)),
        stake: 1 - ss(200, 245, c),
      });
      Z.early = earlyArt(c);
    } else if (c < 425) {
      y = 1;
      const d = ln(272, 335, c);
      Object.assign(Z, {
        au: ln(261, 310, c),
        drop: d,
        hv: c >= 292 ? 1 : 0,
        bsk: c >= 292 && c < 334 ? 1 : 0,
        cld: ln(326, 342, c) * (1 - ln(370, 386, c)),
        fall: ln(334, 344, c) * (1 - ln(364, 376, c)),
        snow: ln(337, 364, c) * (1 - ln(374, 394, c)),
        prune: ln(390, 421, c),
        spur: ln(390, 421, c),
        stk: ln(391, 420, c),
        lit: 34 * d,
        soil: 0.55 * ln(285, 425, c),
        bud: 0,
      });
    } else if (c <= 929) {
      y = 2;
      const q = ln(425, 900, c);
      Object.assign(Z, {
        m: q,
        bA: 0.86,
        lA: ln(600, 850, c),
        lB: ln(436, 790, c),
        lT: ln(500, 800, c),
        G: ln(430, 745, c),
        Gu: ln(610, 860, c),
        bc: 1.3 * ln(735, 928, c),
        spur: 1 - ln(560, 640, c),
        bud: ln(423, 440, c),
        stk: 1 - ln(425, 450, c),
        lit: le(34, 8, ln(425, 500, c)),
        gr: 20 * ln(440, 800, c),
        soil: le(0.55, 1, q),
      });
    } else if (c < 989) {
      y = 2;
      const d = ln(934, 950, c);
      Object.assign(Z, {
        au: ln(930, 944, c),
        drop: d,
        hv: c >= 939 ? 1 : 0,
        bsk: c >= 939 && c < 950 ? 2 : 0,
        cld: ln(944, 956, c) * (1 - ln(967, 979, c)),
        fall: ln(950, 957, c) * (1 - ln(966, 973, c)),
        snow: ln(952, 965, c) * (1 - ln(970, 981, c)),
        prune: ln(978, 988, c),
        spur: ln(978, 988, c),
        stk: ln(979, 988, c),
        lit: le(8, 34, d),
        gr: le(20, 12, d),
        soil: le(1, 1.55, ln(935, 988, c)),
        lA: c < 978 ? 1 : 0,
        bA: le(1, 0.9, ln(978, 988, c)),
      });
    } else {
      y = 3;
      const q = ln(989, 1180, c),
        lc = c < 1066 ? 0.36 * ln(1002, 1056, c) : le(0.36, 1, ln(1066, 1122, c));
      Object.assign(Z, {
        m: q,
        bA: 0.66,
        lA: ln(1080, 1148, c),
        lC: lc,
        lB3: ln(1000, 1060, c),
        lS: ln(1122, 1176, c),
        lT: ln(1000, 1070, c),
        G: ln(990, 1084, c),
        Gu: ln(1035, 1130, c),
        Gw: ln(1070, 1176, c),
        bc: 1.3 * ln(1085, 1186, c),
        spur: 1 - ln(1012, 1040, c),
        bud: ln(988, 996, c),
        stk: 1 - ln(989, 998, c),
        lit: le(34, 14, ln(989, 1022, c)),
        gr: le(12, 38, ln(992, 1100, c)),
        fl: 11 * ln(1020, 1160, c),
        soil: le(1.55, 2, q),
        sp: ln(1180, 1189, c),
      });
    }
    return year(y) + (Z.cot || '');
  }

  /* ===================== [시간표] 끝 ===================== */

  /* =====================================================================
   ★★★ [등록] ★★★
   ns=1: 완성 때 앱의 반짝이(✦) 생략 / nm=1: 앱이 그리는 흙 둔덕 생략(이 파일이 직접 그림)
   ===================================================================== */
  /* fill=none: 가지·순은 선으로만 그리므로 속을 칠하지 않게 함 (없으면 검은 얼룩이 생김) */
  function vineT(T, p, r, tot) {
    return '<g fill="none">' + draw(r >= tot ? tot : r) + '</g>';
  }
  vineT.ns = 1;
  vineT.nm = 1;
  vineT.mx = 22;
  window.TREEFX = window.TREEFX || {};
  window.TREEFX['포도나무'] = vineT;
  /* ===================== [등록] 끝 ===================== */
})();
