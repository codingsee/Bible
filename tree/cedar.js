/* 백향목(레바논 백향목) 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '백향목' 과 '레바논백향목' 둘 다
   이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   자라는 방식: 나무 꼭대기(원줄기 끝)가 꾸준히 올라가고, 원줄기가 한 마디 자랄 때마다
   그 자리에서 층층이 가지(층가지)가 양옆으로 새로 나옴. 한 번 난 가지는 그 자리에 그대로 있으면서
   계속 길어지고, 길어진 만큼 잔가지가 돋고, 잔가지 위에 바늘잎 다발이 새로 돋음(막 돋은 잎은 연두색)
   -> 아래 가지가 먼저 길어져 어릴 때는 원뿔 모양, 다 자라면 넓게 퍼진 층층 모양
   0~10%: 땅속 단면에서 날개 달린 씨앗이 부풀고 갈라져 뿌리가 내리고, 고리 모양 싹이 흙을 뚫고 올라와
          씨껍질을 벗으며 바늘 같은 떡잎 여러 장이 우산처럼 펼쳐짐
   10~86%: 원줄기가 자라며 층가지가 15층까지 차례로 나옴. 맨 아래 두 층은 50~68%에 잎이 지고 잿빛으로 마르며
           짧아지다가 떨어져 줄기에 짧은 그루터기만 남음
   56~88%: 잔가지 끝에 수꽃(꽃가루 솔방울)이 서서 돋아 노랗게 익고 꽃가루를 날린 뒤 시듦
   66~100%: 위쪽 가지 위에 암솔방울이 똑바로 서서 돋아 초록 통 모양으로 크고, 86%부터 갈색으로 익음
   93% 이후: 익은 솔방울 꼭대기(백향목 장미)가 하나씩 땅에 떨어짐
   신구약 전체(1189장): 92%부터 밑동 옆에서 어린 백향목 셋이 올라와 층가지와 잎을 냄
     ("백향목 꼭대기에서 높은 가지를 취하여 심으리라" 겔 17:22)
     96%부터 가지 위에 새 둥지가 생기고 새가 깃들임 ("각양 새가 그 아래 깃들이며 그 가지 그늘에 거할지라" 겔 17:23)
   신약만·구약만: 100%에서 어린 나무 없이 끝남 (90%까지는 목표와 상관없이 같은 그림) */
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
  const D2R = Math.PI / 180,
    sn = a => Math.sin(a * D2R),
    cs = a => Math.cos(a * D2R);

  /* ===================== [도구] 끝 ===================== */




  /* =====================================================================
   ★★★ [바늘잎 색·다발 모양] ★★★
   바늘잎 다발 모양 2가지 x 크기 3가지 x 색 6가지를 <defs>에 한 번 정의하고 <use>로 재사용
   ===================================================================== */
  /* 바늘잎 색: 그늘, 짙은, 보통, 밝은, 햇빛 받은(푸른 기), 막 돋은 새잎 */
  const NC = ['#26402D', '#35583D', '#4B7350', '#66915E', '#8FB57F', '#AFCF74'];
  const MASS = '#2C4733',
    PLATE = '#3A5C40';
  /* 바늘잎 다발(짧은 가지 끝에 바늘잎이 방사형으로 모여 남): 모양 2가지 x 크기 3가지 x 색 6가지 */
  const FAN = [
    [-100, -74, -50, -30, -12, 6, 24, 44, 66, 92],
    [-88, -62, -40, -20, 0, 18, 38, 58, 82, 104],
  ];
  let ID = '',
    UID = 0;
  const defs = () => {
    let s = '<defs>';
    FAN.forEach((A, v) => {
      let d = '';
      A.forEach((a, i) => {
        const L = (2.3 + 0.9 * R(v * 40 + i)) * (1 - (0.25 * Math.abs(a)) / 104);
        d += 'M0 0l' + f1(sn(a) * L) + ' ' + f1(-cs(a) * L);
      });
      [0.5, 0.75, 1].forEach((k, z) =>
        NC.forEach((c, ci) => {
          s +=
            '<path id="n' +
            ID +
            v +
            z +
            ci +
            '" d="' +
            d +
            '" transform="scale(' +
            k +
            ')" stroke="' +
            c +
            '" stroke-width="' +
            f1((0.42 / k) * 1.05) +
            '" stroke-linecap="round" fill="none"/>';
        })
      );
    });
    return s + '</defs>';
  };
  const tuft = (x, y, v, z, c) => '<use xlink:href="#n' + ID + v + z + c + '" x="' + f1(x) + '" y="' + f1(y) + '"/>';

  /* ===================== [바늘잎 색·다발 모양] 끝 ===================== */




  /* =====================================================================
   ★★★ [키·줄기·층가지 뼈대 (미리 정해 둠)] ★★★
   키 곡선, 줄기 중심선, 15층 층가지·잔가지·잎 다발·솔방울 자리
   ===================================================================== */
  /* 키: 꾸준히 자라다 끝에서 조금 느려짐 (10% 14 -> 100% 150) */
  const HU = 1.7,
    Ht = p => {
      const u = cp((p - 0.1) / 0.9);
      return 14 + 132 * (1 - Math.pow(1 - u, HU));
    };
  const bornAt = h => {
    const v = cp((h - 14) / 132);
    return 0.1 + 0.9 * (1 - Math.pow(1 - v, 1 / HU));
  };
  /* 줄기 중심선 (자라도 움직이지 않음) */
  const TX = h => 100 + 0.8 * Math.sin(h / 40 + 0.4) - 0.35 * Math.sin(h / 17);
  /* 가지 길이: 난 뒤 D 동안 자람 */
  const G = a => 1 - Math.pow(1 - cp(a), 1.5),
    Ginv = f => 1 - Math.pow(1 - cp(f), 1 / 1.5);

  /* 층가지 미리 만들기: 모든 자리·잎·솔방울 자리는 처음부터 정해져 있고, 시간에 따라 보이는 것만 늘어남 */
  const BR = [];
  for (let k = 0; k < 15; k++) {
    const h0 = 13 + 9 * k,
      b = bornAt(h0 + 3),
      t = h0 / 140;
    [-1, 1].forEach((s, si) => {
      const e = 1000 + k * 50 + si * 17,
        h = h0 + rr(-3.5, 3.5, e) + (si ? 1.5 : 0);
      let Lm = Math.min(84, (86 - 0.23 * Math.max(0, h - 28)) * rr(0.84, 1.1, e + 1));
      if (k > 2 && k < 13 && R(e + 2) < 0.2) Lm *= 0.62;
      const tip = R(e + 6) < 0.3 ? -rr(6, 12, e + 7) : rr(4, 12, e + 7);
      BR.push({
        k,
        s,
        h,
        b: b + rr(0, 0.012, e + 3),
        Lm,
        a0: (k >= 12 ? 72 : 84 - 20 * ss(0.1, 0.6, t)) + rr(-4, 4, e + 4),
        a1: 94 - 6 * t + tip * (1 - 0.4 * t),
        wv: rr(2.5, 5, e + 8),
        ph: rr(0, 6.3, e + 9),
        e,
        t,
        front: false,
      });
    });
    if (k > 1) {
      const e = 3000 + k * 31,
        s = k % 2 ? -1 : 1;
      BR.push({ k, s, h: h0 + rr(1, 4, e + 1), b: b + 0.03, Lm: rr(22, 34, e + 2) * (k > 11 ? 1.3 : 1), a0: 82, a1: 95, e, t, front: true });
      if (k > 4) BR.push({ k, s: -s, h: h0 + rr(4, 7, e + 5), b: b + 0.05, Lm: rr(16, 24, e + 6), a0: 80, a1: 96, e: e + 11, t, front: true });
    }
  }
  BR.forEach(B => {
    B.gd = 0.5 - 0.14 * ss(0.5, 0.85, B.b);
    const n = Math.max(6, Math.ceil(B.Lm / 3)),
      P = [[0, 0, B.a0]];
    let x = 0,
      y = 0;
    for (let i = 1; i <= n; i++) {
      const f = i / n,
        a = B.a0 + (B.a1 - B.a0) * Math.pow(f, 1.6) + (B.wv || 0) * Math.sin(f * 4.7 + (B.ph || 0)) + (i % 2 ? 1 : -1) * rr(1, 3, B.e + i * 3);
      x += (sn(a) * B.s * B.Lm) / n;
      y -= (cs(a) * B.Lm) / n;
      P.push([x, y, a]);
    }
    B.P = P;
    B.ds = B.Lm / n;
    const at = d => {
      const i = Math.min(n - 1, Math.floor(d / B.ds)),
        u = cp(d / B.ds - i),
        A = P[i],
        C = P[i + 1];
      return [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u, C[2]];
    };
    B.at = at;
    const tAt = d => B.b + B.gd * Ginv(d / B.Lm); /* 가지 끝이 d까지 오는 때 */
    B.tw = [];
    B.tf = [];
    B.cn = [];
    /* 잔가지 */
    let j = 0;
    for (let d = 2.5 + rr(0, 1.5, B.e + 7); d < B.Lm - 1.5; d += rr(3.8, 5.2, B.e + 9 + j), j++) {
      const q = B.at(d),
        up = R(B.e + 30 + j) < 0.68 ? -1 : 1,
        pf = Math.pow(Math.sin(Math.PI * Math.min(0.98, (d / B.Lm) * 0.9 + 0.08)), 0.55),
        L = (B.front ? 4 : 5.5) + (B.front ? 5 : 8) * pf * rr(0.75, 1.15, B.e + 11 + j),
        a = q[2] + (up < 0 ? -rr(14, 30, B.e + 13 + j) : rr(4, 14, B.e + 13 + j)),
        dir = B.s;
      const tw = { d, x: q[0], y: q[1], a, L, dir, up, t0: tAt(d) + 0.006, e: B.e * 7 + j };
      B.tw.push(tw);
      /* 잔가지 위 바늘잎 다발: 안쪽부터 차례로 */
      for (let i = 0, dd = 1.4; dd <= L + 0.01; i++, dd += 3.2) {
        tw.last = dd;
        B.tf.push({ tw, dd, on: 1, v: (i + j) % 2, e: tw.e * 5 + i });
      }
      if (tw.last < L - 0.6) B.tf.push({ tw, dd: L, on: 1, v: j % 2, e: tw.e * 5 + 9 });
      /* 솔방울·수꽃 자리 */
      const r = R(tw.e + 3);
      if (!B.front && B.k >= 4 && up < 0 && r < 0.24) B.cn.push({ tw, dd: L * rr(0.45, 0.8, tw.e + 4), fem: 1, e: tw.e });
      else if (B.k >= 2 && r > 0.8) B.cn.push({ tw, dd: L * rr(0.75, 0.98, tw.e + 5), fem: 0, e: tw.e });
    }
    /* 굵은 가지 자체에 붙은 다발 (바깥쪽 3/4) */
    for (let d = B.Lm * 0.22, i = 0; d < B.Lm; d += 3.6, i++) B.tf.push({ tw: null, dd: d, on: 0, v: i % 2, e: B.e * 3 + i });
    B.tf.push({ tw: null, dd: B.Lm, on: 0, v: 0, e: B.e * 3 + 99, tip: 1 });
  });
  /* 잔가지 끝점 계산 (지금 길이 기준) */
  const twPt = (tw, dd) => {
    const c = dd / Math.max(tw.L, 0.01),
      a = tw.a + c * tw.up * 6;
    return [tw.x + sn(a) * tw.dir * dd, tw.y - cs(a) * dd + c * c * 0.6];
  };

  /* ===================== [키·줄기·층가지 뼈대 (미리 정해 둠)] 끝 ===================== */




  /* =====================================================================
   ★★★ [가지 그리기] ★★★
   굵기가 줄어드는 띠(tube), 가지 하나(branch): 잎판·잔가지·바늘잎 다발·마르는 가지
   ===================================================================== */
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
      (edge ? ' stroke="' + edge + '" stroke-width=".45" stroke-linejoin="round"' : '') +
      '/>'
    );
  }

  /* 가지 하나 그리기 (위치 ox,oy = 줄기에 붙은 자리) */
  function branch(B, ox, oy, p, bark, bdk) {
    /* 마르는 가지(sh 0->1): 일찍부터 짧아지고 가늘어지며 잿빛으로 바래다가 흐려져 사라짐 (막대처럼 남지 않게) */
    const sh = B.sh || 0,
      L = B.Lm * G((p - B.b) / B.gd) * (1 - 0.85 * ss(0.05, 0.65, sh));
    if (L < 0.4) return { s: '', c: '' };
    if (sh > 0) bark = mx(bark, '#9C958A', ss(0.05, 0.45, sh));
    const P = [];
    for (let i = 0; i < B.P.length; i++) {
      const d = i * B.ds;
      if (d > L) {
        const q = B.at(L);
        P.push([ox + q[0], oy + q[1]]);
        break;
      }
      P.push([ox + B.P[i][0], oy + B.P[i][1]]);
    }
    if (P.length < 2) P.push([ox + B.at(L)[0], oy + B.at(L)[1]]);
    const ag = cp((p - B.b) / 0.7),
      wb = ((0.5 + (B.front ? 2.2 : 6.6) * ag) * (B.Lm / 76) + 0.4) * (1 - 0.55 * ss(0.2, 1, sh));
    let s = tube(P, wb, 0.45, bark, bdk),
      tw = '',
      ms = '',
      tf = '',
      c = '';
    /* 층 모양 잎판: 가지 바깥쪽 위에 납작하게 얹힘 (잎이 자란 만큼만) */
    const d0 = B.Lm * 0.2,
      pl = L - d0 - 1.5;
    if (pl > 2 && sh < 0.3) {
      const T = [],
        U = [],
        m = Math.max(3, Math.round(pl / 3));
      for (let i = 0; i <= m; i++) {
        const d = d0 + (pl * i) / m,
          a = B.at(d),
          f = i / m,
          th = (1.6 + 4.4 * ag) * Math.pow(Math.sin(Math.PI * (0.15 + 0.8 * f)), 0.6) * (B.front ? 0.7 : 1);
        T.push(f1(ox + a[0]) + ' ' + f1(oy + a[1] - th));
        U.push(f1(ox + a[0]) + ' ' + f1(oy + a[1] + 0.6 + th * 0.35));
      }
      s +=
        '<path d="M' +
        T.join('L') +
        'L' +
        U.reverse().join('L') +
        'Z" fill="' +
        PLATE +
        '" stroke="' +
        MASS +
        '" stroke-width=".6" stroke-linejoin="round"/>';
    }
    /* 잔가지와 그 아래 짙은 잎 덩어리 */
    B.tw.forEach(T => {
      const g = cp((p - T.t0) / 0.06);
      if (g < 0.02 || T.d > L || (sh > 0 && R(T.e + 8) < sh * 1.4 - 0.2)) return;
      const cl = T.L * g,
        a = twPt(T, cl),
        bx = ox + T.x,
        by = oy + T.y;
      tw += 'M' + f1(bx) + ' ' + f1(by) + 'L' + f1(ox + a[0]) + ' ' + f1(oy + a[1]);
      if (cl > 2.2 && sh < 0.5) {
        const m = twPt(T, cl * 0.55),
          th = 1.4 + 1.2 * g;
        ms +=
          'M' +
          f1(bx) +
          ' ' +
          f1(by) +
          'Q' +
          f1(ox + m[0]) +
          ' ' +
          f1(oy + m[1] - th * 1.6) +
          ' ' +
          f1(ox + a[0]) +
          ' ' +
          f1(oy + a[1]) +
          'Q' +
          f1(ox + m[0]) +
          ' ' +
          f1(oy + m[1] + th * 0.9) +
          ' ' +
          f1(bx) +
          ' ' +
          f1(by) +
          'Z';
      }
    });
    /* 바늘잎 다발: 붙은 자리가 생긴 뒤 조금 있다 돋고, 연두색 -> 초록으로 */
    B.tf.forEach(F => {
      let t0, x, y, above;
      if (F.tw) {
        const T = F.tw,
          g = cp((p - T.t0) / 0.06);
        if (g * T.L < F.dd - 0.05 || T.d > L) return;
        if (sh > 0 && R(T.e + 8) < sh * 1.4 - 0.2) return;
        t0 = T.t0 + (0.06 * F.dd) / T.L;
        const a = twPt(T, F.dd);
        x = ox + a[0];
        y = oy + a[1];
        above = T.up < 0;
      } else {
        if (L < F.dd - 0.05) return;
        t0 = B.b + B.gd * Ginv(F.dd / B.Lm);
        const a = B.at(F.dd);
        x = ox + a[0];
        y = oy + a[1];
        above = R(F.e) < 0.5;
      }
      const age = (p - t0) / 0.05;
      if (age < 0) return;
      if (sh > 0 && R(F.e + 5) < sh * 1.15) return;
      const z = age < 0.35 ? 0 : age < 0.9 ? 1 : 2;
      let l = 0.22 + 0.38 * B.t + (above ? 0.24 : -0.14) + (R(F.e + 1) - 0.5) * 0.42 + (B.front ? 0.06 : 0),
        ci = l > 0.78 ? 4 : l > 0.56 ? 3 : l > 0.34 ? 2 : l > 0.14 ? 1 : 0;
      if (age < 1.2 && R(F.e + 2) < 0.85 - age * 0.55) ci = 5;
      if (F.tip && p - B.b < B.gd * 0.95) ci = 5;
      if (sh > 0.05) ci = sh > 0.45 ? 0 : Math.min(ci, 1);
      tf += tuft(x, y, (F.v + (B.s < 0 ? 1 : 0)) % 2, z, ci);
    });
    /* 솔방울 자리 */
    B.cn.forEach(C => {
      const T = C.tw,
        g = cp((p - T.t0) / 0.06);
      if (g * T.L < C.dd || T.d > L) return;
      const a = twPt(T, C.dd);
      c += cone(ox + a[0], oy + a[1], C, p);
    });
    s +=
      (tw ? '<path d="' + tw + '" stroke="' + lt(bark, 0.12) + '" stroke-width=".6" fill="none" stroke-linecap="round"/>' : '') +
      (ms ? '<path d="' + ms + '" fill="' + MASS + '" opacity=".92"/>' : '') +
      tf;
    if (sh > 0.7) s = '<g opacity="' + f1(1 - ss(0.72, 1, sh)) + '">' + s + '</g>';
    return { s, c: sh > 0.2 ? '' : c };
  }

  /* ===================== [가지 그리기] 끝 ===================== */




  /* =====================================================================
   ★★★ [솔방울·수꽃] ★★★
   수꽃(56~88%), 암솔방울(66~100%)
   ===================================================================== */
  /* 수꽃(꽃가루 솔방울, 56~88%) / 암솔방울(66~100%) - 잔가지 위의 점에서 위로 섬 */
  const CC = [
    [0, '#8FB07A'],
    [0.4, '#9DB87F'],
    [0.62, '#A89A62'],
    [0.8, '#8C6A45'],
    [1, '#6E4E33'],
  ];
  const ccol = v => {
    v = cp(v);
    for (let i = 1; i < CC.length; i++)
      if (v <= CC[i][0]) {
        const a = CC[i - 1],
          b = CC[i];
        return mx(a[1], b[1], (v - a[0]) / (b[0] - a[0]));
      }
    return CC[4][1];
  };
  function cone(x, y, C, p) {
    const e = C.e;
    if (!C.fem) {
      const st = 0.56 + 0.04 * R(e + 1),
        g = ss(st, st + 0.07, p),
        ripe = ss(st + 0.06, st + 0.14, p),
        wi = ss(0.8 + 0.05 * R(e + 2), 0.88, p);
      if (g < 0.04 || wi > 0.97) return '';
      const h = (1.6 + 2.2 * g) * (1 - 0.3 * wi),
        w = 0.75 + 0.45 * g,
        col = wi > 0.02 ? mx(mx('#B7C58A', '#E0B84E', ripe), '#8A6C44', wi) : mx('#B7C58A', '#E0B84E', ripe),
        tl = (R(e + 3) - 0.5) * 24;
      let s =
        '<g transform="rotate(' +
        Math.round(tl) +
        ' ' +
        f1(x) +
        ' ' +
        f1(y) +
        ')" opacity="' +
        f1(1 - wi) +
        '"><path d="M' +
        f1(x) +
        ' ' +
        f1(y) +
        'v-.8" stroke="#7A6A4C" stroke-width=".4"/><ellipse cx="' +
        f1(x) +
        '" cy="' +
        f1(y - 0.8 - h / 2) +
        '" rx="' +
        f1(w) +
        '" ry="' +
        f1(h / 2) +
        '" fill="' +
        col +
        '" stroke="' +
        lt(col, -0.3) +
        '" stroke-width=".3"/>';
      if (ripe > 0.3 && wi < 0.5)
        s +=
          '<path d="M' +
          f1(x - w * 0.6) +
          ' ' +
          f1(y - 0.8 - h * 0.35) +
          'h' +
          f1(w * 1.2) +
          'M' +
          f1(x - w * 0.6) +
          ' ' +
          f1(y - 0.8 - h * 0.65) +
          'h' +
          f1(w * 1.2) +
          '" stroke="' +
          lt(col, -0.25) +
          '" stroke-width=".25"/>';
      s += '</g>';
      /* 꽃가루 */
      const pl = ss(0.68, 0.72, p) * (1 - ss(0.78, 0.82, p));
      if (pl > 0.05 && R(e + 6) < 0.6)
        for (let i = 0; i < 3; i++) {
          const ph = (p * 40 + R(e + i) * 6) % 1;
          s +=
            '<circle cx="' +
            f1(x + (R(e + i * 3) - 0.3) * 5 + ph * 3) +
            '" cy="' +
            f1(y - 4 - ph * 5) +
            '" r=".45" fill="#EFCB52" opacity="' +
            f1(pl * (1 - ph) * 0.9) +
            '"/>';
        }
      return s;
    }
    const st = 0.66 + 0.05 * R(e + 1),
      g = ss(st, st + 0.16, p),
      rp = ss(0.86 + 0.04 * R(e + 2), 0.99, p);
    if (g < 0.04) return '';
    const fall = C.drop && p > C.drop ? 1 : 0;
    if (fall) return '<path d="M' + f1(x - 0.6) + ' ' + f1(y) + 'v-1.6h1.2v1.6" fill="#6E5038"/>';
    const h = 1.3 + 3.3 * g,
      w = 0.8 + 0.95 * g,
      col = g < 0.5 ? mx('#9C8FA8', '#8FB07A', g * 2) : ccol(0.55 * rp + (g - 0.5) * 0.2),
      dk = lt(col, -0.32),
      cy = y - 0.6 - h / 2;
    let s =
      '<path d="M' +
      f1(x - w * 0.9) +
      ' ' +
      f1(y - 0.6) +
      'Q' +
      f1(x - w * 1.05) +
      ' ' +
      f1(cy - h * 0.45) +
      ' ' +
      f1(x - w * 0.55) +
      ' ' +
      f1(y - 0.6 - h) +
      'Q' +
      f1(x) +
      ' ' +
      f1(y - 0.6 - h * 1.08) +
      ' ' +
      f1(x + w * 0.55) +
      ' ' +
      f1(y - 0.6 - h) +
      'Q' +
      f1(x + w * 1.05) +
      ' ' +
      f1(cy - h * 0.45) +
      ' ' +
      f1(x + w * 0.9) +
      ' ' +
      f1(y - 0.6) +
      'Z" fill="' +
      col +
      '" stroke="' +
      dk +
      '" stroke-width=".35"/>';
    if (g > 0.35) {
      let d = '';
      const n = Math.round(3 + 2 * g);
      for (let i = 1; i < n; i++) {
        const yy = y - 0.6 - (h * i) / n,
          ww = w * (0.95 - 0.25 * Math.pow(i / n, 3));
        d += 'M' + f1(x - ww) + ' ' + f1(yy + 0.3) + 'Q' + f1(x) + ' ' + f1(yy - 0.6) + ' ' + f1(x + ww) + ' ' + f1(yy + 0.3);
      }
      s +=
        '<path d="' +
        d +
        '" stroke="' +
        dk +
        '" stroke-width=".3" fill="none" opacity=".85"/><path d="M' +
        f1(x - w * 0.45) +
        ' ' +
        f1(cy + h * 0.3) +
        'Q' +
        f1(x - w * 0.6) +
        ' ' +
        f1(cy) +
        ' ' +
        f1(x - w * 0.3) +
        ' ' +
        f1(cy - h * 0.3) +
        '" stroke="#fff" stroke-width=".45" fill="none" opacity=".35"/>';
    }
    return s;
  }

  /* ===================== [솔방울·수꽃] 끝 ===================== */




  /* =====================================================================
   ★★★ [땅속 단면·떡잎·원줄기 끝] ★★★
   씨앗·뿌리·싹(26~36%에 단면이 사라짐), 바늘 같은 떡잎, 위로 자라는 순
   ===================================================================== */
  /* 땅속 단면과 싹 */
  function under(p) {
    const o = 1 - ss(0.26, 0.36, p);
    if (o <= 0.02) return '';
    const u = cp(p / 0.1),
      id = 'u' + ID,
      W = '#F6F0DA';
    let s =
      '<defs><radialGradient id="' +
      id +
      '"><stop offset="0" stop-color="#9C7148" stop-opacity=".95"/><stop offset=".65" stop-color="#A47A52" stop-opacity=".7"/><stop offset="1" stop-color="#A47A52" stop-opacity="0"/></radialGradient></defs><g opacity="' +
      f1(o) +
      '"><ellipse cx="100" cy="180.5" rx="42" ry="9.8" fill="url(#' +
      id +
      ')"/>';
    /* 날개 달린 씨앗: 물을 머금어 부풀고 껍질이 갈라짐, 날개는 차츰 삭음 */
    const sd = 1 - ss(0.17, 0.3, p),
      sw = 1.35 + 0.25 * ss(0, 0.25, u),
      cr = ss(0.15, 0.3, u),
      wg = 1 - ss(0.05, 0.5, u);
    if (sd > 0.02) {
      s += '<g opacity="' + f1(sd) + '" transform="translate(95 181) rotate(-12) scale(' + f1(sw * (0.75 + 0.25 * sd)) + ')">';
      if (wg > 0.03)
        s +=
          '<path d="M2.5-1.6C6-3.4 11-3 12.6-.6C11.4 1.6 6.5 1.8 2.8 1.4Z" fill="#E4D3AE" stroke="#B49C6C" stroke-width=".3" opacity="' +
          f1(0.85 * wg) +
          '"/><path d="M3.4-.2C6.5-.9 9.5-.8 12-.4" stroke="#C8B385" stroke-width=".25" fill="none" opacity="' +
          f1(wg) +
          '"/>';
      s +=
        '<path d="M-3.6 0C-3.2-2.2 1.2-2.6 3.4-1.2C4 0 3.8 1.2 3 1.6C.6 2.6-3.2 2-3.6 0Z" fill="' +
        mx('#B28B5C', '#C49F6E', ss(0, 0.25, u)) +
        '" stroke="#7C5E38" stroke-width=".4"/><path d="M-2.4-.6C-.6-1.3 1.4-1.2 2.6-.6" stroke="#D9BC8A" stroke-width=".35" fill="none" opacity=".7"/>';
      if (cr > 0.02)
        s +=
          '<path d="M-3.2 .1C-1.4 ' +
          f1(0.5 * cr) +
          ' .8 ' +
          f1(-0.5 * cr) +
          ' 3.4 .1" stroke="#4E3A22" stroke-width="' +
          f1(0.3 + 0.3 * cr) +
          '" fill="none"/>';
      s += '</g>';
    }
    /* 곧은뿌리와 곁뿌리 */
    const rl = ss(0.15, 0.45, u) + 0.4 * ss(0.1, 0.25, p);
    if (rl > 0.02) {
      const n = 12,
        P = [];
      for (let k = 0; k <= n; k++) {
        const t = (k / n) * Math.min(1, rl),
          x = 97.5 + 2.5 * t - 1.4 * t * t,
          y = 182 + 8 * t * (1.15 - 0.3 * t);
        P.push(f1(x) + ' ' + f1(Math.min(189.6, y)));
      }
      s +=
        '<path d="M' +
        P.join('L') +
        '" stroke="' +
        W +
        '" stroke-width="' +
        f1(1.2 + 0.5 * ss(0.1, 0.25, p)) +
        '" stroke-linecap="round" fill="none"/>';
    }
    const la = ss(0.32, 0.65, u) + 0.6 * ss(0.1, 0.25, p);
    if (la > 0.03)
      s +=
        '<path d="M98.6 185Q' +
        f1(96 - 3 * la) +
        ' ' +
        f1(186 + 0.6 * la) +
        ' ' +
        f1(96.5 - 6 * la) +
        ' ' +
        f1(186.4 + 2.4 * la) +
        'M99 187.4Q' +
        f1(102 + 3 * la) +
        ' 188.2 ' +
        f1(101 + 7 * la) +
        ' ' +
        f1(188.4 + 1.4 * la) +
        'M98.4 183.4Q' +
        f1(100 + 1 * la) +
        ' 183.8 ' +
        f1(101 + 4 * la) +
        ' ' +
        f1(184.6 + 1.2 * la) +
        '" stroke="' +
        W +
        '" stroke-width=".7" stroke-linecap="round" fill="none"/>';
    const hr = ss(0.45, 0.75, u);
    if (hr > 0.05)
      s +=
        '<path d="M99.6 185.4l1.3-.4M98.4 186.8l-1.3.3M99.8 188.2l1.2.2M97.6 183.8l-1.2-.5" stroke="' +
        W +
        '" stroke-width=".4" opacity="' +
        f1(hr) +
        '"/>';
    const up = ss(0.26, 0.42, u);
    if (up > 0.02 && p < 0.1) s += '<path d="M97 179V' + f1(179 - 8 * up) + '" stroke="#E8EFC4" stroke-width="1.3" stroke-linecap="round"/>';
    return s + '</g>';
  }
  /* 바늘 같은 떡잎 우산 (옆에서 본 모양) */
  function cotyl(x, y, k, o, col) {
    if (k < 0.02 || o < 0.02) return '';
    let d = '';
    [-84, -62, -40, -18, 4, 26, 48, 70, 90].forEach((a, i) => {
      const A = a * (0.25 + 0.75 * k),
        L = (4.6 + 0.8 * R(i + 50)) * (0.45 + 0.55 * k);
      d +=
        'M' +
        f1(x) +
        ' ' +
        f1(y) +
        'q' +
        f1(sn(A) * L * 0.5) +
        ' ' +
        f1(-cs(A) * L * 0.6 - 1) +
        ' ' +
        f1(sn(A) * L) +
        ' ' +
        f1(-cs(A) * L * 0.55 + L * 0.25 * Math.abs(sn(A)));
    });
    return '<path d="' + d + '" stroke="' + col + '" stroke-width=".85" stroke-linecap="round" fill="none" opacity="' + f1(o) + '"/>';
  }

  /* 원줄기 끝: 위로 자라는 순, 어린 바늘잎이 붙어 있음 */
  function leader(p, Hn, hLast, bark) {
    const top = 171 - Hn,
      d0 = Math.max(hLast + 2, Hn - 14),
      lo = 1 - ss(0.86, 0.92, p);
    let s = '',
      d = '';
    for (let h = d0, i = 0; h < Hn - 0.8; h += 1.5, i++) {
      const x = TX(h),
        y = 171 - h,
        f = (Hn - h) / 14,
        L = (1.4 + 1.2 * Math.min(1, f * 1.5)) * (1 - 0.4 * cp(1 - f * 3)),
        a = (i % 2 ? 1 : -1) * (28 + 10 * R(i + 700));
      d += 'M' + f1(x) + ' ' + f1(y) + 'l' + f1(sn(a) * L) + ' ' + f1(-cs(a) * L);
    }
    if (d && lo > 0.02)
      s += '<path d="' + d + '" stroke="' + NC[5] + '" stroke-width=".5" stroke-linecap="round" fill="none" opacity="' + f1(lo) + '"/>';
    s += tuft(TX(Hn), top + 0.2, 0, 1, lo > 0.5 ? 5 : 3);
    return s;
  }

  /* ===================== [땅속 단면·떡잎·원줄기 끝] 끝 ===================== */




  /* =====================================================================
   ★★★ [신구약 전체 마무리: 어린 백향목·새 둥지] ★★★
   겔 17:22 어린 백향목, 겔 17:23 새 둥지와 새
   ===================================================================== */
  /* 어린 백향목 (신구약 전체 완독, 92% 이후) */
  function sapling(cx, g, sd, bark, bdk) {
    if (g < 0.03) return '';
    const H = 4 + 24 * g,
      n = Math.floor(1 + H / 5.5);
    let s =
        '<path d="M' +
        f1(cx - 0.9 - 1.2 * g) +
        ' 171L' +
        f1(cx - 0.3) +
        ' ' +
        f1(171 - H) +
        'L' +
        f1(cx + 0.3) +
        ' ' +
        f1(171 - H) +
        'L' +
        f1(cx + 0.9 + 1.2 * g) +
        ' 171Z" fill="' +
        bark +
        '" stroke="' +
        bdk +
        '" stroke-width=".35"/>',
      tf = '',
      tw = '';
    for (let i = 0; i < n; i++) {
      const h = 3 + i * 5.5;
      if (h > H - 2) break;
      const L = Math.min(16, (H - h) * 0.6 + 1) * rr(0.85, 1.1, sd + i);
      [-1, 1].forEach(sg => {
        const y = 171 - h - rr(0, 1.5, sd + i * 3 + sg),
          a = 78 + rr(-6, 6, sd + i * 5 + sg);
        let x = cx;
        tw += 'M' + f1(x) + ' ' + f1(y) + 'l' + f1(sg * sn(a) * L) + ' ' + f1(-cs(a) * L);
        for (let dd = 1.5; dd <= L; dd += 2.4) {
          const yy = y - cs(a) * dd,
            xx = x + sg * sn(a) * dd,
            ag = (H - h) / 24;
          tf += tuft(xx, yy, (i + sg + 2) % 2, dd < L - 2 ? 1 : 0, dd > L - 2.4 && g < 0.95 ? 5 : R(sd + i * 11 + dd) < 0.5 ? 3 : 2);
        }
      });
    }
    return s + '<path d="' + tw + '" stroke="' + bark + '" stroke-width=".8" fill="none" stroke-linecap="round"/>' + tf + tuft(cx, 171 - H, 0, 0, 5);
  }

  /* ---- 새 둥지와 새 (신구약 전체 96% 이후, 겔 17:23) ----
   NB: 둥지를 얹을 가지(오른쪽 바깥 층 - 둥지 뒤로 하늘이 보여 휴대폰에서도 잘 보이는 자리),
   NB2: 새 한 마리가 따로 앉을 가지(왼쪽 아래쪽 층) */
  const NB = BR.find(B => !B.front && B.k === 8 && B.s === 1),
    NB2 = BR.find(B => !B.front && B.k === 6 && B.s === -1);
  /* 둥지 (x,y = 가지 위의 점), k = 크기, ch = 새끼가 보이는 정도(0~1)
   연한 밀짚색이라 짙은 잎 앞에서도 잘 보임. 새끼 두 마리(연노랑 솜털)가 주황 부리를 벌리고 고개를 내밂.
   어미 새는 하늘색 몸에 흰 배 - 그림이라 실제 새 색보다 밝게 함 */
  function nest(x, y, k, ch) {
    let s =
      '<g transform="translate(' +
      f1(x) +
      ' ' +
      f1(y) +
      ') scale(' +
      f1(k) +
      ')">' +
      '<ellipse cx="0" cy="-1.9" rx="5" ry="1.3" fill="#B08A58"/>'; /* 둥지 안쪽 그늘 */
    if (ch > 0.05)
      [
        [-1.9, -0.3],
        [1.5, 0.25],
      ].forEach(([dx, tl]) => {
        const hy = -1.9 - 2.2 * ch;
        s +=
          '<g transform="rotate(' +
          Math.round(tl * 40) +
          ' ' +
          dx +
          ' ' +
          f1(hy) +
          ')"><circle cx="' +
          dx +
          '" cy="' +
          f1(hy) +
          '" r="1.35" fill="#FFE27A" stroke="#E8B838" stroke-width=".25"/>' +
          '<path d="M' +
          f1(dx - 0.7) +
          ' ' +
          f1(hy - 1) +
          'L' +
          dx +
          ' ' +
          f1(hy - 2.6) +
          'L' +
          f1(dx + 0.7) +
          ' ' +
          f1(hy - 1) +
          'Z" fill="#FF8A3D" stroke="#D9601E" stroke-width=".2"/>' +
          '<circle cx="' +
          f1(dx + 0.5) +
          '" cy="' +
          f1(hy - 0.2) +
          '" r=".28" fill="#2B2118"/></g>';
      });
    return (
      s +
      '<path d="M-6 -1.9Q0 4.6 6 -1.9Q0 .2 -6 -1.9Z" fill="#F0DDA8" stroke="#B8955E" stroke-width=".4"/>' /* 둥지 앞쪽 */ +
      '<path d="M-6.4 -2Q0 .6 6.4 -2M-5.4 -.2Q0 2.2 5.4 -.2M-4 1.3Q0 3 4 1.3M-6.8 -1.3l1.8 .5M7 -1.5l-2 .7M-2 2.2l-1.2 1M2.4 2.1l1 1.1" stroke="#C9A66C" stroke-width=".4" fill="none"/></g>'
    );
  }
  /* 앉아 있는 작은 새 (x,y = 발 자리), d = 보는 방향(1 오른쪽, -1 왼쪽), k = 크기 */
  function sbird(x, y, d, k) {
    return (
      '<g transform="translate(' +
      f1(x) +
      ' ' +
      f1(y) +
      ') scale(' +
      f1(k * d) +
      ' ' +
      f1(k) +
      ')">' +
      '<path d="M-3.6 -2.4L-7.4 .2L-6.2 1Z" fill="#2E8BD0"/>' +
      '<ellipse cx="0" cy="-2.6" rx="3.8" ry="2.6" fill="#4FB3F0"/><ellipse cx=".6" cy="-1.7" rx="2.4" ry="1.3" fill="#FFFFFF"/>' +
      '<path d="M-3 -3.2Q-.4 -5 2.2 -3Q-.4 -1.6 -3 -3.2Z" fill="#2E8BD0"/>' +
      '<circle cx="3" cy="-4.6" r="1.9" fill="#4FB3F0"/><path d="M4.7 -4.9L6.8 -4.3L4.7 -3.8Z" fill="#FF8A3D"/><circle cx="3.5" cy="-5.1" r=".45" fill="#2B2118"/></g>'
    );
  }

  /* ===================== [신구약 전체 마무리: 어린 백향목·새 둥지] 끝 ===================== */




  /* =====================================================================
   ★★★ [그리기 본체] ★★★
   진행률 p에 맞춰 모든 조각을 순서대로 쌓아 SVG 글자를 만듦
   ===================================================================== */
  function cedarT(T, p, r, tot) {
    ID = String(++UID);
    p = cp(p);
    const full = tot >= 1189,
      E = full && p > 0.9 ? (p - 0.9) / 0.1 : 0;
    let h = defs();
    /* 0~10%: 싹이 트는 단계 */
    if (p < 0.1) {
      const u = cp(p / 0.1);
      h += under(p);
      let t = '';
      const ck = ss(0.36, 0.46, u);
      if (ck > 0.03)
        t +=
          '<path d="M93 171.2l2.2-.9M100.6 171.1l2.6-.7M95.5 172.4l1.2.6" stroke="#8A6542" stroke-width=".6" stroke-linecap="round" opacity="' +
          f1(ck) +
          '"/>';
      const H = 13 * ss(0.42, 0.95, u),
        hk = 1 - ss(0.62, 0.76, u),
        k = ss(0.68, 0.9, u);
      if (H > 0.4) {
        const y = 171 - H;
        if (hk > 0.05)
          t +=
            '<path d="M97 171V' +
            f1(y + 2 * hk) +
            'Q97 ' +
            f1(y - 1) +
            ' ' +
            f1(97 + 3 * hk) +
            ' ' +
            f1(y + 1.5 * hk) +
            '" stroke="#CDE39A" stroke-width="1.5" stroke-linecap="round" fill="none"/>';
        else
          t +=
            '<path d="M97 171Q97.4 ' +
            f1(171 - H / 2) +
            ' 97.6 ' +
            f1(y) +
            '" stroke="#C9DC98" stroke-width="1.5" stroke-linecap="round" fill="none"/>';
        const tx = hk > 0.05 ? 97 + 3.4 * hk : 97.6,
          ty = hk > 0.05 ? y + 2.6 * hk : y;
        /* 떡잎이 씨껍질을 쓰고 있다가 벗고 펼쳐짐 */
        const cap = 1 - ss(0.72, 0.82, u),
          off = ss(0.76, 0.86, u);
        t += cotyl(tx, ty, k, 1, '#8DBE5E');
        if (cap > 0.05) {
          t +=
            '<path d="M' +
            f1(tx - 1.5) +
            ' ' +
            f1(ty - 0.6) +
            'C' +
            f1(tx - 1.4) +
            ' ' +
            f1(ty - 3.4) +
            ' ' +
            f1(tx + 1.6) +
            ' ' +
            f1(ty - 3.4) +
            ' ' +
            f1(tx + 1.6) +
            ' ' +
            f1(ty - 0.6) +
            'Z" fill="#B28B5C" stroke="#7C5E38" stroke-width=".3" opacity="' +
            f1(cap) +
            '"/>';
          if (hk <= 0.05)
            t +=
              '<path d="M' +
              f1(tx) +
              ' ' +
              f1(ty) +
              'l-.6-1.2M' +
              f1(tx) +
              ' ' +
              f1(ty) +
              'l.6-1.2" stroke="#8DBE5E" stroke-width=".9" stroke-linecap="round"/>';
        }
        if (off > 0.05)
          t += '<path d="M103.4 170.6c.3-1.4 2.6-1.6 3-.2Z" fill="#B28B5C" stroke="#7C5E38" stroke-width=".3" opacity="' + f1(off) + '"/>';
        const nl = ss(0.86, 1, u);
        if (nl > 0.05) t += tuft(tx, ty - 0.3, 0, 0, 5).replace('/>', ' opacity="' + f1(nl) + '"/>');
      }
      return h + t;
    }

    h += under(p);
    const q = ss(0.1, 1, p),
      Hn = Ht(p),
      bark = mx('#8C8676', '#5E5046', ss(0.25, 0.9, p)),
      bdk = lt(bark, -0.38),
      bli = lt(bark, 0.2),
      lb = mx(bark, '#7A6A55', 0.25);
    let st = '',
      fr = '',
      fa = '',
      side = '';
    /* 굵기: 밑은 넓고 위로 갈수록 가늘어짐 */
    const tw = t => (0.75 + 9 * q + 1.5 * E) * (1 - 0.8 * Math.pow(t, 0.85)) + 0.35 + (t < 0.13 ? Math.pow((0.13 - t) / 0.13, 1.6) * 7 * q : 0);
    /* 드러난 뿌리 */
    const rt = ss(0.4, 1, p);
    [
      [-1, 28],
      [1, 26],
      [-1, 16],
      [1, 18],
    ].forEach(([s, L0], i) => {
      const L = L0 * rt;
      if (L < 2) return;
      const x0 = TX(0) + s * 5;
      st +=
        '<path d="M' +
        f1(x0) +
        ' ' +
        f1(161 + i) +
        'C' +
        f1(x0 + s * L * 0.4) +
        ' ' +
        f1(163 + i) +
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
    /* 줄기 */
    const n = 24,
      Lp = [],
      Qp = [];
    for (let k = 0; k <= n; k++) {
      const t = k / n,
        hh = Hn * t,
        x = TX(hh),
        w = tw(t);
      Lp.push(f1(x - w) + ' ' + f1(171 - hh));
      Qp.push(f1(x + w) + ' ' + f1(171 - hh));
    }
    st += '<path d="M' + Lp.join('L') + 'L' + Qp.reverse().join('L') + 'Z" fill="' + bark + '" stroke="' + bdk + '" stroke-width=".55"/>';
    /* 나무껍질 세로 골 (자라면서 생김) */
    const bq = ss(0.34, 0.66, p);
    if (bq > 0.03)
      for (let s = 0; s < 6; s++) {
        let d = '',
          d2 = '';
        for (let k = 1; k < n * 0.75; k++) {
          const t = k / n,
            hh = Hn * t,
            x = TX(hh),
            w = tw(t),
            o = ((s - 2.5) / 2.9 + 0.12 * Math.sin(t * 9 + s * 2.3)) * w;
          d += (d ? 'L' : 'M') + f1(x + o) + ' ' + f1(171 - hh);
          d2 += (d2 ? 'L' : 'M') + f1(x + o + 0.9) + ' ' + f1(171 - hh);
        }
        st +=
          '<path d="' +
          d2 +
          '" stroke="' +
          bli +
          '" stroke-width="1" fill="none" opacity="' +
          f1(0.5 * bq) +
          '"/><path d="' +
          d +
          '" stroke="' +
          lt(bdk, -0.3) +
          '" stroke-width="1.05" fill="none" opacity="' +
          f1(0.85 * bq) +
          '"/>';
      }
    /* 떡잎: 어린 줄기 밑에 남아 있다가 시들어 떨어짐 */
    st += cotyl(TX(13), 158, 1, 1 - ss(0.13, 0.22, p), mx('#8DBE5E', '#A99A62', ss(0.12, 0.2, p)));

    /* 층가지: 아래 층부터 (뒤쪽 가지 먼저, 앞쪽 가지는 줄기 앞에) */
    let back = '',
      front = '',
      cones = '',
      hLast = 0;
    let NP = null,
      NP2 = null; /* 둥지·새가 앉을 자리 (가지를 그릴 때 기록) */
    BR.forEach(B => {
      if (p < B.b) return;
      if (!B.front) hLast = Math.max(hLast, B.h);
      /* 맨 아래 두 층은 나무가 크면 말라 떨어짐 (짧은 그루터기만 남음) */
      B.sh = 0;
      if (B.k < 2) {
        const t0 = B.k ? 0.58 : 0.5;
        B.sh = cp((p - t0) / 0.1);
        if (B.sh >= 1) {
          const w = tw(B.h / Math.max(Hn, 1));
          back +=
            '<path d="M' +
            f1(TX(B.h) + B.s * w * 0.6) +
            ' ' +
            f1(171 - B.h) +
            'l' +
            f1(B.s * 3) +
            ' -.6" stroke="' +
            bdk +
            '" stroke-width="1.6" stroke-linecap="round"/>';
          return;
        }
      }
      const w = tw(B.h / Math.max(Hn, 1)),
        ox = TX(B.h) + B.s * w * (B.front ? -1.6 : 0.5),
        oy = 171 - B.h,
        r = branch(B, ox, oy, p, lb, bdk);
      if (B === NB) {
        const q = B.at(B.Lm * 0.76);
        NP = [ox + q[0], oy + q[1]];
      }
      if (B === NB2) {
        const q = B.at(B.Lm * 0.62);
        NP2 = [ox + q[0], oy + q[1]];
      }
      if (B.front) front += r.s;
      else back += r.s;
      cones += r.c;
    });

    /* 어린 백향목 셋 */
    if (full) {
      [
        [-1, 0.0, 30],
        [1, 0.25, 34],
        [-1, 0.5, 52],
      ].forEach(([s, t0, dx], i) => {
        side += sapling(100 + s * dx, ss(t0, t0 + 0.6, E), 5000 + i * 100, bark, bdk);
      });
    }
    /* 떨어진 백향목 장미 (솔방울 꼭대기) */
    [
      [60, 175, 0.93],
      [141, 176, 0.955],
      [122, 180, 0.975],
      [78, 181, 0.99],
    ].forEach(([x, y, t], j) => {
      const g = ss(t, t + 0.02, p);
      if (g < 0.05) return;
      const k = 0.7 + 0.3 * g;
      let d = '';
      for (let i = 0; i < 5; i++) {
        const a = i * 72 + j * 20;
        d +=
          'M' +
          f1(x) +
          ' ' +
          f1(y) +
          'q' +
          f1(sn(a) * 2.4 * k) +
          ' ' +
          f1(-cs(a) * 1.4 * k - 1) +
          ' ' +
          f1(sn(a + 30) * 2.6 * k) +
          ' ' +
          f1(-cs(a + 30) * 1.2 * k);
      }
      fa +=
        '<ellipse cx="' +
        x +
        '" cy="' +
        f1(y - 0.2) +
        '" rx="' +
        f1(3 * k) +
        '" ry="' +
        f1(1.7 * k) +
        '" fill="#7A5638" stroke="#4E3422" stroke-width=".35"/><path d="' +
        d +
        '" stroke="#A47B52" stroke-width=".45" fill="none"/><circle cx="' +
        x +
        '" cy="' +
        f1(y - 0.6) +
        '" r="' +
        f1(0.7 * k) +
        '" fill="#5A3E28"/>';
    });

    /* 새 둥지와 새 (신구약 전체 96% 이후) */
    let nb = '';
    if (full && NP) {
      const gn = ss(0.955, 0.975, p),
        gc = ss(0.97, 0.985, p),
        gb = ss(0.975, 0.99, p);
      if (gn > 0.03) nb += '<g opacity="' + f1(gn) + '">' + nest(NP[0], NP[1] - 1, 1.6, gc) + '</g>';
      /* 어미 새: 둥지 오른쪽 가장자리에 앉아 새끼 쪽을 봄 / 다른 새 한 마리: 왼쪽 아래 가지 */
      if (gb > 0.03) {
        nb += '<g opacity="' + f1(gb) + '">' + sbird(NP[0] + 10, NP[1] - 2.6, -1, 1.25) + '</g>';
        if (NP2) nb += '<g opacity="' + f1(ss(0.985, 1, p)) + '">' + sbird(NP2[0], NP2[1] - 1, 1, 1.2) + '</g>';
      }
    }
    const top = leader(p, Hn, hLast, bark);
    return h + side + st + back + front + cones + top + fa + nb;
  }
  /* ===================== [그리기 본체] 끝 ===================== */




  /* =====================================================================
   ★★★ [등록] ★★★
   ns=1: 완성 때 앱의 반짝이(✦)를 생략. 아래 두 이름 모두 이 그림을 씀
   ===================================================================== */
  cedarT.ns = 1;
  window.TREEFX['백향목'] = cedarT;
  window.TREEFX['레바논백향목'] = cedarT;
  /* ===================== [등록] 끝 ===================== */




})();
