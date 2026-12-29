/* 에셀나무(위성류, 타마리스크) 그림 - index.html의 나무 키우기에서 불러다 씀
   등록 이름: '에셀나무'. 이 파일은 혼자서 동작하도록 필요한 도구를 모두 안에 가지고 있음
   이야기: 아브라함이 브엘세바에 우물을 파고, 그 곁에 에셀나무를 심음 (창 21:25-33)
     -> 모든 목표에서 처음부터 나무 왼쪽(왼쪽 수관 아래)에 돌우물이 있음
   수형(사진 참고): 밑동이 짧고, 땅 가까이에서 가늘고 짙은 줄기 다섯이 꽃병처럼 벌어짐.
         그 위를 하나로 이어진 둥근 지붕 모양 수관이 덮고, 양쪽 가장자리는 깃털 잎이 커튼처럼 아래로 드리움.
         왼쪽 줄기 하나가 더 길게 기울어 우물 위로 뻗어서, 수관도 왼쪽이 조금 더 길고 낮음.
         수관 아래 가운데는 높게 트여서 줄기와 가지가 보임
   1~5%: 솜털 달린 씨앗이 날아와 흙 둔덕 위에 앉고, 그 자리에서 실 같은 싹이 올라옴 (돋보기 창 없음)
   2~32%: 땅속 단면에서 곧은뿌리가 깊이 내려가고(에셀나무는 땅속 물을 찾아 뿌리가 깊이 내림),
          새싹 단계(10~24%) 동안 곁뿌리가 나옴. 24~32%에 단면이 사라짐
   흙 둔덕: index.html이 그리는 둔덕을 나무 밑동 자리(x=124)로 옮겨 달라고 tamT.mx에 적어 둠
   2~30%: 원줄기가 자라며 마디마다 깃털 같은 잎 다발 -> 덤불 같은 어린 나무
   20~45%: 밑동 가까이에서 줄기가 차례로 갈라져 다섯 갈래가 됨
   45~70%: 줄기 아래쪽 잎은 누렇게 되어 떨어지고 꽃병 모양 줄기가 드러남
   50~95%: 줄기마다 큰 가지 -> 잔가지가 뻗고, 그 자리에 잎 다발이 돋아 길어지며 아래로 늘어짐.
           50~86%에 잎 다발 뒤로 연한 바탕 덩어리가 차올라 수관이 하나의 둥근 지붕으로 이어짐.
           70~84%에 수관 아래 안쪽 잎 다발은 그늘져 절반쯤 떨어짐
   밑동: 자라면서 굵어지고 땅으로 넓게 퍼지며, 세로로 갈라진 거친 껍질 결이 생김
   꽃이삭: 작은 꽃(점)이 두 줄로 엇갈려 촘촘히 붙음
   55~100%: 잎 다발 끝에서 원기둥 모양 꽃이삭이 하나씩 늘어남. 분홍 봉오리로 나와 아래부터 희게 핌(끝은 분홍)
   88~100%: 먼저 핀 꽃이삭 일부가 베이지색으로 바램 (새 꽃은 계속 핌)
   신구약 전체(1189장) 90~100%: 우물에 두레박 틀이 서고 물이 차오르며, 우물 곁과 나무 오른쪽에 어린 에셀나무 두 그루가 돋아남
     완성(100%)에는 두레박이 우물 속으로 내려갔다가 물을 길어 올림 (창 26:32 "우리가 물을 얻었나이다").
     기기에서 '동작 줄이기'를 켜면 멈춤 */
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
    SN = a => Math.sin(a * D2R),
    CS = a => Math.cos(a * D2R),
    step = (x, y, a, l) => [x + SN(a) * l, y - CS(a) * l];
  const nA = x => (((x % 360) + 540) % 360) - 180; /* 각도를 -180~180으로 */
  const P2 = (x, y) => {
    const b = f1(y);
    return f1(x) + (b[0] == '-' ? '' : ' ') + b;
  };

  /* ===================== [도구] 끝 ===================== */




  /* =====================================================================
   ★★★ [잎·꽃 색] ★★★
   깃털 잎 색 8가지, 꽃이삭 색(흰색→분홍, 바램)
   ===================================================================== */
  /* 잎 색: [0,1] 뒤쪽 그늘, [2~5] 앞쪽 짙은 -> 햇빛 받은 연두, [6] 새잎, [7] 떨어지기 전 누렇게 된 잎 */
  const LC = ['#5E7A3C', '#72923F', '#86A940', '#9EC047', '#B7D655', '#CDE56E', '#DFF0A6', '#C9B867'];
  const LW = [0.7, 0.66, 0.62, 0.6, 0.58, 0.56, 0.55, 0.58];
  /* 늘어지는 방향: 바로 아래 */
  const DV = (() => {
    const x = 0,
      y = 1,
      l = Math.hypot(x, y);
    return [x / l, y / l];
  })();
  /* 꽃 색: [0~4] 흰색 -> 분홍 (이삭마다 다르게), [5,6] 바래는 중, 바램. FB 핀 부분, FT 봉오리(끝), FO 테두리 */
  const FB = ['#FFFFFF', '#FEF4F7', '#FBE8EF', '#F7DCE6', '#F2CEDC', '#EDE0CC', '#DDCBAE'],
    FT = ['#F2B9CC', '#ECA9BF', '#E699B3', '#DF8AA7', '#D67C9C', '#D9BDA4', '#C4AA88'],
    FO = ['#E2BCC9', '#DEB0C0', '#D9A2B6', '#D394AB', '#CB86A0', '#CBB497', '#B39C7B'];

  /* ===================== [잎·꽃 색] 끝 ===================== */




  /* =====================================================================
   ★★★ [뼈대: 줄기·가지 (미리 정해 둠)] ★★★
   밑동·꽃병 모양 줄기 다섯·큰 가지·잔가지, 수관 윗선(dome)·아랫단(hem)
   ===================================================================== */
  /* ---- 뼈대: 완성된 모양을 미리 정해 두고, 자란 길이만큼 앞부분만 보임 ---- */
  const SEG = 4,
    BR = [];
  function mk(o) {
    o.ex = o.ex || (o.kind === 0 ? 0.75 : 0.85);
    const n = Math.max(2, Math.ceil(o.Lf / SEG)),
      P = [[o.x, o.y]];
    let a = o.a0,
      x = o.x,
      y = o.y;
    for (let k = 0; k < n; k++) {
      const dif = o.to == null ? 0 : o.to - a;
      a += Math.sign(dif) * Math.min(Math.abs(dif), o.turn || 0) + (k % 2 ? 1 : -1) * rr(1, o.kink || 5, o.e + k);
      const l = o.Lf / n;
      x += SN(a) * l;
      y -= CS(a) * l;
      P.push([x, y, a]);
    }
    P[0][2] = P[1][2];
    o.P = P;
    o.sl = o.Lf / n;
    return o;
  }
  const ptAt = (B, d) => {
    const P = B.P,
      q = cp(d / B.Lf) * (P.length - 1),
      i = Math.min(P.length - 2, Math.floor(q)),
      u = q - i,
      A = P[i],
      C = P[i + 1];
    return [A[0] + (C[0] - A[0]) * u, A[1] + (C[1] - A[1]) * u, C[2]];
  };
  const LEN = (B, p) => {
    const L0 = B.L0 || 0;
    if (p <= B.b) return L0;
    return L0 + (B.Lf - L0) * Math.pow(cp((p - B.b) / (B.pe - B.b)), B.ex);
  };
  const reach = (B, d) => {
    const L0 = B.L0 || 0;
    if (d <= L0) return B.b;
    if (d >= B.Lf) return 9;
    return B.b + (B.pe - B.b) * Math.pow((d - L0) / (B.Lf - L0), 1 / B.ex);
  };
  const prefix = (B, L) => {
    const P0 = B.P,
      P = [];
    for (let i = 0; i < P0.length; i++) {
      if (i * B.sl >= L) {
        P.push(ptAt(B, L));
        break;
      }
      P.push(P0[i]);
    }
    if (P.length < 2) P.push(ptAt(B, L));
    return P;
  };

  /* ---- 수형: 밑동에서 낮게 갈라진 가는 줄기들이 꽃병처럼 벌어지고, 그 위를 하나로 이어진 둥근 지붕 수관이 덮음 ----
   (왼쪽 줄기 하나가 더 길게 기울어 우물 위로 뻗어서, 수관도 왼쪽이 조금 더 길고 낮음)
   TX: 나무 밑동 자리, WX/WY: 우물 자리(왼쪽 수관 아래), CX: 수관 가운데, XL~XR: 수관 왼쪽·오른쪽 끝
   dome(x): 수관 윗선 높이 (가운데가 가장 높고 양쪽으로 둥글게 내려감)
   hem(x) : 늘어진 잎 끝(커튼 아랫단) 높이 - 가운데는 높아 줄기가 보이고, 양쪽 끝으로 갈수록 내려옴 */
  const WK = 1.15; /* 우물 크기 배율 (우물 밑바닥 가운데를 기준으로 키움) */
  const TX = 124,
    WX = 80,
    WY = 160.6,
    WDX = WX - 165,
    CX = 106,
    XL = 22,
    XR = 179;
  const dome = x => {
    const l = x < CX,
      u = cp(l ? (CX - x) / (CX - XL) : (x - CX) / (XR - CX));
    return 34 + (l ? 60 : 54) * Math.pow(u, l ? 1.9 : 2.1);
  };
  const hem = x => {
    const u = cp(x < CX ? (CX - x) / (CX - XL) : (x - CX) / (XR - CX));
    return Math.max(dome(x) + 26, 98 + 34 * Math.pow(u, 1.3));
  };
  /* 가지가 수관 윗선 밖으로 삐져나오지 않게: 길이를 줄여 가며 다시 만들어 보고, 끝내 안 맞으면 버림 */
  const fit = o => {
    for (let t = 0; t < 6; t++) {
      mk(o);
      if (o.P.every(([x, y]) => y >= dome(x) + 1.5)) return o;
      o.Lf *= 0.78;
      if (o.Lf < 6) return null;
    }
    return null;
  };

  /* 줄기: [0] 짧은 밑동, [1~5] 밑동 끝에서 낮게 갈라진 가는 줄기 다섯
   [d(밑동에서 갈라지는 자리), a0(처음 각도), turn, to(나중 각도), 길이, 돋는 때, 다 자라는 때, 잎 없는 아래쪽 길이]
   [1] 가운데 줄기(어린 나무 때의 원줄기를 이어감) [2] 왼쪽으로 길게 기울어 우물 위로 [3] 왼쪽 위 [4] 오른쪽 위 [5] 오른쪽 */
  BR.push(mk({ kind: 0, x: TX, y: 171, a0: 4, turn: 0.3, to: 6, kink: 2, Lf: 24, ex: 0.7, b: 0.02, pe: 0.2, e: 11, par: -1, d: 0, bare: 24 }));
  [
    [23, -2, 0.4, -6, 106, 0.07, 0.74, 44],
    [14, -34, 1, -64, 112, 0.26, 0.9, 46],
    [18, -18, 0.5, -34, 104, 0.22, 0.86, 42],
    [20, 14, 0.5, 26, 92, 0.24, 0.86, 40],
    [16, 34, 0.9, 58, 76, 0.3, 0.88, 34],
  ].forEach(([d, a, tr, to, L, b0, pe, bare], i) => {
    const T = ptAt(BR[0], d);
    BR.push(
      mk({
        kind: 0,
        x: T[0],
        y: T[1],
        a0: a,
        turn: tr,
        to,
        kink: 4,
        Lf: L,
        ex: i ? 0.8 : 0.7,
        b: Math.max(b0, reach(BR[0], d + 2)),
        pe,
        e: 50 + i * 17,
        par: 0,
        d,
        bare,
      })
    );
  });
  const NK = BR.length;
  /* 큰 가지: 줄기의 잎 없는 아래쪽 위에서 좌우로 번갈아 나와 바깥으로 뻗었다가 아래로 휘어 드리움(우산 모양) */
  for (let i = 1; i < NK; i++) {
    const P = BR[i];
    let side = i % 2 ? 1 : -1,
      j = 0;
    for (let d = P.bare + rr(0, 4, P.e + 1); d < P.Lf - 6; d += rr(9, 12, P.e + 20 + j), j++, side = -side) {
      const T = ptAt(P, d),
        e = P.e * 13 + j * 7,
        f = d / P.Lf,
        b = reach(P, d + 6);
      if (b > 0.86) continue;
      const a0 = T[2] + side * rr(38, 56, e),
        o = fit({
          kind: 1,
          x: T[0],
          y: T[1],
          a0,
          turn: 4.2,
          to: (SN(a0) < 0 ? -1 : 1) * rr(108, 132, e + 2),
          kink: 5,
          Lf: rr(26, 40, e + 1) * (1 - 0.25 * f),
          b,
          pe: Math.min(0.92, b + 0.3),
          e,
          par: i,
          d,
        });
      if (o) BR.push(o);
    }
  }
  /* 잔가지: 줄기의 위쪽과 큰 가지에서 */
  const NL = BR.length;
  for (let i = 1; i < NL; i++) {
    const P = BR[i];
    let side = i % 2 ? 1 : -1,
      j = 0;
    for (let d = (P.kind === 0 ? P.bare + 8 : 6) + rr(0, 3, P.e + 3); d < P.Lf - 4; d += rr(6, 8, P.e + 40 + j), j++, side = -side) {
      const T = ptAt(P, d),
        e = P.e * 11 + j * 5 + 3000,
        f = d / P.Lf,
        b = reach(P, d + 4);
      if (b > 0.84) continue;
      const a0 = T[2] + side * rr(30, 48, e),
        o = fit({
          kind: 2,
          x: T[0],
          y: T[1],
          a0,
          turn: 3,
          to: (SN(a0) < 0 ? -1 : 1) * 130,
          kink: 6,
          Lf: rr(12, 21, e + 1) * (1 - 0.3 * f),
          b,
          pe: Math.min(0.94, b + 0.25),
          e,
          par: i,
          d,
        });
      if (o) BR.push(o);
    }
  }

  /* ===================== [뼈대: 줄기·가지 (미리 정해 둠)] 끝 ===================== */




  /* =====================================================================
   ★★★ [잎 다발·꽃 자리 (미리 정해 둠)] ★★★
   가지를 따라 잎 다발, 둥근 지붕 윗선을 덮는 잎 다발 두 줄(가까운 가지에서 잔가지로 이어짐), 수관 아래 안쪽 잎 다발
   ===================================================================== */
  /* ---- 잎 다발 자리: 가지를 따라 한 다발씩 어긋나게. 가지 끝에는 두 다발 ---- */
  const SPR = [];
  BR.forEach((B, bi) => {
    const st = B.kind === 0 ? 3 : B.kind === 1 ? 4.4 : 5.4;
    let sd = bi % 2 ? 1 : -1,
      k = 0;
    for (let d = B.kind === 0 ? 3 : 3.5; d < B.Lf - 1; d += st, k++, sd = -sd) {
      const e = bi * 300 + k;
      let tA = reach(B, d + 1.5);
      if (tA > 0.97) continue;
      /* 줄기 아래쪽(잎 없는 구간)의 잎 다발은 줄기가 굵어지면 아래부터 누렇게 되어 떨어짐 -> 꽃병 모양 줄기가 드러남 */
      const lim = B.kind === 0 ? Math.max(10, B.bare) : 0,
        tF = B.kind === 0 && d < lim ? Math.min(0.95, Math.max(tA + 0.08, B.b + 0.1 + (0.45 * d) / lim) + 0.03 * R(e + 9)) : 9;
      if (tF < tA + 0.06) continue;
      const S = { bi, d, sd, e, tA, tF, L: rr(12, 19, e), da: rr(34, 58, e + 1), fl: B.kind > 0 && R(e + 7) < 0.15, pa: 0 },
        Q = ptAt(B, d);
      /* 수관 아랫단(hem)보다 낮은 안쪽 잎 다발: 어린 나무 때는 제 길이로 자라다가, 수관이 덮이면(70~84%) 그늘져 절반쯤 떨어지고
     나머지는 작은 잎 다발로만 남음 -> 다 자란 나무 가운데 아래로 줄기와 가지가 드러남 */
      if (tF === 9 && Q[1] > hem(Q[0]) - 3) {
        S.low = 1;
        if (R(e + 77) < 0.55) S.tF = Math.max(tA + 0.12, 0.7 + 0.14 * R(e + 78));
        else S.L = rr(4, 7, e + 79);
      }
      SPR.push(S);
    }
    if (bi > 0)
      [-1, 1].forEach(s =>
        SPR.push({
          bi,
          d: B.Lf,
          sd: s,
          e: bi * 300 + 290 + s,
          tA: B.pe - 0.01,
          tF: 9,
          L: rr(11, 16, bi + 7 + s),
          da: 18,
          fl: B.kind > 0 && R(bi * 300 + 297 + s) < 0.18,
          pa: 0,
          tip: 1,
        })
      );
  });
  /* 수관 윗선을 덮는 잎 다발 (두 줄): 둥근 지붕 윗선(dome) 바로 안쪽을 따라 촘촘히 달아, 윗선이 하나로 매끈하게 이어지게 함.
   잎은 윗선의 바깥쪽(꼭대기에서는 옆, 양쪽에서는 바깥 아래)으로 뻗었다가 드리움. 가장 가까운 가지 자리가 자란 뒤에 돋음 */
  [
    [3.5, 2.3, 0],
    [11, 3.4, 1],
  ].forEach(([dy, stp, ring]) => {
    let k = 0;
    for (let x = XL + 4; x <= XR - 4; x += stp, k++) {
      const y = dome(x) + dy;
      let best = null;
      BR.forEach((B, bi) => {
        if (B.kind === 2) return;
        for (let d = 0; d <= B.Lf; d += 2) {
          const q = ptAt(B, d),
            dd = Math.hypot(q[0] - x, q[1] - y);
          if (dd < 22 && (!best || dd < best.dd)) best = { bi, d, dd };
        }
      });
      if (!best) continue;
      const B = BR[best.bi],
        e = 90000 + ring * 5000 + k * 13,
        tA = reach(B, best.d + 1.5) + 0.02;
      if (tA > 0.97) continue;
      const m = (dome(x + 1) - dome(x - 1)) / 2,
        an = Math.atan2(m, 1) / D2R /* 윗선의 바깥쪽 방향 (0=위, -=왼쪽, +=오른쪽) */,
        ca = Math.abs(an) < 26 ? (k % 2 ? 1 : -1) * rr(50, 62, e + 2) : an + (an > 0 ? 1 : -1) * rr(22, 36, e + 2);
      SPR.push({
        bi: best.bi,
        d: best.d,
        bx: x + rr(-0.8, 0.8, e),
        by: y + rr(-0.8, 0.8, e + 1),
        ca,
        sd: 1,
        e,
        tA,
        tF: 9,
        L: rr(15, 21, e + 3),
        da: 0,
        fl: R(e + 4) < 0.1,
        pa: 0,
        cv: 1,
      });
    }
  });
  /* 꽃이 나타나는 때: 잎 다발이 자란 뒤, 55~97%에 고르게 퍼짐 -> 꽃이 하나씩 늘어남 */
  SPR.forEach(S => {
    if (S.fl) S.pa = Math.max(S.tA + 0.06, 0.55 + 0.42 * R(S.e + 8));
  });

  /* ===================== [잎 다발·꽃 자리 (미리 정해 둠)] 끝 ===================== */




  /* =====================================================================
   ★★★ [가지·잎 다발·꽃이삭 그리기] ★★★
   가지 띠(tube), 깃털 잎 다발(spray), 꽃이삭(spike)
   ===================================================================== */
  /* 굵기가 줄어드는 가지 (점들을 따라 띠 모양) */
  function tube(P, w0, w1, col, edge) {
    const n = P.length - 1,
      L = [],
      Q = [];
    for (let k = 0; k <= n; k++) {
      const A = P[Math.max(0, k - 1)],
        B = P[Math.min(n, k + 1)],
        a = Math.atan2(B[0] - A[0], -(B[1] - A[1])),
        w = (w0 + (w1 - w0) * Math.pow(k / n, 0.7)) / 2;
      L.push(P2(P[k][0] - Math.cos(a) * w, P[k][1] - Math.sin(a) * w));
      Q.push(P2(P[k][0] + Math.cos(a) * w, P[k][1] + Math.sin(a) * w));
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

  /* 잎 다발 하나: 가지 위의 점(x,y)에서 방향 a로 뻗다가 dr만큼 아래로 드리움.
   가운데 실가지 + 양옆으로 어긋나게 갈라지는 가는 실가지 (깃털 모양) */
  function spray(x, y, a, L, dr, e) {
    const dx = SN(a),
      dy = -CS(a);
    let ex = dx * (1 - dr) + DV[0] * dr,
      ey = dy * (1 - dr) + DV[1] * dr;
    const el = Math.hypot(ex, ey) || 1;
    ex /= el;
    ey /= el;
    const C = [x + dx * L * (0.5 - 0.15 * dr), y + dy * L * (0.5 - 0.15 * dr)],
      E = [C[0] + ex * L * (0.55 + 0.2 * dr), C[1] + ey * L * (0.55 + 0.2 * dr)];
    const m = 'M' + P2(x, y) + 'Q' + P2(C[0], C[1]) + ' ' + P2(E[0], E[1]),
      sd = [];
    const n = 2 + Math.round(L / 6.3);
    let s = R(e + 3) < 0.5 ? 1 : -1;
    const at = t => {
      const u = 1 - t;
      return [
        u * u * x + 2 * u * t * C[0] + t * t * E[0],
        u * u * y + 2 * u * t * C[1] + t * t * E[1],
        2 * u * (C[0] - x) + 2 * t * (E[0] - C[0]),
        2 * u * (C[1] - y) + 2 * t * (E[1] - C[1]),
      ];
    };
    for (let k = 0; k < n; k++) {
      const t = 0.16 + (0.8 * (k + 0.5)) / n,
        [px, py, tx, ty] = at(t),
        tl = Math.hypot(tx, ty) || 1,
        ta = Math.atan2(tx / tl, -ty / tl) / D2R;
      s = -s;
      const ha = ta + s * rr(30, 42, e + 10 + k);
      let hx2 = SN(ha) * (1 - 0.7 * dr) + DV[0] * 0.7 * dr,
        hy2 = -CS(ha) * (1 - 0.7 * dr) + DV[1] * 0.7 * dr;
      const hl = Math.hypot(hx2, hy2) || 1,
        h = L * (0.38 - 0.24 * t) * rr(0.8, 1.15, e + 20 + k);
      sd.push('M' + P2(px, py) + 'l' + P2((hx2 / hl) * h, (hy2 / hl) * h));
    }
    return { m, sd, at, E };
  }

  /* 꽃이삭 하나: 원기둥 모양. 아래(핀 부분)는 희고 끝(봉오리)은 분홍. o = 핀 정도 */
  /* 꽃이삭: 가는 꽃대에 작은 꽃이 두 줄로 엇갈려 촘촘히 붙음. 아래(핀 꽃)는 희고, 끝(봉오리)은 분홍 한 줄 */
  function spike(F, P, a, l, o, c) {
    const T = step(P[0], P[1], a, l),
      fb = 0.7 * o,
      M = [P[0] + (T[0] - P[0]) * fb, P[1] + (T[1] - P[1]) * fb],
      nx = CS(a) * 0.5,
      ny = SN(a) * 0.5;
    if (fb > 0.08) {
      F.b[c] += 'M' + P2(P[0] + nx, P[1] + ny) + 'L' + P2(M[0] + nx, M[1] + ny);
      F.o[c] += 'M' + P2(P[0] - nx, P[1] - ny) + 'L' + P2(M[0] - nx, M[1] - ny);
    }
    F.tl.push([M, T, c]);
  }

  /* ===================== [가지·잎 다발·꽃이삭 그리기] 끝 ===================== */




  /* =====================================================================
   ★★★ [우물·두레박 틀·어린 에셀나무] ★★★
   모든 목표에 있는 돌우물, 신구약 전체 90% 이후 두레박 틀·물·어린 나무
   완성(100%)에는 두레박이 우물 속으로 내려갔다 물을 길어 올림
   ===================================================================== */
  /* ---- 우물: 처음부터 나무 왼쪽(왼쪽 수관 아래)에 있음. 신구약 전체 90%부터 두레박 틀, 물 ---- */
  /* 우물은 원래 자리(x=165)를 기준으로 그린 뒤 통째로 WX로 옮김 */
  function wellG(E) {
    const WX = 165;
    const ST = '#8C7F6A';
    let s =
      '<ellipse cx="' +
      WX +
      '" cy="173" rx="17" ry="2.6" fill="#A58460" opacity=".45"/>' +
      '<path d="M151.6 160.6V171.2Q165 175.6 178.4 171.2V160.6Q165 165 151.6 160.6Z" fill="#B8AB95" stroke="' +
      ST +
      '" stroke-width=".5"/>';
    let j = '';
    [
      [164.2, [155.5, 162, 169, 175.5]],
      [167.8, [152.8, 158.8, 165.8, 172.6]],
      [171.2, [155.6, 162.4, 169.2, 175.8]],
    ].forEach(([y0, xs], r) => {
      const yy = x => y0 - 3.6 + 2.2 * (1 - Math.pow((x - WX) / 13.4, 2));
      if (r < 2) j += 'M151.6 ' + f1(y0) + 'Q165 ' + f1(y0 + 4.4) + ' 178.4 ' + f1(y0);
      xs.forEach(x => {
        j += 'M' + P2(x, yy(x) + 0.1) + 'V' + f1(yy(x) + 3.5);
      });
    });
    s += '<path d="' + j + '" stroke="' + ST + '" stroke-width=".45" fill="none"/>';
    s +=
      '<ellipse cx="' +
      WX +
      '" cy="' +
      WY +
      '" rx="13.9" ry="3.9" fill="#D2C7B2" stroke="' +
      ST +
      '" stroke-width=".5"/><ellipse cx="' +
      WX +
      '" cy="' +
      f1(WY + 0.3) +
      '" rx="10.8" ry="2.6" fill="#4C4239"/>';
    s +=
      '<path d="M151.9 160.2l2.8.4M157 157.6l.8 1.4M165 156.7v1.3M173 157.6l-.8 1.4M178.1 160.2l-2.8.4M156.6 163.4l1.2-1.2M173.4 163.4l-1.2-1.2" stroke="' +
      ST +
      '" stroke-width=".45"/>';
    const wl = 0.25 + 0.75 * E;
    s +=
      '<ellipse cx="' +
      WX +
      '" cy="' +
      f1(WY + 0.9 - 0.4 * E) +
      '" rx="' +
      f1(8.6 + 1.2 * E) +
      '" ry="' +
      f1(1.4 + 0.4 * E) +
      '" fill="' +
      mx('#516A73', '#6FA3BC', E) +
      '" opacity="' +
      f1(wl) +
      '"/>';
    if (E > 0.3)
      s +=
        '<path d="M' +
        f1(WX - 4) +
        ' ' +
        f1(WY + 0.4) +
        'h3.2M' +
        f1(WX + 1.5) +
        ' ' +
        f1(WY + 1.1) +
        'h2.4" stroke="#DDF0F7" stroke-width=".55" stroke-linecap="round" opacity="' +
        f1(ss(0.3, 0.6, E)) +
        '"/>';
    return s;
  }
  /* 두레박 움직임: 0~14% 위에서 쉼 -> 44%까지 내려감 -> 58%까지 물을 뜸 -> 88%까지 올라옴 -> 위에서 쉼
   tmRope(줄)는 위 끝을 축으로 늘어나고, tmBk(두레박)는 아래로 움직임. tmWt(두레박 속 물)는 물을 뜬 뒤에만 보임
   기기에서 '동작 줄이기'를 켜면 위에 멈춰 있음 */
  const BUCKET =
    '<style>' +
    '.tmRope{transform-box:fill-box;transform-origin:50% 0;animation:tmRope 7s ease-in-out infinite}' +
    '.tmBk{animation:tmBk 7s ease-in-out infinite}' +
    '.tmWt{animation:tmWt 7s linear infinite}' +
    '@keyframes tmBk{0%,14%{transform:translateY(0)}44%,58%{transform:translateY(13px)}88%,100%{transform:translateY(0)}}' +
    '@keyframes tmRope{0%,14%{transform:scaleY(1)}44%,58%{transform:scaleY(@K)}88%,100%{transform:scaleY(1)}}' +
    '@keyframes tmWt{0%,50%{opacity:0}53%,97%{opacity:1}100%{opacity:0}}' +
    '@media (prefers-reduced-motion:reduce){.tmRope,.tmBk,.tmWt{animation:none!important}}' +
    '</style>';
  /* 두레박 틀 (우물 뒤 기둥 2개 + 가로대 + 줄 + 두레박). done = 완성(100%) */
  function frameG(E, done) {
    let s = '';
    const W = '#8A6A48',
      WD = '#5E4630';
    [
      [153.4, 0],
      [176.6, 0.12],
    ].forEach(([x, o]) => {
      const g = ss(o, o + 0.25, E);
      if (g < 0.04) return;
      const top = 162 - 21 * g;
      s += '<path d="M' + f1(x - 1) + ' 162.6V' + f1(top) + 'H' + f1(x + 1) + 'V162.6Z" fill="' + W + '" stroke="' + WD + '" stroke-width=".45"/>';
    });
    const bg = ss(0.35, 0.5, E);
    if (bg > 0.04)
      s +=
        '<rect x="' +
        f1(165 - 13.8 * bg) +
        '" y="140" width="' +
        f1(27.6 * bg) +
        '" height="2.4" rx="1.2" fill="' +
        W +
        '" stroke="' +
        WD +
        '" stroke-width=".45"/>';
    /* 줄과 두레박. done(완성)이면 두레박이 우물 속으로 내려갔다가 물을 담아 올라옴 (7초마다 되풀이)
    두레박 틀은 우물보다 먼저 그려서, 내려간 두레박은 우물 앞벽에 가려 보이지 않음 */
    const rg = ss(0.5, 0.68, E);
    if (rg > 0.04) {
      const by = 143 + 9 * rg;
      const rope = '<path d="M165 142.2V' + f1(by) + '" stroke="#6B5A44" stroke-width=".55"/>',
        bk =
          '<path d="M' +
          f1(162.2) +
          ' ' +
          f1(by + 0.4) +
          'h5.6l-.7 5.2h-4.2Z" fill="#9A7650" stroke="' +
          WD +
          '" stroke-width=".45" opacity="' +
          f1(rg) +
          '"/><path d="M162.6 ' +
          f1(by + 2) +
          'h4.8M162.8 ' +
          f1(by + 4) +
          'h4.4" stroke="' +
          WD +
          '" stroke-width=".4" opacity="' +
          f1(rg) +
          '"/><path d="M162.2 ' +
          f1(by + 0.4) +
          'Q165 ' +
          f1(by - 2.6) +
          ' 167.8 ' +
          f1(by + 0.4) +
          '" stroke="' +
          WD +
          '" stroke-width=".45" fill="none"/>';
      if (done) {
        const k = f1(1 + 13 / (by - 142.2)); /* 두레박이 13 내려갈 때 줄이 늘어나는 배율 */
        s +=
          BUCKET.replace('@K', k) +
          '<g class="tmRope">' +
          rope +
          '</g><g class="tmBk">' +
          bk +
          '<ellipse class="tmWt" cx="165" cy="' +
          f1(by + 0.6) +
          '" rx="2.6" ry=".55" fill="#6FA3BC" opacity="0"/></g>';
      } /* 길어 올린 물 */
      else s += rope + bk;
    }
    return s;
  }
  /* 어린 에셀나무 (신구약 전체 마무리): 땅의 한 점에서 가는 줄기와 깃털 잎 다발 */
  function sapling(x, H, g, e, lv) {
    if (g < 0.03) return '';
    const h = H * Math.pow(g, 0.8),
      top = [x + 0.8 * g, 171 - h];
    let s =
      '<path d="M' +
      P2(x, 171.5) +
      'Q' +
      P2(x - 0.6, 171 - h * 0.5) +
      ' ' +
      P2(top[0], top[1]) +
      '" stroke="' +
      mx('#9CC765', '#7A5A44', g) +
      '" stroke-width="' +
      f1(0.7 + 0.7 * g) +
      '" stroke-linecap="round" fill="none"/>';
    const nn = Math.round(2 + 4 * g);
    for (let k = 0; k < nn; k++) {
      const f = 0.35 + (0.65 * (k + 1)) / nn,
        px = x + (top[0] - x) * f,
        py = 171 - h * f,
        sd = k % 2 ? 1 : -1,
        o = spray(px, py, sd * rr(30, 50, e + k) + (k == nn - 1 ? sd * -20 : 0), (5 + 5 * g) * (1.1 - 0.3 * f), 0.2 * g, e + k * 9);
      lv[k == nn - 1 ? 6 : k % 2 ? 5 : 4].push(o.m + o.sd.join(''));
    }
    return s;
  }

  /* ===================== [우물·두레박 틀·어린 에셀나무] 끝 ===================== */




  /* =====================================================================
   ★★★ [땅속 단면·날아온 씨앗] ★★★
   2~32% 땅속 뿌리, 1~5% 솜털 달린 씨앗
   ===================================================================== */
  /* ---- 땅속 단면 (2~32%): 씨앗이 앉은 자리 아래로 곧은뿌리가 깊이 내려가고, 새싹 단계에 곁뿌리가 나옴 ---- */
  function under(p, ID) {
    const o = ss(0.015, 0.035, p) * (1 - ss(0.24, 0.32, p));
    if (o < 0.02) return '';
    const id = 'tmU' + ID,
      W = '#F6F0DA',
      x0 = TX + 0.4;
    let s =
      '<defs><radialGradient id="' +
      id +
      '"><stop offset="0" stop-color="#9C7148" stop-opacity=".95"/><stop offset=".65" stop-color="#A47A52" stop-opacity=".7"/><stop offset="1" stop-color="#A47A52" stop-opacity="0"/></radialGradient></defs>' +
      '<g opacity="' +
      f1(o) +
      '"><ellipse cx="' +
      TX +
      '" cy="179.6" rx="28" ry="8.6" fill="url(#' +
      id +
      ')"/>';
    /* 곧은뿌리: 3~12%에 곧게 깊이 내려감 */
    const rl = ss(0.03, 0.12, p);
    if (rl > 0.02) {
      const P = [];
      for (let k = 0; k <= 12; k++) {
        const t = (k / 12) * rl;
        P.push(P2(x0 + 0.8 * Math.sin(t * 7) * t, 173.4 + 15 * t));
      }
      s +=
        '<path d="M' +
        P.join('L') +
        '" stroke="' +
        W +
        '" stroke-width="' +
        f1(0.7 + 0.7 * ss(0.06, 0.24, p)) +
        '" stroke-linecap="round" fill="none"/>';
    }
    /* 곁뿌리: 새싹 단계(10~24%)에 짧게 몇 가닥 */
    const la = ss(0.1, 0.24, p);
    if (la > 0.03) {
      let d = '';
      [
        [0.3, -8, 2.6],
        [0.48, 7, 2.2],
        [0.7, -5, 1.6],
      ].forEach(([t, dx, dy]) => {
        const y = 173.4 + 15 * t,
          x = x0 + 0.8 * Math.sin(t * 7) * t;
        d += 'M' + P2(x, y) + 'Q' + P2(x + dx * 0.45 * la, y + 0.3) + ' ' + P2(x + dx * la, y + dy * la);
      });
      s += '<path d="' + d + '" stroke="' + W + '" stroke-width=".5" stroke-linecap="round" fill="none"/>';
    }
    /* 뿌리털 */
    const hr = ss(0.07, 0.18, p);
    if (hr > 0.05)
      s +=
        '<path d="M' +
        P2(x0 - 0.4, 178) +
        'l-1 .4M' +
        P2(x0 + 0.4, 181) +
        'l1 .3M' +
        P2(x0 - 0.4, 184.4) +
        'l-1 .4M' +
        P2(x0 + 0.4, 187) +
        'l1 .2" stroke="' +
        W +
        '" stroke-width=".3" opacity="' +
        f1(hr) +
        '"/>';
    return s + '</g>';
  }

  /* ---- 1~5%: 솜털 달린 씨앗이 날아와 우물 곁 흙 둔덕 위에 앉음 -> 그 자리에서 싹이 올라옴 ---- */
  function seedG(p) {
    const fall = ss(0, 0.012, p),
      sx = TX + 14 - 13.5 * fall,
      sy = 138 + 27.2 * fall,
      fl = 1 - ss(0.02, 0.035, p),
      so = 1 - ss(0.045, 0.07, p);
    if (so < 0.03) return '';
    let s = '';
    if (fl > 0.03) {
      let h = '';
      for (let k = 0; k < 9; k++) {
        const a = -44 + k * 11,
          l = 5.4 + 1.6 * R(k + 3);
        h += 'M' + P2(sx + 1.6, sy - 0.6) + 'l' + P2(SN(a) * l, -CS(a) * l);
      }
      s +=
        '<path d="' +
        h +
        '" stroke="#D6CEC0" stroke-width=".8" stroke-linecap="round" opacity="' +
        f1(fl) +
        '"/><path d="' +
        h +
        '" stroke="#FFFFFF" stroke-width=".4" stroke-linecap="round" opacity="' +
        f1(fl) +
        '"/>';
    }
    s +=
      '<ellipse cx="' +
      f1(sx) +
      '" cy="' +
      f1(sy) +
      '" rx="2.3" ry=".9" transform="rotate(-18 ' +
      P2(sx, sy) +
      ')" fill="#8C6A45" stroke="#5E4630" stroke-width=".3" opacity="' +
      f1(so) +
      '"/>';
    return s;
  }

  /* ===================== [땅속 단면·날아온 씨앗] 끝 ===================== */




  /* =====================================================================
   ★★★ [그리기 본체] ★★★
   진행률 p에 맞춰 모든 조각을 순서대로 쌓아 SVG 글자를 만듦
   ===================================================================== */
  /* ---- 그리기 ---- */
  let UID = 0;
  function tamT(T, p, r, tot) {
    const ID = String(++UID);
    p = cp(p);
    const full = tot >= 1189,
      E = full && p > 0.9 ? ss(0.9, 1, p) : 0,
      lv = LC.map(() => []),
      sv = LC.map(() => []);
    /* 우물 (모든 목표, 처음부터). 신구약 전체면 두레박 틀이 우물 뒤에 섬 */
    let wl =
      '<g transform="translate(' +
      f1(WDX + 165 * (1 - WK)) +
      ' ' +
      f1(173 * (1 - WK)) +
      ') scale(' +
      WK +
      ')">' +
      (E > 0 ? frameG(E, r >= tot) : '') +
      wellG(E) +
      '</g>' +
      under(p, ID);

    const q = cp((p - 0.1) / 0.9),
      L = BR.map(B => LEN(B, p)),
      bark = mx(mx('#9CB466', '#8A6650', ss(0.1, 0.4, p)), '#4A3B33', ss(0.4, 0.95, p)),
      bdk = lt(bark, -0.38),
      twc = mx(bark, '#6E4E3E', 0.4),
      sc = 0.82 + 0.18 * ss(0.1, 0.7, p),
      drop = ss(0.25, 0.8, p);
    let br = '',
      tw = '',
      st = '',
      sb = '',
      cvt = '';
    /* 줄기·가지 (잔가지는 선, 줄기와 큰 가지는 굵기가 줄어드는 띠) */
    const W0 = 1.2 + 8.6 * Math.pow(cp((p - 0.04) / 0.96), 0.8); /* 밑동 굵기 */
    for (let i = BR.length - 1; i >= 0; i--) {
      const B = BR[i],
        Lc = L[i];
      if (Lc < 0.6) continue;
      const P = prefix(B, Lc),
        ag = cp((p - B.b) / 0.6);
      if (B.kind === 2) {
        tw += 'M' + P.map(v => P2(v[0], v[1])).join('L');
        continue;
      }
      /* 밑동은 짧고 굵게, 갈라진 줄기는 가늘게(사진처럼 가늘고 짙은 줄기) */
      const w0 = i === 0 ? W0 : B.kind === 0 ? Math.min(W0 * 0.46, 0.9 + 3.8 * Math.pow(ag, 0.85)) : 0.6 + 1.3 * ag;
      br += tube(P, w0, i === 0 ? W0 * 0.62 : B.kind === 0 ? 0.9 : 0.6, B.kind === 1 ? mx(bark, twc, 0.25) : bark, B.kind === 0 ? bdk : null);
    }
    /* 밑동: 땅에 넓게 퍼지는 뿌리목 */
    if (W0 > 2.5) {
      const k = ss(0.12, 0.8, p);
      [-1, 1].forEach(s => {
        const x0 = TX + s * W0 * 0.46,
          y0 = 171 - W0 * 1.7,
          xe = TX + s * Math.min(18, W0 * (1.05 + 0.55 * k)),
          cx = TX + s * W0 * 0.56,
          c = 'M' + P2(x0, y0) + 'C' + P2(cx, y0 + W0 * 0.9) + ' ' + P2(cx + s * W0 * 0.2, 168) + ' ' + P2(xe, 170.2) + 'L' + TX + ' 170.6Z';
        st +=
          '<path d="' +
          c +
          '" fill="' +
          bark +
          '"/><path d="M' +
          P2(x0, y0) +
          'C' +
          P2(cx, y0 + W0 * 0.9) +
          ' ' +
          P2(cx + s * W0 * 0.2, 168) +
          ' ' +
          P2(xe, 170.2) +
          '" stroke="' +
          bdk +
          '" stroke-width=".5" fill="none"/>';
      });
    }
    /* 나무껍질: 세로로 갈라진 깊은 결 (원줄기와 두 갈래의 아랫부분) */
    const bq = ss(0.3, 0.75, p);
    if (bq > 0.03) {
      let d = '',
        hl = '';
      [0, 1, 2, 3, 4, 5].forEach(bi => {
        const B = BR[bi],
          Lc = Math.min(L[bi], bi ? 22 : 24);
        if (Lc < 3) return;
        const P = prefix(B, Lc),
          n = B.P.length - 1,
          w0 = bi ? Math.min(W0 * 0.46, 0.9 + 3.8 * Math.pow(cp((p - B.b) / 0.6), 0.85)) : W0,
          nl = bi ? 2 : 5;
        for (let s = 0; s < nl; s++) {
          const o = ((s - (nl - 1) / 2) / Math.max(1, nl - 1)) * 0.72;
          let dd = '';
          P.forEach((v, k) => {
            const w = (w0 + (0.9 - w0) * Math.pow(k / n, 0.7)) / 2,
              A = P[Math.max(0, k - 1)],
              C = P[Math.min(P.length - 1, k + 1)],
              a = Math.atan2(C[0] - A[0], -(C[1] - A[1])),
              j = (R(bi * 50 + s * 9 + k) - 0.5) * 0.5;
            dd += (k ? 'L' : 'M') + P2(v[0] + Math.cos(a) * w * (o + j * 0.2), v[1] + Math.sin(a) * w * (o + j * 0.2));
          });
          if (s % 2) hl += dd;
          else d += dd;
        }
      });
      sb +=
        '<path d="' +
        d +
        '" stroke="' +
        lt(bark, -0.5) +
        '" stroke-width=".75" fill="none" stroke-linejoin="round" opacity="' +
        f1(0.85 * bq) +
        '"/><path d="' +
        hl +
        '" stroke="' +
        lt(bark, 0.22) +
        '" stroke-width=".55" fill="none" stroke-linejoin="round" opacity="' +
        f1(0.7 * bq) +
        '"/>';
    }

    /* ---- 잎 다발 ---- */
    const F = { s: '', o: FB.map(() => ''), b: FB.map(() => ''), t: FB.map(() => ''), tl: [], d: '' };
    /* 수관 바탕(ms): 잎 다발마다 그 가운데에 둥근 자리를 하나씩 모아 한 경로로 칠함.
    겹친 곳도 한 번만 칠해져(같은 방향의 원) 하나로 이어진 둥근 지붕 덩어리가 됨. 깃털 잎 다발은 그 위에 그림 */
    let ms = '';
    const mo = ss(0.5, 0.86, p);
    const blob = (x, y, r) => {
      ms += 'M' + P2(x - r, y) + 'a' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(2 * r) + ' 0a' + f1(r) + ' ' + f1(r) + ' 0 1 0 ' + f1(-2 * r) + ' 0';
    };
    const put = (o, v, e, back) => {
      const A = back ? sv : lv,
        dk = v >= 6 ? v : v <= 1 ? v : Math.max(2, v - 1),
        li = v >= 6 ? v : v <= 1 ? v : Math.min(5, v + 1);
      A[R(e + 21) < 0.5 ? dk : v].push(o.m);
      o.sd.forEach((h, k) => A[R(e + 30 + k) < 0.4 ? li : R(e + 50 + k) < 0.5 ? dk : v].push(h));
    };
    SPR.forEach(V => {
      const B = BR[V.bi];
      if (p < V.tA || p > V.tF || L[V.bi] < V.d - 0.5) return;
      const gr = ss(V.tA, V.tA + 0.05, p),
        fo = 1 - ss(V.tF - 0.012, V.tF, p);
      if (gr * fo < 0.05) return;
      /* 윗선 덮개 잎 다발은 가지에서 떨어진 자리(bx,by)에 달리므로, 가장 가까운 가지 자리에서 잔가지를 뻗어 이어 줌
     (잎이 허공에서 나오지 않게). 잔가지는 위로 살짝 휘었다가 잎 다발 밑으로 들어감.
     에셀나무의 어린 가지처럼 가늘고 초록빛이라 잎 다발 사이에서 도드라지지 않음 */
      if (V.bx != null) {
        const b = ptAt(B, V.d),
          gx = V.bx - b[0],
          gy = V.by - b[1],
          dd = Math.hypot(gx, gy);
        if (dd > 1.5) {
          const k = ss(V.tA - 0.03, V.tA + 0.02, p),
            ex = b[0] + gx * k,
            ey = b[1] + gy * k;
          cvt += 'M' + P2(b[0], b[1]) + 'Q' + P2(b[0] + gx * k * 0.5, b[1] + gy * k * 0.5 - 0.22 * dd * k) + ' ' + P2(ex, ey);
        }
      }
      /* 방향: 수관 윗선 가까이(top)에서 위로 곧게 솟는 잎 다발은 옆으로 눕혀 윗선이 매끈하게 */
      const Q = V.bx != null ? [V.bx, V.by, 0] : ptAt(B, V.d),
        age = p - V.tA,
        a1 = Q[2] + V.sd * V.da,
        top = Q[1] < dome(Q[0]) + 14,
        a = V.ca != null ? V.ca : top && Math.abs(nA(a1)) < 60 ? (nA(a1) > 0 ? 1 : -1) * rr(55, 66, V.e + 41) : a1,
        Ls = V.L * sc * (0.4 + 0.6 * gr) * (1 + 0.7 * ss(V.tA + 0.04, V.tA + 0.28, p)) * (B.kind === 0 ? 1 : 1 + 0.75 * drop),
        dr = Math.min(0.95, drop * (0.6 + 0.4 * R(V.e + 13)) * ss(0, 0.1, age) + 0.15 * drop);
      /* 길이: 늘어진 끝이 커튼 아랫단(hem)에서 가지런히 멈추게. 안쪽 낮은 잎 다발은 땅 가까이(150)까지만. 어린 나무(28% 전)는 제한을 풀어 제 길이로 자람(28~45%에 차츰 제한) */
      const Lm =
        V.low || V.tF < 9
          ? Math.max(4, (150 - Q[1]) / (0.4 + 0.8 * dr))
          : Math.max(3 + 14 * (1 - ss(0.28, 0.45, p)), (hem(Q[0]) - Q[1]) / (0.4 + 0.8 * dr));
      const o = spray(Q[0], Q[1], a, Math.min(Ls, Lm), dr, V.e),
        back = !V.cv && R(V.e + 4) < 0.28;
      let v;
      if (p > V.tF - 0.035) v = 7;
      else if (age < 0.04) v = 6;
      else if (back) v = R(V.e + 5) < 0.5 ? 0 : 1;
      else {
        const l = 0.62 - (Q[1] - 34) / 120 - (Q[0] - CX) / 300 + (R(V.e + 6) - 0.5) * 0.5;
        v = l > 0.8 ? 5 : l > 0.57 ? 4 : l > 0.33 ? 3 : 2;
      }
      put(o, v, V.e, back && v < 6);
      if (mo > 0.03 && age > 0.04 && v < 7) {
        const Lu = Math.min(Ls, Lm),
          M = o.at(0.7);
        if (Lu > 5 && !V.low && M[0] > XL + 16 && M[0] < XR - 16) {
          const r = 0.2 * Lu + 1;
          blob(M[0] + (CX - M[0]) * 0.08, Math.max(M[1], Q[1] + 1.5 * r, dome(M[0]) + r + 9), r);
        }
      } /* 덩어리가 잎 다발 밖(윗선·양쪽 끝)으로 비어져 나오지 않게 */
      /* 꽃이삭: 잎 다발 끝쪽 실가지 위에서 여러 개가 앞쪽으로 갈라져 나옴 */
      if (V.fl && p > V.pa) {
        const g = ss(V.pa, V.pa + 0.05, p),
          op = ss(V.pa + 0.02, V.pa + 0.1, p),
          fd0 = Math.max(V.pa + 0.22, 0.88 + 0.07 * R(V.e + 11)),
          fd = R(V.e + 12) < 0.5 ? ss(fd0, fd0 + 0.05, p) : 0,
          n = 3 + Math.floor(R(V.e + 14) * 3),
          c0 = rr(-0.4, 4.4, V.e + 15);
        for (let k = 0; k < n; k++) {
          const ee = V.e * 7 + k,
            t = 0.5 + (0.5 * (k + 0.5)) / n,
            [px, py, tx, ty] = o.at(t),
            tl = Math.hypot(tx, ty) || 1,
            ta = Math.atan2(tx / tl, -ty / tl) / D2R,
            sd = k % 2 ? 1 : -1;
          let a2 = ta + sd * rr(18, 42, ee);
          a2 += ((((a2 % 360) + 540) % 360) - 180 > 0 ? -1 : 1) * 12 * ss(0.3, 1, dr); /* 끝이 조금 위로 */
          if (top && Math.abs(nA(a2)) < 100) a2 = (nA(a2) > 0 ? 1 : -1) * rr(100, 125, ee + 3); /* 수관 윗선 가까이에서는 꽃이삭이 위로 솟지 않게 */
          const c = fd > 0.6 ? 6 : fd > 0.1 ? 5 : Math.max(0, Math.min(4, Math.round(c0 + rr(-1, 1, ee + 1))));
          spike(F, [px, py], a2, (3 + 2.6 * R(ee + 2)) * (0.45 + 0.55 * g), op, c);
        }
      }
    });
    /* 자라는 가지 끝의 새잎 (자라는 동안만) */
    BR.forEach((B, i) => {
      const Lc = L[i];
      if (Lc < 1 || p > B.pe + 0.02) return;
      const g = 1 - ss(B.pe - 0.02, B.pe + 0.02, p);
      if (g < 0.05) return;
      const Q = ptAt(B, Lc);
      [-14, 16].forEach((da, k) => {
        const o = spray(Q[0], Q[1], Q[2] + da, (B.kind === 0 ? 5 : 4.2) * sc * g, 0, i * 5 + k);
        lv[6].push(o.m + o.sd.join(''));
      });
    });

    /* 신구약 전체 마무리: 우물 곁에 어린 에셀나무 두 그루 */
    let sap = '';
    const sl = LC.map(() => []);
    if (E > 0) {
      sap += sapling(TX + 34, 18, ss(0.3, 1, E), 900, sl) + sapling(WX - 24, 13, ss(0.55, 1, E), 950, sl);
    }

    const PV = (A, v) =>
      A[v].length
        ? '<path d="' +
          A[v].join('') +
          '" stroke="' +
          LC[v] +
          '" stroke-width="' +
          f1(LW[v] * (1.15 - 0.1 * q)) +
          '" stroke-linecap="round" fill="none"/>'
        : '';
    F.tl.forEach(([M, T, c]) => {
      F.t[c] += 'M' + P2(M[0], M[1]) + 'L' + P2(T[0], T[1]);
    });
    /* 꽃 하나하나 = 점선의 둥근 점. 테두리 색 점을 조금 크게 먼저 그려 꽃마다 윤곽이 보이게 */
    const dot = (d, col, w, gap, off) =>
      d
        ? '<path d="' +
          d +
          '" stroke="' +
          col +
          '" stroke-width="' +
          w +
          '" stroke-dasharray="0 ' +
          gap +
          '"' +
          (off ? ' stroke-dashoffset="' + off + '"' : '') +
          ' stroke-linecap="round" fill="none"/>'
        : '';
    let fl = '';
    FB.forEach((x, c) => {
      const b2 = F.b[c] + F.o[c];
      fl +=
        dot(F.b[c], FO[c], 1.7, 1.3) +
        dot(F.b[c], FB[c], 1.25, 1.3) +
        dot(F.o[c], FO[c], 1.7, 1.3, 0.65) +
        dot(F.o[c], FB[c], 1.25, 1.3, 0.65) +
        dot(F.t[c], FO[c], 1.5, 1.35) +
        dot(F.t[c], FT[c], 1.05, 1.35);
    });
    /* 바탕 덩어리는 가장자리를 흐리게(blur) 해서 잎 다발 사이로 은은하게 비치게 */
    const MS = ms
      ? '<filter id="tmB' +
        ID +
        '" x="-10%" y="-10%" width="120%" height="120%"><feGaussianBlur stdDeviation="1.2"/></filter>' +
        '<path d="' +
        ms +
        '" fill="' +
        mx(LC[2], LC[1], 0.35) +
        '" opacity="' +
        f1(0.42 * mo) +
        '" filter="url(#tmB' +
        ID +
        ')"/>'
      : '';
    return (
      wl +
      MS +
      PV(sv, 0) +
      PV(sv, 1) +
      PV(sv, 7) +
      st +
      br +
      sb +
      (cvt ? '<path d="' + cvt + '" stroke="' + mx(LC[2], twc, 0.3) + '" stroke-width=".55" stroke-linecap="round" fill="none"/>' : '') +
      (tw
        ? '<path d="' +
          tw +
          '" stroke="' +
          twc +
          '" stroke-width="' +
          f1(0.55 + 0.5 * q) +
          '" stroke-linecap="round" stroke-linejoin="round" fill="none"/>'
        : '') +
      PV(lv, 7) +
      PV(lv, 0) +
      PV(lv, 1) +
      PV(lv, 2) +
      PV(lv, 3) +
      PV(lv, 4) +
      PV(lv, 5) +
      PV(lv, 6) +
      fl +
      sap +
      [4, 5, 6].map(v => PV(sl, v)).join('') +
      seedG(p)
    );
  }
  /* ===================== [그리기 본체] 끝 ===================== */




  /* =====================================================================
   ★★★ [등록] ★★★
   ns=1: 완성 때 앱의 반짝이(✦)를 생략, mx=124: 앱이 흙무덤을 밑동 자리에 그림
   ===================================================================== */
  tamT.ns = 1;
  tamT.mx = TX; /* index.html의 흙 둔덕을 나무 밑동 자리에 그려 달라는 표시 */
  window.TREEFX['에셀나무'] = tamT;
  /* ===================== [등록] 끝 ===================== */




})();
