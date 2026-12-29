// ============================================================================
// 《万象仙图》V6 · 馆藏清朗古宣与宋代宣和装裱精雕工坊（经 Carbon High 毒舌复审重铸）
// Procedural Museum-Grade Patina Textures (Luminous Song Xuan / Bamboo Paper /
// Woven Song Brocade / Russet Celadon Jade) + High-Craft Sculpted SVGs
// ============================================================================
(function () {
  "use strict";

  function makeRng(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeCanvas(w, h) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return [c, c.getContext("2d")];
  }

  // 1. 澄心堂清朗古宣（高明度温润米宣：竹帘纹 + 桑皮长纤维 + 淡茶云晕 + 泥金云母微光 + 细卷折痕）
  function bakeAntiqueXuan() {
    const W = 512, H = 512;
    const [c, g] = makeCanvas(W, H);
    const rng = makeRng(20261229);

    // Luminous warm Song rice-paper ivory-ochre (clear, refined, NOT muddy burnt toast!)
    const base = g.createLinearGradient(0, 0, W, H);
    base.addColorStop(0, "#ede0be");
    base.addColorStop(0.5, "#e5d3a8");
    base.addColorStop(1, "#dac290");
    g.fillStyle = base;
    g.fillRect(0, 0, W, H);

    // Gentle organic tea-patina & aging clouds
    for (let i = 0; i < 32; i++) {
      const x = rng() * W, y = rng() * H, r = 36 + rng() * 115;
      const grad = g.createRadialGradient(x, y, 2, x, y, r);
      const warm = rng() > 0.42;
      grad.addColorStop(0, warm ? `rgba(146, 102, 42, ${0.032 + rng() * 0.042})` : `rgba(252, 244, 222, ${0.07 + rng() * 0.06})`);
      grad.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = grad;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }

    // Crisp bamboo-screen laid lines (古宣竹帘横纹 + 竖链线)
    g.fillStyle = "rgba(116, 78, 30, 0.052)";
    for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    g.fillStyle = "rgba(116, 78, 30, 0.04)";
    for (let x = 20; x < W; x += 40) g.fillRect(x, 0, 1, H);

    // Subtle mineral tooth grain
    for (let i = 0; i < 3200; i++) {
      const x = rng() * W, y = rng() * H;
      g.fillStyle = rng() > 0.42
        ? `rgba(104, 68, 26, ${0.025 + rng() * 0.045})`
        : `rgba(255, 248, 232, ${0.05 + rng() * 0.06})`;
      g.fillRect(x, y, 1 + rng() * 1.3, 1 + rng() * 1.3);
    }

    // Long raw mulberry & hemp paper fibers (清晰可辨的桑皮长纤维)
    for (let i = 0; i < 280; i++) {
      const x = rng() * W, y = rng() * H;
      const len = 10 + rng() * 38;
      const ang = rng() * Math.PI * 2;
      g.strokeStyle = rng() > 0.28
        ? `rgba(118, 78, 28, ${0.065 + rng() * 0.095})`
        : `rgba(255, 246, 224, ${0.15 + rng() * 0.16})`;
      g.lineWidth = 0.45 + rng() * 0.65;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(ang + 0.35) * len * 0.5, y + Math.sin(ang + 0.35) * len * 0.5, x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }

    // Subtle shimmering mica & gold-dust flecks (澄心堂粉笺云母微光)
    for (let i = 0; i < 48; i++) {
      const x = rng() * W, y = rng() * H, s = 1.2 + rng() * 2.2;
      g.fillStyle = rng() > 0.45 ? `rgba(218, 174, 78, ${0.14 + rng() * 0.18})` : `rgba(255, 250, 236, ${0.22 + rng() * 0.2})`;
      g.save();
      g.translate(x, y);
      g.rotate(rng() * Math.PI);
      g.fillRect(-s / 2, -s / 2, s, s * 0.65);
      g.restore();
    }

    // Delicate horizontal scroll-unrolling age creases (百年卷舒微折痕)
    [92, 234, 386].forEach(cy => {
      g.strokeStyle = "rgba(104, 68, 24, 0.075)";
      g.lineWidth = 0.9;
      g.beginPath();
      g.moveTo(0, cy);
      for (let x = 0; x <= W; x += 32) g.lineTo(x, cy + (rng() - 0.5) * 1.8);
      g.stroke();
      g.strokeStyle = "rgba(255, 248, 228, 0.14)";
      g.beginPath();
      g.moveTo(0, cy + 1.1);
      g.lineTo(W, cy + 1.1);
      g.stroke();
    });

    // Tasteful tiny foxing specks (清雅岁斑)
    for (let i = 0; i < 28; i++) {
      const x = rng() * W, y = rng() * H, r = 0.6 + rng() * 1.5;
      const fg = g.createRadialGradient(x, y, 0, x, y, r * 2);
      fg.addColorStop(0, `rgba(116, 68, 22, ${0.14 + rng() * 0.14})`);
      fg.addColorStop(1, "rgba(116, 68, 22, 0)");
      g.fillStyle = fg;
      g.beginPath();
      g.arc(x, y, r * 2, 0, Math.PI * 2);
      g.fill();
    }

    return c.toDataURL("image/png");
  }

  // 2. 宋刻旧竹纸（明润泛黄竹纸：无脏黑焦边，留干净天头眉批区 + 淡雅翻页包浆 + 竹帘纤维）
  function bakeAntiqueBookPaper() {
    const W = 540, H = 640;
    const [c, g] = makeCanvas(W, H);
    const rng = makeRng(11270518);

    // Warm scholarly Song bamboo paper (legible, aged yet clean, zero charred margins!)
    const bg = g.createRadialGradient(W * 0.48, H * 0.46, 50, W * 0.5, H * 0.5, W * 0.9);
    bg.addColorStop(0, "#ecddba");
    bg.addColorStop(0.58, "#e1caa0");
    bg.addColorStop(0.90, "#cfb17d");
    bg.addColorStop(1, "#be9a60");
    g.fillStyle = bg;
    g.fillRect(0, 0, W, H);

    // Soft organic patina mottling
    for (let i = 0; i < 36; i++) {
      const x = rng() * W, y = rng() * H, r = 34 + rng() * 120;
      const gr = g.createRadialGradient(x, y, 2, x, y, r);
      gr.addColorStop(0, `rgba(132, 86, 30, ${0.03 + rng() * 0.04})`);
      gr.addColorStop(1, "rgba(132, 86, 30, 0)");
      g.fillStyle = gr;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }

    // Bamboo screen ribs & vertical chain lines
    g.fillStyle = "rgba(104, 66, 22, 0.058)";
    for (let y = 0; y < H; y += 3) g.fillRect(0, y, W, 1);
    g.fillStyle = "rgba(104, 66, 22, 0.044)";
    for (let x = 22; x < W; x += 34) g.fillRect(x, 0, 1, H);

    // Fine bamboo & mulberry pulp fibers
    for (let i = 0; i < 320; i++) {
      const x = rng() * W, y = rng() * H, len = 7 + rng() * 28, ang = rng() * Math.PI * 2;
      g.strokeStyle = rng() > 0.25
        ? `rgba(110, 70, 24, ${0.065 + rng() * 0.095})`
        : `rgba(255, 246, 224, ${0.14 + rng() * 0.14})`;
      g.lineWidth = 0.45 + rng() * 0.7;
      g.beginPath();
      g.moveTo(x, y);
      g.quadraticCurveTo(x + Math.cos(ang + 0.45) * len * 0.5, y + Math.sin(ang + 0.45) * len * 0.5, x + Math.cos(ang) * len, y + Math.sin(ang) * len);
      g.stroke();
    }

    // Subtle warm thumb-handling patina ONLY at the extreme outer bottom corners
    [[W - 14, H - 14], [14, H - 14]].forEach(([px, py]) => {
      const tg = g.createRadialGradient(px, py, 6, px, py, 92);
      tg.addColorStop(0, "rgba(128, 78, 24, 0.18)");
      tg.addColorStop(0.55, "rgba(128, 78, 24, 0.07)");
      tg.addColorStop(1, "rgba(128, 78, 24, 0)");
      g.fillStyle = tg;
      g.beginPath();
      g.arc(px, py, 92, 0, Math.PI * 2);
      g.fill();
    });

    // Gentle edge age tone (soft, never darkens top marginalia!)
    const edgeTop = g.createLinearGradient(0, 0, 0, 24);
    edgeTop.addColorStop(0, "rgba(118, 76, 26, 0.13)");
    edgeTop.addColorStop(1, "rgba(118, 76, 26, 0)");
    g.fillStyle = edgeTop; g.fillRect(0, 0, W, 24);

    // Subtle foxing & 2 tiny far-margin pinholes
    for (let i = 0; i < 34; i++) {
      const x = rng() * W, y = rng() * H, r = 0.6 + rng() * 1.4;
      g.fillStyle = `rgba(108, 62, 20, ${0.11 + rng() * 0.16})`;
      g.beginPath();
      g.arc(x, y, r, 0, Math.PI * 2);
      g.fill();
    }
    [[14, 108, 1.8], [W - 14, 152, 1.7]].forEach(([wx, wy, wr]) => {
      g.fillStyle = "rgba(86, 50, 16, 0.45)";
      g.beginPath();
      g.ellipse(wx, wy, wr, wr * 1.3, 0.35, 0, Math.PI * 2);
      g.fill();
    });

    return c.toDataURL("image/png");
  }

  // 3. 宋锦织金古绫（经纬丝织肌理 + 龟背缠枝莲暗花 + 岁痕包浆）
  function bakeSongBrocade(palette) {
    const S = 144;
    const [c, g] = makeCanvas(S, S);
    const rng = makeRng(palette === "ochre" ? 7711 : (palette === "indigo" ? 3399 : (palette === "ivory" ? 8822 : 5511)));

    const pal = {
      teal:   ["#25403e", "rgba(218,176,92,0.26)", "rgba(238,202,120,0.14)"],
      ochre:  ["#6d4d22", "rgba(238,198,112,0.28)", "rgba(248,220,144,0.16)"],
      indigo: ["#1d2f37", "rgba(202,168,100,0.20)", "rgba(226,198,136,0.12)"],
      ivory:  ["#cdb689", "rgba(136,96,38,0.22)", "rgba(164,122,54,0.14)"]
    }[palette] || ["#25403e", "rgba(218,176,92,0.26)", "rgba(238,202,120,0.14)"];

    g.fillStyle = pal[0];
    g.fillRect(0, 0, S, S);

    // Fine warp & weft silk threads
    for (let y = 0; y < S; y += 2) {
      g.fillStyle = y % 4 === 0 ? "rgba(0,0,0,0.14)" : "rgba(255,246,220,0.05)";
      g.fillRect(0, y, S, 1);
    }
    for (let x = 0; x < S; x += 3) {
      g.fillStyle = x % 6 === 0 ? "rgba(0,0,0,0.10)" : "rgba(255,246,220,0.04)";
      g.fillRect(x, 0, 1, S);
    }
    // Raw-silk horizontal slubs
    for (let i = 0; i < 64; i++) {
      g.fillStyle = rng() > 0.5 ? "rgba(244,220,162,0.065)" : "rgba(8,12,10,0.11)";
      g.fillRect(rng() * S, rng() * S, 10 + rng() * 28, 1);
    }

    // Song interlocking tortoise-shell & lotus damask
    g.strokeStyle = pal[1];
    g.lineWidth = 1;
    const step = 36;
    for (let y = 0; y <= S; y += step) {
      for (let x = 0; x <= S; x += step) {
        g.beginPath();
        g.moveTo(x, y - 18); g.lineTo(x + 18, y); g.lineTo(x, y + 18); g.lineTo(x - 18, y);
        g.closePath(); g.stroke();
        g.strokeStyle = pal[2];
        g.beginPath(); g.arc(x, y, 6.5, 0, Math.PI * 2); g.stroke();
        g.fillStyle = pal[1];
        g.beginPath(); g.arc(x, y, 1.8, 0, Math.PI * 2); g.fill();
        g.strokeStyle = pal[1];
        g.beginPath();
        g.moveTo(x - 6, y - 12); g.lineTo(x, y - 8); g.lineTo(x + 6, y - 12);
        g.moveTo(x - 6, y + 12); g.lineTo(x, y + 8); g.lineTo(x + 6, y + 12);
        g.stroke();
      }
    }

    for (let i = 0; i < 14; i++) {
      const x = rng() * S, y = rng() * S, r = 14 + rng() * 34;
      const mg = g.createRadialGradient(x, y, 1, x, y, r);
      mg.addColorStop(0, "rgba(18, 14, 8, 0.13)");
      mg.addColorStop(1, "rgba(18, 14, 8, 0)");
      g.fillStyle = mg;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }

    return c.toDataURL("image/png");
  }

  // 4. 受沁古青玉（青白玉底 + 褐黄土沁 + 玉絮 + 细冰裂开片）
  function bakeAntiqueJade() {
    const S = 256;
    const [c, g] = makeCanvas(S, S);
    const rng = makeRng(908172);

    const base = g.createRadialGradient(S * 0.32, S * 0.24, 14, S * 0.5, S * 0.5, S * 0.82);
    base.addColorStop(0, "#689d90");
    base.addColorStop(0.40, "#3b675f");
    base.addColorStop(0.76, "#21423e");
    base.addColorStop(1, "#102625");
    g.fillStyle = base;
    g.fillRect(0, 0, S, S);

    for (let i = 0; i < 32; i++) {
      const x = rng() * S, y = rng() * S, r = 18 + rng() * 62;
      const cg = g.createRadialGradient(x, y, 2, x, y, r);
      cg.addColorStop(0, `rgba(198, 224, 208, ${0.07 + rng() * 0.08})`);
      cg.addColorStop(1, "rgba(198, 224, 208, 0)");
      g.fillStyle = cg;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }

    // Warm russet burial patina (玉沁)
    for (let i = 0; i < 20; i++) {
      const x = rng() * S, y = rng() * S, r = 16 + rng() * 50;
      const rg = g.createRadialGradient(x, y, 2, x, y, r);
      rg.addColorStop(0, `rgba(164, 116, 52, ${0.13 + rng() * 0.15})`);
      rg.addColorStop(0.6, `rgba(134, 90, 38, ${0.05 + rng() * 0.06})`);
      rg.addColorStop(1, "rgba(134, 90, 38, 0)");
      g.fillStyle = rg;
      g.beginPath(); g.arc(x, y, r, 0, Math.PI * 2); g.fill();
    }

    // Fine jade ice-crackle veins (玉纹冰裂)
    for (let i = 0; i < 10; i++) {
      let x = rng() * S, y = rng() * S;
      g.strokeStyle = `rgba(226, 204, 152, ${0.13 + rng() * 0.12})`;
      g.lineWidth = 0.65;
      g.beginPath();
      g.moveTo(x, y);
      for (let k = 0; k < 5; k++) {
        x += (rng() - 0.5) * 44;
        y += (rng() - 0.5) * 44;
        g.lineTo(x, y);
      }
      g.stroke();
    }

    return c.toDataURL("image/png");
  }

  function injectAntiqueTextures() {
    const root = document.documentElement.style;
    root.setProperty("--tex-xuan", `url("${bakeAntiqueXuan()}")`);
    root.setProperty("--tex-book", `url("${bakeAntiqueBookPaper()}")`);
    root.setProperty("--tex-brocade-teal", `url("${bakeSongBrocade("teal")}")`);
    root.setProperty("--tex-brocade-ochre", `url("${bakeSongBrocade("ochre")}")`);
    root.setProperty("--tex-brocade-indigo", `url("${bakeSongBrocade("indigo")}")`);
    root.setProperty("--tex-brocade-ivory", `url("${bakeSongBrocade("ivory")}")`);
    root.setProperty("--tex-jade", `url("${bakeAntiqueJade()}")`);
  }

  // ============================================================================
  // MUSEUM-GRADE SCULPTED ANTIQUE SVG BUILDERS
  // ============================================================================

  // 1. Grand Museum Handscroll Roller & Five-Tier Carved Jade Finial (动态贴合高度，零错位台阶！)
  //    ① 錾金仰莲瓣包箍 → ② 老紫檀束腰双弦纹轴颈 → ③ 错金回纹托座 → ④ 受沁羊脂青白玉圆雕莲蕾/如意顶
  //    Unified top-left lighting on BOTH left & right cylinders + 10px woven Song silk tie strap & jade clasp!
  function carvedHandscrollEndSvg(side, rawH, theme) {
    const h = Math.max(120, Math.round(rawH));
    const uid = "hs_" + side + "_" + h + "_" + Math.floor(Math.random() * 99999);
    const isLarge = h >= 340;
    const cylW = isLarge ? 42 : 34;          // Proportional cylinder diameter!
    const svgW = isLarge ? 66 : 56;
    const pad = isLarge ? 56 : 44;           // Sculpted finial protrusion beyond scroll edge
    const fullH = h + pad * 2;
    const isLeft = side === "left";
    // Align rolled cylinder flush against the scroll edge (right edge for left-slot, left edge for right-slot)
    const rollX = isLeft ? (svgW - cylW) : 0;
    const cx = rollX + cylW / 2;
    const rx = cylW / 2;

    const brocadeMain = theme === "ochre" ? "#60411a" : "#213a38";
    const brocadeHi   = theme === "ochre" ? "#94682d" : "#3a605d";
    const brocadeDeep = theme === "ochre" ? "#2e1c08" : "#0e1d1d";

    // Build 5-tier sculpted finial at top or bottom (dir = -1 top, +1 bottom)
    function buildFinial(baseY, dir) {
      const y = (d) => baseY + dir * d;
      const bw = isLarge ? 16 : 13;   // bronze lotus collar half-width
      const nw = isLarge ? 11 : 9;    // waisted rosewood neck half-width
      const jw = isLarge ? 15 : 12.5; // sculpted jade knob half-width
      const tipH = isLarge ? 52 : 41; // total finial length
      // Lotus-petal collar scallops facing cylinder
      const lotusPath = `M${cx - bw},${y(0)} L${cx + bw},${y(0)} L${cx + bw - 1},${y(11)}
        Q${cx + bw * 0.5},${y(14)} ${cx},${y(11)} Q${cx - bw * 0.5},${y(14)} ${cx - bw + 1},${y(11)} Z`;
      // Waisted turned rosewood neck (束腰紫檀轴颈)
      const neckPath = `M${cx - nw - 1.5},${y(11)} Q${cx - nw + 2.5},${y(17)} ${cx - nw - 1},${y(23)}
        L${cx + nw + 1},${y(23)} Q${cx + nw - 2.5},${y(17)} ${cx + nw + 1.5},${y(11)} Z`;
      // Sculpted celadon-jade lotus-bud / ruyi finial (圆雕莲蕾青白玉轴头)
      const jadePath = `M${cx - jw},${y(27)} C${cx - jw - 1},${y(36)} ${cx - jw * 0.62},${y(tipH - 5)} ${cx},${y(tipH)}
        C${cx + jw * 0.62},${y(tipH - 5)} ${cx + jw + 1},${y(36)} ${cx + jw},${y(27)} Z`;

      return `<g>
        <!-- Tier 1: Chased Gilt-Bronze Lotus-Petal Collar (錾金仰莲包箍) -->
        <path d="${lotusPath}" fill="url(#${uid}_bronze)" stroke="#3b2307" stroke-width="0.9"/>
        <line x1="${cx - bw + 3}" y1="${y(5.5)}" x2="${cx + bw - 3}" y2="${y(5.5)}" stroke="rgba(64,34,6,0.58)" stroke-width="1"/>
        <!-- Tier 2: Turned Waisted Rosewood Neck + Twin Bead Rings (老紫檀束腰双弦纹) -->
        <path d="${neckPath}" fill="url(#${uid}_wood)" stroke="#1b0c04" stroke-width="0.8"/>
        <line x1="${cx - nw}" y1="${y(15)}" x2="${cx + nw}" y2="${y(15)}" stroke="rgba(226,184,104,0.45)" stroke-width="0.9"/>
        <line x1="${cx - nw}" y1="${y(19)}" x2="${cx + nw}" y2="${y(19)}" stroke="rgba(226,184,104,0.35)" stroke-width="0.9"/>
        <!-- Tier 3: Chased Key-Fret Bronze Seat (错金托座) -->
        <rect x="${cx - jw - 1.5}" y="${Math.min(y(23), y(27.5))}" width="${(jw + 1.5) * 2}" height="4.5" rx="1.6" fill="url(#${uid}_bronze)" stroke="#3d2408" stroke-width="0.8"/>
        <!-- Tier 4: Carved Mutton-Fat Celadon Jade Lotus-Bud Finial (受沁青白玉莲蕾顶) -->
        <path d="${jadePath}" fill="url(#${uid}_jade)" stroke="#3d3520" stroke-width="0.95"/>
        <!-- Carved vertical lotus-petal flutes + top-left specular arc + russet patina -->
        <path d="M${cx},${y(tipH - 2)} Q${cx - jw * 0.48},${y(38)} ${cx - jw * 0.56},${y(28)}
                 M${cx},${y(tipH - 2)} Q${cx + jw * 0.48},${y(38)} ${cx + jw * 0.56},${y(28)}"
              fill="none" stroke="rgba(54,48,28,0.34)" stroke-width="0.9"/>
        <ellipse cx="${cx - jw * 0.34}" cy="${y(36)}" rx="2.4" ry="5.5" fill="rgba(255,254,242,0.38)"/>
        <ellipse cx="${cx + jw * 0.32}" cy="${y(34)}" rx="3.2" ry="4.4" fill="rgba(154,102,42,0.28)"/>
      </g>`;
    }

    // 10px wide woven Song brocade tie-strap + carved bamboo-joint jade toggle clasp (宋锦缚带 + 羊脂玉别子)
    const tieY = Math.round(fullH * 0.41);
    const tieRibbon = isLeft ? `
      <g filter="drop-shadow(0 5px 6px rgba(0,0,0,0.52))">
        <!-- Wide 11px Song crimson-gold brocade wrap band around cylinder -->
        <path d="M${rollX + 1},${tieY} Q${cx},${tieY + 3} ${rollX + cylW - 1},${tieY}
                 L${rollX + cylW - 1},${tieY + 12} Q${cx},${tieY + 15} ${rollX + 1},${tieY + 12} Z"
              fill="url(#${uid}_band)" stroke="#d8b060" stroke-width="0.9"/>
        <line x1="${rollX + 2}" y1="${tieY + 3.5}" x2="${rollX + cylW - 2}" y2="${tieY + 3.5}" stroke="rgba(244,212,130,0.52)" stroke-width="0.8"/>
        <line x1="${rollX + 2}" y1="${tieY + 9.5}" x2="${rollX + cylW - 2}" y2="${tieY + 9.5}" stroke="rgba(244,212,130,0.52)" stroke-width="0.8"/>
        <!-- Flowing folded silk tie ribbon emerging left of roll -->
        <path d="M${rollX + 4},${tieY + 10} C${rollX - 8},${tieY + 28} ${rollX - 16},${tieY + 58} ${rollX - 6},${tieY + 86}
                 L${rollX + 2},${tieY + 84} C${rollX - 7},${tieY + 58} ${rollX - 1},${tieY + 30} ${rollX + 10},${tieY + 11} Z"
              fill="#86231a" stroke="#cfa452" stroke-width="0.75"/>
        <!-- Carved bamboo-joint mutton-fat jade toggle pin (竹节羊脂玉别子) -->
        <path d="M${rollX - 10},${tieY + 80} L${rollX + 3},${tieY + 80} L${rollX + 2},${tieY + 116} Q${rollX - 3.5},${tieY + 124} ${rollX - 9},${tieY + 116} Z"
              fill="url(#${uid}_jade)" stroke="#4c3e20" stroke-width="0.9"/>
        <line x1="${rollX - 9.5}" y1="${tieY + 94}" x2="${rollX + 2.5}" y2="${tieY + 94}" stroke="rgba(96,74,36,0.45)" stroke-width="1"/>
        <line x1="${rollX - 9}" y1="${tieY + 106}" x2="${rollX + 2}" y2="${tieY + 106}" stroke="rgba(96,74,36,0.45)" stroke-width="1"/>
        <!-- Tiny red tie knot & silk tail -->
        <circle cx="${rollX - 3.5}" cy="${tieY + 85}" r="2.2" fill="#8e261d" stroke="#e4c176" stroke-width="0.7"/>
        <path d="M${rollX - 3.5},${tieY + 123} L${rollX - 6},${tieY + 138} M${rollX - 3.5},${tieY + 123} L${rollX - 1},${tieY + 138}" stroke="#9a2b22" stroke-width="1.4" stroke-linecap="round"/>
      </g>` : "";

    return `<svg width="${svgW}" height="${fullH}" viewBox="0 0 ${svgW} ${fullH}" style="margin:-${pad}px 0;overflow:visible;display:block;">
      <defs>
        <!-- Unified top-left lighting on ALL rollers -->
        <linearGradient id="${uid}_wood" x1="0" x2="1">
          <stop offset="0%" stop-color="#361a0a"/><stop offset="28%" stop-color="#8b572c"/>
          <stop offset="56%" stop-color="#4e2912"/><stop offset="86%" stop-color="#1c0c04"/><stop offset="100%" stop-color="#3a1d0c"/>
        </linearGradient>
        <linearGradient id="${uid}_jade" x1="0" x2="1">
          <stop offset="0%" stop-color="#587e74"/><stop offset="28%" stop-color="#eef0df"/>
          <stop offset="58%" stop-color="#9bb9a9"/><stop offset="86%" stop-color="#57776c"/><stop offset="100%" stop-color="#2e4942"/>
        </linearGradient>
        <linearGradient id="${uid}_bronze" x1="0" x2="1">
          <stop offset="0%" stop-color="#603d10"/><stop offset="28%" stop-color="#f5d890"/>
          <stop offset="56%" stop-color="#b88734"/><stop offset="86%" stop-color="#4f310b"/><stop offset="100%" stop-color="#8f6622"/>
        </linearGradient>
        <linearGradient id="${uid}_roll" x1="0" x2="1">
          <stop offset="0%" stop-color="${brocadeDeep}"/><stop offset="26%" stop-color="${brocadeHi}"/>
          <stop offset="52%" stop-color="${brocadeMain}"/><stop offset="84%" stop-color="${brocadeDeep}"/><stop offset="100%" stop-color="#0b1414"/>
        </linearGradient>
        <linearGradient id="${uid}_band" x1="0" x2="1">
          <stop offset="0%" stop-color="#58140e"/><stop offset="30%" stop-color="#a63226"/><stop offset="72%" stop-color="#751c14"/><stop offset="100%" stop-color="#440e09"/>
        </linearGradient>
        <linearGradient id="${uid}_paperEdge" x1="0" x2="1">
          <stop offset="0%" stop-color="#a88348"/><stop offset="32%" stop-color="#efe0bc"/>
          <stop offset="68%" stop-color="#d2b176"/><stop offset="100%" stop-color="#866230"/>
        </linearGradient>
      </defs>

      <!-- Top & Bottom 5-Tier Sculpted Finials -->
      ${buildFinial(pad + 1, -1)}
      ${buildFinial(pad + h - 1, 1)}

      <!-- Multi-layer Spiral Rolled-Paper Cross-Sections flush at y=pad and y=pad+h -->
      <ellipse cx="${cx}" cy="${pad + 3}" rx="${rx}" ry="6.5" fill="url(#${uid}_paperEdge)" stroke="#624218" stroke-width="0.9"/>
      <ellipse cx="${cx}" cy="${pad + 3}" rx="${rx * 0.78}" ry="4.7" fill="none" stroke="rgba(104,68,24,0.60)" stroke-width="0.85"/>
      <ellipse cx="${cx}" cy="${pad + 3}" rx="${rx * 0.56}" ry="3.2" fill="none" stroke="rgba(104,68,24,0.52)" stroke-width="0.8"/>
      <ellipse cx="${cx}" cy="${pad + 3}" rx="${rx * 0.34}" ry="1.9" fill="url(#${uid}_wood)"/>

      <ellipse cx="${cx}" cy="${pad + h - 3}" rx="${rx}" ry="6.5" fill="url(#${uid}_paperEdge)" stroke="#624218" stroke-width="0.9"/>
      <ellipse cx="${cx}" cy="${pad + h - 3}" rx="${rx * 0.78}" ry="4.7" fill="none" stroke="rgba(104,68,24,0.60)" stroke-width="0.85"/>
      <ellipse cx="${cx}" cy="${pad + h - 3}" rx="${rx * 0.56}" ry="3.2" fill="none" stroke="rgba(104,68,24,0.52)" stroke-width="0.8"/>

      <!-- Main Rolled Brocade Cylinder (exact height h matching scroll-silk-frame!) -->
      <rect x="${rollX}" y="${pad + 3}" width="${cylW}" height="${h - 6}" rx="2" fill="url(#${uid}_roll)"/>
      <!-- Gold silk edge trim at top & bottom of rolled cylinder -->
      <rect x="${rollX}" y="${pad + 6}" width="${cylW}" height="3" fill="url(#${uid}_bronze)" opacity="0.82"/>
      <rect x="${rollX}" y="${pad + h - 9}" width="${cylW}" height="3" fill="url(#${uid}_bronze)" opacity="0.82"/>
      <!-- Cylindrical specular ridge (top-left light) & deep tangent roll crease -->
      <line x1="${rollX + cylW * 0.28}" y1="${pad + 9}" x2="${rollX + cylW * 0.28}" y2="${pad + h - 9}" stroke="rgba(248,224,166,0.22)" stroke-width="3"/>
      <line x1="${rollX + cylW * 0.80}" y1="${pad + 9}" x2="${rollX + cylW * 0.80}" y2="${pad + h - 9}" stroke="rgba(0,0,0,0.44)" stroke-width="2.2"/>
      <!-- Subtle diamond damask weave motif down the cylinder -->
      <path d="M${cx - 6},${pad + 26} l6,-8 l6,8 l-6,8 z M${cx - 6},${pad + h - 26} l6,-8 l6,8 l-6,8 z"
            fill="none" stroke="rgba(228,192,110,0.34)" stroke-width="0.9"/>

      ${tieRibbon}
    </svg>`;
  }

  // 2. Museum Hanging Scroll Weighted Bottom Roller (立轴老紫檀地杆 + 雕花莲蕾玉轴头 + 包金莲瓣箍)
  function carvedHangingRollerSvg(w) {
    const uid = "hgr_" + Math.floor(Math.random() * 99999);
    const ext = 42;
    const fullW = w + ext * 2;
    return `<svg width="${fullW}" height="36" viewBox="0 0 ${fullW} 36" style="margin:-3px -${ext}px 0;overflow:visible;position:relative;z-index:5;display:block;filter:drop-shadow(0 9px 14px rgba(0,0,0,0.58));">
      <defs>
        <linearGradient id="${uid}_w" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#8e5b2f"/><stop offset="32%" stop-color="#552e15"/>
          <stop offset="74%" stop-color="#241106"/><stop offset="100%" stop-color="#42220e"/>
        </linearGradient>
        <linearGradient id="${uid}_j" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#eff2e0"/><stop offset="42%" stop-color="#96b7a7"/>
          <stop offset="82%" stop-color="#486b61"/><stop offset="100%" stop-color="#2c453e"/>
        </linearGradient>
        <linearGradient id="${uid}_g" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f6d992"/><stop offset="48%" stop-color="#b88734"/><stop offset="100%" stop-color="#4d300b"/>
        </linearGradient>
      </defs>
      <!-- Left 5-Tier Sculpted Jade Finial -->
      <path d="M2,18 C7,9 15,6 26,5.5 L26,30.5 C15,30 7,27 2,18 Z" fill="url(#${uid}_j)" stroke="#3e3620" stroke-width="0.95"/>
      <path d="M5,18 Q15,12 25,11 M5,18 Q15,24 25,25" fill="none" stroke="rgba(62,54,32,0.32)" stroke-width="0.9"/>
      <ellipse cx="14" cy="12" rx="4.5" ry="1.8" fill="rgba(255,254,242,0.4)"/>
      <rect x="25.5" y="4.5" width="4.5" height="27" rx="1.2" fill="url(#${uid}_g)" stroke="#3e2508" stroke-width="0.7"/>
      <path d="M30,6.5 Q33.5,8.5 37,6.5 L37,29.5 Q33.5,27.5 30,29.5 Z" fill="url(#${uid}_w)"/>
      <rect x="37" y="3.5" width="11" height="29" rx="1.5" fill="url(#${uid}_g)" stroke="#3e2508" stroke-width="0.8"/>
      <line x1="42.5" y1="6" x2="42.5" y2="30" stroke="rgba(66,36,6,0.55)" stroke-width="1.2"/>

      <!-- Main Turned Weighted Rosewood Roller Cylinder -->
      <rect x="48" y="7.5" width="${fullW - 96}" height="21" fill="url(#${uid}_w)"/>
      <line x1="50" y1="12" x2="${fullW - 50}" y2="12" stroke="rgba(248,220,164,0.22)" stroke-width="2.2"/>
      <line x1="50" y1="24.5" x2="${fullW - 50}" y2="24.5" stroke="rgba(0,0,0,0.46)" stroke-width="1.6"/>

      <!-- Right 5-Tier Sculpted Jade Finial -->
      <rect x="${fullW - 48}" y="3.5" width="11" height="29" rx="1.5" fill="url(#${uid}_g)" stroke="#3e2508" stroke-width="0.8"/>
      <line x1="${fullW - 42.5}" y1="6" x2="${fullW - 42.5}" y2="30" stroke="rgba(66,36,6,0.55)" stroke-width="1.2"/>
      <path d="M${fullW - 37},6.5 Q${fullW - 33.5},8.5 ${fullW - 30},6.5 L${fullW - 30},29.5 Q${fullW - 33.5},27.5 ${fullW - 37},29.5 Z" fill="url(#${uid}_w)"/>
      <rect x="${fullW - 30}" y="4.5" width="4.5" height="27" rx="1.2" fill="url(#${uid}_g)" stroke="#3e2508" stroke-width="0.7"/>
      <path d="M${fullW - 2},18 C${fullW - 7},9 ${fullW - 15},6 ${fullW - 26},5.5 L${fullW - 26},30.5 C${fullW - 15},30 ${fullW - 7},27 ${fullW - 2},18 Z" fill="url(#${uid}_j)" stroke="#3e3620" stroke-width="0.95"/>
      <path d="M${fullW - 5},18 Q${fullW - 15},12 ${fullW - 25},11 M${fullW - 5},18 Q${fullW - 15},24 ${fullW - 25},25" fill="none" stroke="rgba(62,54,32,0.32)" stroke-width="0.9"/>
      <ellipse cx="${fullW - 14}" cy="12" rx="4.5" ry="1.8" fill="rgba(255,254,242,0.4)"/>
    </svg>`;
  }

  // 3. Slender Antique Top Hanging Rod with EXACT twin ring positions (aligned to hanging cord!)
  function carvedTopRodSvg(w) {
    const fullW = w + 16;
    const rx1 = Math.round(fullW * 0.25);
    const rx2 = fullW - rx1;
    return `<svg width="${fullW}" height="15" viewBox="0 0 ${fullW} 15" style="position:relative;z-index:4;display:block;">
      <defs>
        <linearGradient id="trw_${w}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#845228"/><stop offset="52%" stop-color="#42220f"/><stop offset="100%" stop-color="#1d0d05"/></linearGradient>
      </defs>
      <!-- Twin antique bronze suspension rings (月牙铜环) -->
      <circle cx="${rx1}" cy="4.2" r="3.4" fill="none" stroke="#dfb968" stroke-width="1.5"/>
      <circle cx="${rx2}" cy="4.2" r="3.4" fill="none" stroke="#dfb968" stroke-width="1.5"/>
      <rect x="6" y="4.5" width="${fullW - 12}" height="9" rx="3" fill="url(#trw_${w})" stroke="#1d0d05" stroke-width="0.8"/>
      <rect x="0" y="4" width="9.5" height="10" rx="2" fill="#cfa452" stroke="#472a08" stroke-width="0.8"/>
      <rect x="${fullW - 9.5}" y="4" width="9.5" height="10" rx="2" fill="#cfa452" stroke="#472a08" stroke-width="0.8"/>
    </svg>`;
  }

  // 3b. Hanging Cord EXACTLY matching carvedTopRodSvg's twin rings!
  function hangingCordSvg(w) {
    const fullW = w + 16;
    const rx1 = Math.round(fullW * 0.25);
    const rx2 = fullW - rx1;
    const mid = fullW / 2;
    return `<svg width="${fullW}" height="28" viewBox="0 0 ${fullW} 28" style="margin-bottom:-6px;position:relative;z-index:3;display:block;">
      <path d="M${rx1},26 L${mid},5.5 L${rx2},26" fill="none" stroke="#8e261d" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M${rx1},26 L${mid},5.5 L${rx2},26" fill="none" stroke="rgba(232,196,112,0.45)" stroke-width="0.8" stroke-linejoin="round"/>
      <!-- Tiny silk knot bows at both rings -->
      <circle cx="${rx1}" cy="24.5" r="2.2" fill="#8e261d" stroke="#e2be74" stroke-width="0.7"/>
      <circle cx="${rx2}" cy="24.5" r="2.2" fill="#8e261d" stroke="#e2be74" stroke-width="0.7"/>
      <!-- Top antique bronze wall nail & jade bead -->
      <circle cx="${mid}" cy="5.5" r="4.2" fill="#d8b262" stroke="#4a2c08" stroke-width="1"/>
      <circle cx="${mid}" cy="5.5" r="1.8" fill="#6b4410"/>
    </svg>`;
  }

  // 4. Layered Antique Silk Tassel with Carved Celadon Jade Bead & Gilt Cap
  function tasselSvg(big) {
    const h = big ? 84 : 56, w = big ? 34 : 24;
    return `<svg width="${w}" height="${h}" viewBox="0 0 34 84">
      <defs>
        <linearGradient id="tsj" x1="0" x2="1"><stop offset="0%" stop-color="#4b7067"/><stop offset="45%" stop-color="#e5ecd6"/><stop offset="100%" stop-color="#35524b"/></linearGradient>
        <linearGradient id="tsg" x1="0" x2="1"><stop offset="0%" stop-color="#7c5218"/><stop offset="45%" stop-color="#f2d386"/><stop offset="100%" stop-color="#5c3a0d"/></linearGradient>
      </defs>
      <line x1="17" y1="0" x2="17" y2="13" stroke="#8e261d" stroke-width="2.4"/>
      <circle cx="17" cy="14" r="4.5" fill="url(#tsj)" stroke="#4c3e20" stroke-width="0.8"/>
      <path d="M10,23 Q17,17 24,23 Q17,29 10,23 Z" fill="#8e261d" stroke="#dfb968" stroke-width="1"/>
      <path d="M12,28 L22,28 L24,35 L10,35 Z" fill="url(#tsg)" stroke="#4a2e0a" stroke-width="0.8"/>
      <g stroke-linecap="round">
        <path d="M11,35 L5,78 M12.5,35 L8.5,81 M14,35 L12,82 M15.5,35 L15,83 M17,35 L17.5,83 M18.5,35 L20,82 M20,35 L23,81 M22.5,35 L28,78" stroke="#882219" stroke-width="1.6"/>
        <path d="M13,35 L10.5,79 M16,35 L16,81 M19,35 L21.5,79" stroke="#ba3c30" stroke-width="1.0" opacity="0.72"/>
      </g>
    </svg>`;
  }

  // 5. Tang/Song 8-Lobed Bronze Lotus Mirror Niche (唐宋菱花铜镜 — ZERO stroke-dasharray machine dots!)
  function lotusMirrorNicheSvg(hasSyn) {
    const uid = "mn_" + Math.floor(Math.random() * 99999);
    const outer = hasSyn ? "#389985" : "#a87a30";
    const hi = hasSyn ? "#8ae2ce" : "#ebd086";
    const glow = hasSyn ? `filter="drop-shadow(0 0 12px rgba(72,198,176,0.54))"` : `filter="drop-shadow(0 8px 16px rgba(42,24,8,0.30))"`;
    return `<svg viewBox="0 0 126 126" ${glow}>
      <defs>
        <radialGradient id="${uid}_bg" cx="40%" cy="32%" r="70%">
          <stop offset="0%" stop-color="#29514d"/><stop offset="62%" stop-color="#162e2c"/><stop offset="100%" stop-color="#0c1919"/>
        </radialGradient>
        <linearGradient id="${uid}_rim" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${hi}"/><stop offset="50%" stop-color="${outer}"/><stop offset="100%" stop-color="#5a3c12"/>
        </linearGradient>
      </defs>
      <!-- Outer 8-petal scalloped lotus bronze mirror body -->
      <path d="M63,4 C73,4 80,10 88,12 C96,14 106,18 110,26 C114,34 114,44 118,52 C122,60 122,66 118,74 C114,82 114,92 110,100 C106,108 96,112 88,114 C80,116 73,122 63,122 C53,122 46,116 38,114 C30,112 20,108 16,100 C12,92 12,82 8,74 C4,66 4,60 8,52 C12,44 12,34 16,26 C20,18 30,14 38,12 C46,10 53,4 63,4 Z"
            fill="rgba(54,36,14,0.16)" stroke="url(#${uid}_rim)" stroke-width="2.5"/>
      <!-- Inner carved solid double rim (no machine dashes!) -->
      <circle cx="63" cy="63" r="47" fill="url(#${uid}_bg)" stroke="url(#${uid}_rim)" stroke-width="2.2"/>
      <circle cx="63" cy="63" r="41" fill="none" stroke="rgba(235,212,164,0.34)" stroke-width="0.95"/>
      <!-- 8 carved lotus-petal bosses around mirror flange -->
      <circle cx="63" cy="11" r="2.1" fill="${hi}"/><circle cx="63" cy="115" r="2.1" fill="${hi}"/>
      <circle cx="11" cy="63" r="2.1" fill="${hi}"/><circle cx="115" cy="63" r="2.1" fill="${hi}"/>
      <circle cx="26" cy="26" r="1.7" fill="${outer}"/><circle cx="100" cy="26" r="1.7" fill="${outer}"/>
      <circle cx="26" cy="100" r="1.7" fill="${outer}"/><circle cx="100" cy="100" r="1.7" fill="${outer}"/>
    </svg>`;
  }

  // 6. Carved Antique Celadon Jade Begonia Pendant
  function begoniaJadeSvg(tier) {
    const pal = {
      Common:    ["#b3afa0", "#686458"],
      Rare:      ["#72b5d2", "#265c78"],
      Epic:      ["#ba8ad8", "#5d3578"],
      Legendary: ["#f0d58a", "#9c6c18"],
      Evolved:   ["#7cdac2", "#ca9a3c"],
      Empty:     ["rgba(196,154,82,0.34)", "rgba(196,154,82,0.15)"]
    };
    const [c1, c2] = pal[tier] || pal.Common;
    const isEmpty = tier === "Empty";
    const id = "bg_" + tier + "_" + Math.floor(Math.random() * 99999);
    return `<svg class="bg-shape" viewBox="0 0 64 64">
      <defs>
        <linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient>
        <radialGradient id="${id}_f" cx="38%" cy="30%" r="70%"><stop offset="0%" stop-color="#2e5852"/><stop offset="65%" stop-color="#162e2c"/><stop offset="100%" stop-color="#0b1717"/></radialGradient>
      </defs>
      <circle cx="32" cy="3.5" r="2.3" fill="none" stroke="${c1}" stroke-width="1.3" opacity="${isEmpty ? 0.35 : 0.9}"/>
      <path d="M18,6 Q32,12 46,6 Q58,6 58,18 Q52,32 58,46 Q58,58 46,58 Q32,52 18,58 Q6,58 6,46 Q12,32 6,18 Q6,6 18,6 Z"
            fill="${isEmpty ? "rgba(14,24,22,0.42)" : `url(#${id}_f)`}"
            stroke="url(#${id})" stroke-width="${isEmpty ? 1.4 : 2.3}"/>
      ${isEmpty ? "" : `<path d="M21,11 Q32,16 43,11 Q53,11 53,21 Q48,32 53,43 Q53,53 43,53 Q32,48 21,53 Q11,53 11,43 Q16,32 11,21 Q11,11 21,11 Z" fill="none" stroke="rgba(235,212,164,0.26)" stroke-width="0.9"/>`}
    </svg>`;
  }

  // 7. Authentic Song Woodblock Page Frame (宋刻双边乌丝栏，开放内侧接入中缝版心，无乱穿竖红线！)
  function woodblockPageFrameSvg(side) {
    // Open inner edge connects seamlessly into the centerfold Banxin!
    const outerPath = side === "left"
      ? "M496,6 L8,6 L8,610 L496,610"
      : "M0,6 L488,6 L488,610 L0,610";
    const innerPath = side === "left"
      ? "M496,13 L15,13 L15,603 L496,603"
      : "M0,13 L481,13 L481,603 L0,603";
    return `<svg class="woodblock-svg" viewBox="0 0 496 616" preserveAspectRatio="none">
      <path d="${outerPath}" fill="none" stroke="rgba(38,26,14,0.82)" stroke-width="2.5" filter="url(#inkRough)"/>
      <path d="${innerPath}" fill="none" stroke="rgba(46,32,18,0.48)" stroke-width="1" filter="url(#inkRough)"/>
      <!-- Hand-carved corner ink pooling -->
      ${side === "left"
        ? `<circle cx="8" cy="6" r="1.9" fill="rgba(38,26,14,0.72)"/><circle cx="8" cy="610" r="1.9" fill="rgba(38,26,14,0.72)"/>`
        : `<circle cx="488" cy="6" r="1.9" fill="rgba(38,26,14,0.72)"/><circle cx="488" cy="610" r="1.9" fill="rgba(38,26,14,0.72)"/>`}
    </svg>`;
  }

  // 8. Organic Multi-Layered Deckled Paper-Block Edge SVG (替代死板 6 条直线 box-shadow!)
  function deckledBookEdgeSvg(side) {
    const isL = side === "left";
    const rng = makeRng(isL ? 4401 : 4402);
    let paths = "";
    const layers = 8;
    const tones = ["#dec592", "#cbb07b", "#d6bc88", "#b99962", "#c8ab74", "#a98750", "#b5945c", "#8e6c3a"];
    for (let i = 0; i < layers; i++) {
      const x = isL ? (16 - i * 2) : (i * 2);
      let d = `M${x},0`;
      for (let y = 32; y <= 660; y += 36) {
        const wob = (rng() - 0.5) * 1.4;
        d += ` L${(x + wob).toFixed(1)},${y}`;
      }
      paths += `<path d="${d}" fill="none" stroke="${tones[i]}" stroke-width="1.8" opacity="0.92"/>`;
      paths += `<path d="${d}" fill="none" stroke="rgba(58,34,10,0.22)" stroke-width="0.6"/>`;
    }
    return `<svg class="deckled-edge ${side}" viewBox="0 0 18 660" preserveAspectRatio="none">${paths}</svg>`;
  }

  // 9. Curved Bézier Cone Page-Curl SVG (真·弧形卷角掀页，取代死板 45° 等腰直角三角形!)
  function curvedPageCurlSvg(side) {
    const isR = side === "right";
    const uid = "pc_" + side;
    if (isR) {
      return `<svg viewBox="0 0 90 90" style="width:100%;height:100%;overflow:visible;display:block;">
        <defs>
          <linearGradient id="${uid}_back" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#f2e4c2"/><stop offset="44%" stop-color="#d8be8a"/><stop offset="86%" stop-color="#a57e44"/><stop offset="100%" stop-color="#7c5928"/>
          </linearGradient>
          <linearGradient id="${uid}_under" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#a88148"/><stop offset="55%" stop-color="#dcc392"/><stop offset="100%" stop-color="#e8d6ae"/>
          </linearGradient>
        </defs>
        <!-- Exposed corner of NEXT antique page underneath (with peeking woodblock ink corner!) -->
        <path d="M90,10 Q66,58 10,90 L90,90 Z" fill="url(#${uid}_under)"/>
        <path d="M80,26 L80,80 L26,80" fill="none" stroke="rgba(42,30,16,0.52)" stroke-width="1.8"/>
        <path d="M74,36 L74,74 L36,74" fill="none" stroke="rgba(42,30,16,0.34)" stroke-width="0.8"/>
        <!-- Soft curved shadow cast onto underlying page -->
        <path d="M90,10 C60,26 26,60 10,90 C44,82 78,48 90,10 Z" fill="rgba(44,24,6,0.28)"/>
        <!-- Curled conical paper flap (弧形卷起纸背) -->
        <path d="M90,10 C56,22 24,54 10,90 C28,58 40,42 46,36 C56,26 70,18 90,10 Z" fill="url(#${uid}_back)" stroke="rgba(104,68,24,0.45)" stroke-width="0.8"/>
        <!-- Curled paper ridge highlight -->
        <path d="M84,15 C58,28 32,54 16,84" fill="none" stroke="rgba(255,248,228,0.65)" stroke-width="2" stroke-linecap="round"/>
      </svg>`;
    }
    return `<svg viewBox="0 0 90 90" style="width:100%;height:100%;overflow:visible;display:block;">
      <defs>
        <linearGradient id="${uid}_back" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#f2e4c2"/><stop offset="44%" stop-color="#d8be8a"/><stop offset="86%" stop-color="#a57e44"/><stop offset="100%" stop-color="#7c5928"/>
        </linearGradient>
        <linearGradient id="${uid}_under" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="#a88148"/><stop offset="55%" stop-color="#dcc392"/><stop offset="100%" stop-color="#e8d6ae"/>
        </linearGradient>
      </defs>
      <path d="M0,10 Q24,58 80,90 L0,90 Z" fill="url(#${uid}_under)"/>
      <path d="M10,26 L10,80 L64,80" fill="none" stroke="rgba(42,30,16,0.52)" stroke-width="1.8"/>
      <path d="M0,10 C30,26 64,60 80,90 C46,82 12,48 0,10 Z" fill="rgba(44,24,6,0.28)"/>
      <path d="M0,10 C34,22 66,54 80,90 C62,58 50,42 44,36 C34,26 20,18 0,10 Z" fill="url(#${uid}_back)" stroke="rgba(104,68,24,0.45)" stroke-width="0.8"/>
      <path d="M6,15 C32,28 58,54 74,84" fill="none" stroke="rgba(255,248,228,0.65)" stroke-width="2" stroke-linecap="round"/>
    </svg>`;
  }

  // 10. Synthesized Crisp Antique Paper-Turn Rustle (Web Audio API)
  let audioCtx = null;
  function playPaperRustle(volPercent) {
    if (!volPercent || volPercent <= 0) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();
      const dur = 0.28;
      const bufSize = Math.floor(audioCtx.sampleRate * dur);
      const buf = audioCtx.createBuffer(1, bufSize, audioCtx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        const env = Math.sin((i / bufSize) * Math.PI);
        data[i] = (Math.random() * 2 - 1) * env * 0.4;
      }
      const src = audioCtx.createBufferSource();
      src.buffer = buf;
      const filter = audioCtx.createBiquadFilter();
      filter.type = "bandpass";
      filter.frequency.setValueAtTime(1400, audioCtx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(620, audioCtx.currentTime + dur);
      filter.Q.value = 1.4;
      const gain = audioCtx.createGain();
      gain.gain.value = (volPercent / 100) * 0.22;
      src.connect(filter); filter.connect(gain); gain.connect(audioCtx.destination);
      src.start();
    } catch (_) {}
  }

  window.ANTIQUE = {
    injectAntiqueTextures,
    carvedHandscrollEndSvg,
    carvedHangingRollerSvg,
    carvedTopRodSvg,
    hangingCordSvg,
    tasselSvg,
    lotusMirrorNicheSvg,
    begoniaJadeSvg,
    woodblockPageFrameSvg,
    deckledBookEdgeSvg,
    curvedPageCurlSvg,
    playPaperRustle
  };
})();
