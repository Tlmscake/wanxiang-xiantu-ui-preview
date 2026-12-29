// ============================================================================
// 《万象仙图》V6 · 交互原型主控逻辑（动态手卷卷筒贴合 + 宋刻 3D 真翻书 + 全 24 器）
// ============================================================================
(function () {
  "use strict";

  const GEAR_DB = {
    W01:{ id:"W01", tile:0,  cat:"Weapon",   name:"太虚飞剑", evo:"万剑归宗",   desc:"飞出折返穿群，横移引剑", count:[1,1,1,1,2], evoCount:4, partners:["W02","W11","A01"] },
    W02:{ id:"W02", tile:1,  cat:"Weapon",   name:"流风刀",   evo:"飓风破云刀", desc:"扇形横劈并轻度击退",     count:[1,1,2,2,2], evoCount:2, partners:["W01","W09","A07"] },
    W03:{ id:"W03", tile:2,  cat:"Weapon",   name:"穿云枪",   evo:"破阵龙胆枪", desc:"超长直线穿透枪芒",       count:[1,1,1,1,2], evoCount:3, partners:["W06","W12","A03"] },
    W04:{ id:"W04", tile:3,  cat:"Weapon",   name:"紫霄雷鞭", evo:"九霄狂雷索", desc:"怪群间弹射紫电弧",       count:[3,3,5,5,5], evoCount:8, partners:["W10","A05"] },
    W05:{ id:"W05", tile:4,  cat:"Weapon",   name:"离火双环", evo:"焚天日轮",   desc:"交叉回旋护身双火环",     count:[2,2,2,2,2], evoCount:2, partners:["W08","W09","A09"] },
    W06:{ id:"W06", tile:5,  cat:"Weapon",   name:"落日神弓", evo:"后羿射日弓", desc:"狙杀精英高暴穿箭",       count:[1,1,1,1,1], evoCount:3, partners:["W03","W11","A02"] },
    W07:{ id:"W07", tile:6,  cat:"Weapon",   name:"青鸾羽扇", evo:"凤鸣九天扇", desc:"追踪灵羽压制四周",       count:[3,3,5,5,5], evoCount:6, partners:["W08","A06"] },
    W08:{ id:"W08", tile:7,  cat:"Weapon",   name:"玄冰剑轮", evo:"太阴霜华阵", desc:"环身冰轮减速切割",       count:[2,2,3,3,4], evoCount:6, partners:["W05","W07","A08"] },
    W09:{ id:"W09", tile:8,  cat:"Weapon",   name:"赤炎长戟", evo:"炎帝焚岳戟", desc:"180° 重挥高额灼伤",      count:[1,1,1,1,1], evoCount:3, partners:["W02","W05","A12"] },
    W10:{ id:"W10", tile:9,  cat:"Weapon",   name:"星辰尺",   evo:"周天星河尺", desc:"随机方位星光直斩",       count:[1,1,2,2,2], evoCount:4, partners:["W04","A10"] },
    W11:{ id:"W11", tile:10, cat:"Weapon",   name:"千机飞针", evo:"暴雨梨花针", desc:"高频连针叠加易伤",       count:[3,3,5,5,5], evoCount:6, partners:["W01","W06","A11"] },
    W12:{ id:"W12", tile:11, cat:"Weapon",   name:"开山重斧", evo:"盘古裂地斧", desc:"抛投震击大面积击晕",     count:[1,1,2,2,2], evoCount:3, partners:["W03","A04"] },
    A01:{ id:"A01", tile:12, cat:"Artifact", name:"定灯",     evo:"金阙长明灯", desc:"扩散金灯波击退贴脸",     count:[1,1,1,1,2], evoCount:2, partners:["W01","A02","A12"] },
    A02:{ id:"A02", tile:13, cat:"Artifact", name:"鸣磬",     evo:"太和九天磬", desc:"远锁天降音波重击",       count:[1,1,2,2,2], evoCount:3, partners:["W06","A01","A06"] },
    A03:{ id:"A03", tile:14, cat:"Artifact", name:"照玉印",   evo:"翻天白玉印", desc:"白玉砸阵易伤 +20%",      count:[1,1,1,1,2], evoCount:2, partners:["W03","A07"] },
    A04:{ id:"A04", tile:15, cat:"Artifact", name:"护心宝镜", evo:"昆仑玄天镜", desc:"定时恢复抵伤护盾震退",   count:[1,1,1,1,2], evoCount:2, partners:["W12","A10","A11"] },
    A05:{ id:"A05", tile:16, cat:"Artifact", name:"紫霄雷鼓", evo:"雷公震天鼓", desc:"多道随机落雷并提速",     count:[3,3,5,5,5], evoCount:6, partners:["W04","A09"] },
    A06:{ id:"A06", tile:17, cat:"Artifact", name:"八卦阵盘", evo:"先天伏羲阵", desc:"铺阵减速持续压血",       count:[1,1,1,1,2], evoCount:2, partners:["W07","A08","A02"] },
    A07:{ id:"A07", tile:18, cat:"Artifact", name:"缚仙金索", evo:"捆仙天罗网", desc:"金索聚怪并共享伤害",     count:[3,3,5,5,5], evoCount:6, partners:["W02","A03"] },
    A08:{ id:"A08", tile:19, cat:"Artifact", name:"寒霜葫芦", evo:"太阴冰魄葫", desc:"寒雾减速并概率冰冻",     count:[1,1,1,1,1], evoCount:1, partners:["W08","A06"] },
    A09:{ id:"A09", tile:20, cat:"Artifact", name:"离火灵符", evo:"焚世天师符", desc:"贴符引爆死亡连锁传染",   count:[1,1,1,1,3], evoCount:3, partners:["W05","A05"] },
    A10:{ id:"A10", tile:21, cat:"Artifact", name:"太极双鱼珠", evo:"混元两仪珠", desc:"白撞怪黑消弹微回血",   count:[2,2,2,2,4], evoCount:6, partners:["W10","A04"] },
    A11:{ id:"A11", tile:22, cat:"Artifact", name:"乾坤聚宝袋", evo:"混沌乾坤袋", desc:"全图吸宝灵石加成",     count:[1,1,1,1,1], evoCount:1, partners:["W11","A04"] },
    A12:{ id:"A12", tile:23, cat:"Artifact", name:"长生炼丹鼎", evo:"九转金丹炉", desc:"定时掉出回血增伤丹",   count:[1,1,1,1,1], evoCount:1, partners:["W09","A01"] },
  };

  const RECIPES = [
    { id:"R01", kind:"WW", name:"风雷双锋", a:"W01", b:"W02", ba:"回剑触发一圈流风横劈", bb:"刀劈额外射出穿透剑气" },
    { id:"R04", kind:"WW", name:"贯日穿云", a:"W03", b:"W06", ba:"枪芒打精英必暴击",     bb:"神弓箭矢变宽无衰减" },
    { id:"R11", kind:"WA", name:"明灯引剑", a:"W01", b:"A01", ba:"飞剑穿灯圈伤害 +40%",  bb:"定灯扩散齐射四道飞剑" },
    { id:"R18", kind:"WA", name:"太阴冰狱", a:"W08", b:"A08", ba:"撞击冰冻引爆碎冰",     bb:"寒雾定时生成额外冰剑" },
    { id:"R25", kind:"AA", name:"阴阳玄盾", a:"A04", b:"A10", ba:"有盾减缓敌弹并回血",   bb:"双鱼挡弹减护盾冷却" },
    { id:"R29", kind:"AA", name:"聚宝金身", a:"A04", b:"A11", ba:"破盾吸宝并得 30 灵石", bb:"吸满 60 灵石补 1 层盾" }
  ];

  const STAT_GROUPS = [
    { title:"生 机", items:[ {idx:0,n:"最大生命",v:"160"},{idx:1,n:"防御力",v:"12"},{idx:2,n:"生命回复",v:"1.8/s"},{idx:3,n:"闪避率",v:"14%"} ]},
    { title:"锋 芒", items:[ {idx:4,n:"伤害加成",v:"+36%"},{idx:5,n:"攻击速度",v:"+24%"},{idx:6,n:"暴击率",v:"18%"},{idx:7,n:"攻击范围",v:"+20%"},{idx:8,n:"攻击数量",v:"+1"} ]},
    { title:"机 缘", items:[ {idx:9,n:"移动速度",v:"+12%"},{idx:10,n:"拾取范围",v:"+35%"},{idx:11,n:"幸运值",v:"18"} ]}
  ];

  const CARD_POOLS = [
    [
      { rarity:"Rare",      rName:"灵品", idx:4, title:"剑心通明", trade:false, mods:[{t:"+18% 伤害加成",pos:true}], note:"百法通汇 · 增幅全部武器与法宝" },
      { rarity:"Legendary", rName:"仙品", idx:8, title:"御剑分神", trade:true,  mods:[{t:"+1 攻击数量",pos:true},{t:"-10% 伤害加成",pos:false}], note:"双面机缘 · 高收益附带可控代价" },
      { rarity:"Epic",      rName:"玄品", idx:6, title:"秋毫洞明", trade:false, mods:[{t:"+10% 暴击率",pos:true}], note:"暴击默认造成 170% 伤害" }
    ],
    [
      { rarity:"Common",    rName:"凡品", idx:0, title:"培元固本", trade:false, mods:[{t:"+20 最大生命",pos:true}], note:"同步回复等量当前生命" },
      { rarity:"Epic",      rName:"玄品", idx:11,title:"吉星高照", trade:false, mods:[{t:"+16 幸运值",pos:true}], note:"提升高品质卡与灵石掉率" },
      { rarity:"Rare",      rName:"灵品", idx:5, title:"疾风御诀", trade:false, mods:[{t:"+14% 攻击速度",pos:true}], note:"缩短全部装备攻击间隔" }
    ]
  ];

  const UPGRADE_COSTS = { 1:60, 2:130, 3:240, 4:420 };
  const BOOK_ORDER = ["gear", "recipes", "atlas", "notes"];
  const FOLIO_NUM = { gear:"卷二・藏器", recipes:"卷三・化神", atlas:"卷四・博古", notes:"卷五・心法" };
  const CN_NUM = ["零", "壹", "贰", "叁", "肆", "伍"];

  const state = {
    screen: "menu", realm: "lake", orbit: true, vol: 100, stones: 860,
    shieldReady: true, selectedCard: 1, cardPoolIdx: 0, rerollCost: 60,
    settleWin: true, merchBought: 0, merchSoldIds: new Set(),
    bookPage: "gear", recipeFilter: "ALL", atlasFilter: "Weapon", isFlipping: false,
    chestPendingId: null, merchPendingId: null, feedback: "",
    loadout: [
      { id:"W01", lv:5, evolved:false, refine:0, spent:850 },
      { id:"W02", lv:5, evolved:false, refine:0, spent:850 },
      { id:"W07", lv:3, evolved:false, refine:0, spent:190 },
      { id:"A04", lv:4, evolved:false, refine:0, spent:430 },
      { id:"A08", lv:2, evolved:false, refine:0, spent:60 },
      { id:"A10", lv:1, evolved:false, refine:0, spent:0 }
    ],
    chestOffers: ["A01","W03","A11"],
    merchOffers: ["W06","W04","A05","W11","A12"]
  };

  const gPos = (t, s) => `background-position:-${(t%6)*s}px -${Math.floor(t/6)*s}px;`;
  const sPos = (i, s) => `background-position:-${(i%4)*s}px -${Math.floor(i/4)*s}px;`;
  const owned = id => state.loadout.find(x => x.id === id);
  const refundOf = it => 25 + Math.round(it.spent * 0.6);
  const readyRec = r => { const a = owned(r.a), b = owned(r.b); return a && b && a.lv>=5 && b.lv>=5 && !a.evolved && !b.evolved; };
  const directEvoPartners = id => RECIPES.filter(r => (r.a===id && owned(r.b)?.lv>=5 && !owned(r.b)?.evolved) || (r.b===id && owned(r.a)?.lv>=5 && !owned(r.a)?.evolved));

  // ===== Dynamic Scroll Roller Height Sync (Eliminates ALL cylinder overhang / mismatch!) =====
  function syncScrollHandles() {
    document.querySelectorAll(".scroll-assembly").forEach(asm => {
      const frame = asm.querySelector(".scroll-silk-frame");
      if (!frame) return;
      const h = Math.round(frame.offsetHeight);
      if (h < 80) return;
      asm.querySelectorAll(".scroll-end-slot").forEach(slot => {
        if (+slot.dataset.renderedH === h) return;
        slot.dataset.renderedH = String(h);
        slot.innerHTML = ANTIQUE.carvedHandscrollEndSvg(slot.dataset.vhandle, h, slot.dataset.theme || "teal");
      });
    });
  }

  function initFlutes() {
    document.querySelectorAll(".bamboo-flute").forEach(host => {
      const id = host.dataset.flute;
      const tailTassel = id === "menu"
        ? `<g transform="translate(226,13)">
             <line x1="0" y1="0" x2="0" y2="11" stroke="#8e261d" stroke-width="1.5"/>
             <circle cx="0" cy="11" r="2.8" fill="#8bb1a3" stroke="#e2be74" stroke-width="0.7"/>
             <path d="M-2,14 L-4,28 M0,14 L0,30 M2,14 L4,28" stroke="#96281e" stroke-width="1.2" stroke-linecap="round"/>
           </g>`
        : "";
      host.innerHTML = `<svg class="flute-body" viewBox="0 0 220 24" preserveAspectRatio="none">
        <defs>
          <linearGradient id="bf_${id}" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#cca966"/><stop offset="48%" stop-color="#89652f"/><stop offset="100%" stop-color="#452f12"/>
          </linearGradient>
        </defs>
        <rect x="2" y="7" width="216" height="10" rx="5" fill="url(#bf_${id})" stroke="#321f08" stroke-width="0.9"/>
        <rect x="46" y="4.5" width="3.5" height="15" rx="1" fill="#e2be70" stroke="#472c0a" stroke-width="0.6"/>
        <rect x="108" y="4.5" width="3.5" height="15" rx="1" fill="#e2be70" stroke="#472c0a" stroke-width="0.6"/>
        <rect x="168" y="4.5" width="3.5" height="15" rx="1" fill="#e2be70" stroke="#472c0a" stroke-width="0.6"/>
        <circle cx="67" cy="12" r="2.2" fill="#231406"/><circle cx="86" cy="12" r="2.2" fill="#231406"/>
        <circle cx="129" cy="12" r="2.2" fill="#231406"/><circle cx="148" cy="12" r="2.2" fill="#231406"/>
        <ellipse cx="26" cy="11" rx="2.4" ry="1.3" fill="rgba(54,28,10,0.46)"/>
        <ellipse cx="188" cy="13" rx="2.2" ry="1.2" fill="rgba(54,28,10,0.46)"/>
        ${tailTassel}
      </svg>
      <input type="range" min="0" max="100" value="${state.vol}" class="flute-range" oninput="UI.syncVolume(this.value)" />`;
    });
  }

  function initCarvedProps() {
    document.querySelectorAll("[data-tassel]").forEach(el => {
      el.innerHTML = ANTIQUE.tasselSvg(el.dataset.tassel === "big");
    });
    document.querySelectorAll("[data-cord]").forEach(el => {
      el.innerHTML = ANTIQUE.hangingCordSvg(+(el.dataset.cord || 220));
    });
    document.querySelectorAll("[data-toprod]").forEach(el => {
      el.innerHTML = ANTIQUE.carvedTopRodSvg(+(el.dataset.toprod || 220));
    });
    document.querySelectorAll("[data-hroller]").forEach(el => {
      el.innerHTML = ANTIQUE.carvedHangingRollerSvg(+(el.dataset.hroller || 220));
    });
    document.querySelectorAll("[data-woodblock]").forEach(el => {
      el.innerHTML = ANTIQUE.woodblockPageFrameSvg(el.dataset.woodblock);
    });
    document.querySelectorAll("[data-deckled]").forEach(el => {
      el.innerHTML = ANTIQUE.deckledBookEdgeSvg(el.dataset.deckled);
    });
    document.querySelectorAll("[data-curl]").forEach(el => {
      const side = el.dataset.curl;
      el.innerHTML = ANTIQUE.curvedPageCurlSvg(side) + `<span class="curl-hint">${side === "right" ? "翻页" : "上页"}</span>`;
    });
    // Wire procedural antique jade image into Pause Ruyi plaque SVG pattern!
    const jadeVal = getComputedStyle(document.documentElement).getPropertyValue("--tex-jade").trim();
    const m = jadeVal.match(/url\("?([^")]+)"?\)/);
    const jadeImgEl = document.getElementById("pauseJadePatternImg");
    if (m && jadeImgEl) jadeImgEl.setAttribute("href", m[1]);

    initFlutes();
    syncScrollHandles();
  }

  function fitCanvas() {
    const vp = document.getElementById("viewport");
    if (!vp) return;
    document.getElementById("uiCanvas").style.transform = `scale(${vp.clientWidth / 1600})`;
  }

  function updateBackdrop() {
    const bd = document.getElementById("backdrop"), mask = document.getElementById("legacyMask");
    const cleanOn = !mask.classList.contains("off");
    bd.className = "viewport-backdrop";
    if (state.screen === "menu") { bd.classList.add("bg-peaks"); mask.style.display = "none"; }
    else if (state.realm === "bridge") { bd.classList.add("bg-bridge"); mask.style.display = "none"; }
    else if (state.screen === "boss") { bd.classList.add("bg-boss"); if (cleanOn) bd.classList.add("crop-clean"); mask.style.display = "block"; }
    else { bd.classList.add("bg-court"); if (cleanOn) bd.classList.add("crop-clean"); mask.style.display = "block"; }
  }

  function switchScreen(n) {
    state.screen = n;
    document.querySelectorAll(".screen").forEach(e => e.classList.remove("active"));
    document.getElementById("scr-" + n).classList.add("active");
    document.querySelectorAll(".studio-tab").forEach(b => b.classList.toggle("active", b.dataset.screen === n));
    if (n === "boss") replayDecree();
    updateBackdrop();
    renderAll();
    requestAnimationFrame(syncScrollHandles);
  }

  function replayDecree() {
    const el = document.getElementById("bossDecreeInner");
    if (!el) return;
    el.style.animation = "none"; void el.offsetWidth;
    el.style.animation = "unrollDecree 0.92s cubic-bezier(.16,.84,.24,1) both";
  }

  function syncVolume(v) {
    state.vol = +v;
    document.querySelectorAll(".flute-range").forEach(r => r.value = state.vol);
    document.getElementById("menuVolVal").textContent = state.vol + "%";
    document.getElementById("pauseVolVal").textContent = state.vol + "%";
  }

  function toggleOrbit() {
    state.orbit = !state.orbit;
    const s = state.orbit ? "开" : "关";
    document.getElementById("menuOrbitBtn").innerHTML = `<span class="tie-knot"></span><span class="jade-bead-dot"></span><span>显示环绕装备：${s}</span>`;
    document.querySelector("#pauseOrbitBtn span").textContent = `显示环绕装备：${s}`;
    document.querySelector("#forgeOrbitBtn span").textContent = `显示环绕装备：${s}`;
  }

  function toggleShield() {
    state.shieldReady = !state.shieldReady;
    document.getElementById("shieldDot").classList.toggle("off", !state.shieldReady);
    document.getElementById("shieldTxt").textContent = state.shieldReady ? "护心盾：就绪" : "回充 9.4s";
  }

  function renderHudGear(id) {
    const el = document.getElementById(id); if (!el) return;
    const ws = state.loadout.filter(x => GEAR_DB[x.id].cat === "Weapon");
    const as = state.loadout.filter(x => GEAR_DB[x.id].cat === "Artifact");
    const mk = (it, emp) => {
      if (!it) {
        return `<div class="pendant-col"><div class="begonia-slot" style="width:54px;height:54px;" onclick="UI.switchScreen('forge')">${ANTIQUE.begoniaJadeSvg("Empty")}<span class="ico-host" style="font-family:var(--font-song);font-size:11px;color:rgba(226,190,116,0.48);">${emp}</span></div><span class="pendant-lv" style="opacity:0.45;">虚席</span></div>`;
      }
      const g = GEAR_DB[it.id];
      const tier = it.evolved ? "Evolved" : (it.lv>=5 ? "Legendary" : (it.lv>=3 ? "Rare" : "Common"));
      const glow = it.evolved ? "glow-evo" : (it.lv>=5 ? "glow-max" : "");
      // Classical Chinese rank labels instead of Western RPG Lv.5!
      const lbl = it.evolved ? (it.refine>0?`化神+${it.refine}`:"化神") : (it.lv>=5 ? "伍・满" : `${CN_NUM[it.lv]}重`);
      return `<div class="pendant-col">
        <div class="begonia-slot ${glow}" style="width:54px;height:54px;" onclick="UI.switchScreen('forge')" title="${it.evolved?g.evo:g.name}（${it.lv}级）">
          ${ANTIQUE.begoniaJadeSvg(tier)}<span class="ico-host"><span class="gear-ico s24" style="${gPos(g.tile,24)}"></span></span>
        </div>
        <span class="pendant-lv ${it.evolved?"evo":(it.lv>=5?"max":"")}">${lbl}</span>
      </div>`;
    };
    let html = `<svg class="hud-arc-cord" viewBox="0 0 436 28">
      <path d="M12,24 Q112,2 218,4 Q324,2 424,24" fill="none" stroke="rgba(166,44,32,0.62)" stroke-width="2.2"/>
      <path d="M12,24 Q112,2 218,4 Q324,2 424,24" fill="none" stroke="rgba(226,190,116,0.52)" stroke-width="0.9"/>
    </svg>`;
    for (let i=0;i<3;i++) html += mk(ws[i], "兵");
    html += `<div class="ruyi-sep"><span>武</span><span style="width:9px;height:9px;background:#8e261d;transform:rotate(45deg);border:1px solid #e4c176;display:block;"></span><span>法</span></div>`;
    for (let i=0;i<3;i++) html += mk(as[i], "法");
    el.innerHTML = html;
  }

  function renderUpgrade() {
    const pool = CARD_POOLS[state.cardPoolIdx % CARD_POOLS.length];
    const cornerInk = `<svg width="100%" height="100%" viewBox="0 0 268 300" style="position:absolute;inset:0;pointer-events:none;opacity:0.26;">
      <path d="M12,48 Q12,12 48,12 M256,48 Q256,12 220,12 M12,252 Q12,288 48,288 M256,252 Q256,288 220,288" fill="none" stroke="#42321e" stroke-width="1.3"/>
      <path d="M22,22 Q36,20 42,32 M246,22 Q232,20 226,32 M22,278 Q36,280 42,268 M246,278 Q232,280 226,268" fill="none" stroke="#5c4220" stroke-width="0.9"/>
    </svg>`;
    document.getElementById("upgradeCardRow").innerHTML = pool.map((c, i) => `
      <div class="hanging-scroll tilt-${i} ${state.selectedCard===i?"selected":""}" onclick="UI.selectCard(${i})">
        ${ANTIQUE.hangingCordSvg(296)}
        ${ANTIQUE.carvedTopRodSvg(296)}
        <div class="hanging-silk-mount r-${c.rarity}">
          <span class="jingyan l"></span><span class="jingyan r"></span>
          <div class="hs-sky-head">
            <span class="hs-sky-plaque">${CN_NUM[i+1]}・${c.rName}</span>
          </div>
          <div class="hs-painting-core aged-xuan ${c.rarity==="Legendary"?"legendary":""} ${c.trade?"tradeoff":""}">
            ${cornerInk}
            <div style="position:relative;z-index:2;">
              <div style="display:flex;justify-content:center;margin-top:4px;">
                <div class="begonia-slot ${c.rarity==="Legendary"?"glow-max":""}" style="width:76px;height:76px;">
                  ${ANTIQUE.begoniaJadeSvg(c.rarity)}<span class="ico-host"><span class="stat-ico s48" style="${sPos(c.idx,48)}"></span></span>
                </div>
              </div>
              <h3 class="hs-title">${c.title}</h3>
              ${c.trade ? `<span style="font-family:var(--font-song);font-size:11px;font-weight:600;color:#8c241a;border-top:1px solid #8c241a;border-bottom:1px solid #8c241a;padding:1px 8px;">双面 · 高收益</span>` : ""}
              <svg width="30" height="10" viewBox="0 0 30 10" style="display:block;margin:8px auto 4px;"><path d="M0,0 L30,0 L30,10 L15,4 L0,10 Z" fill="rgba(46,34,20,0.68)"/></svg>
              ${c.mods.map(m => `<div class="${m.pos?"hs-mod-pos":"hs-mod-neg"}">${m.t}</div>`).join("")}
              <div class="hs-note">${c.note}</div>
            </div>
            <span class="straddle-seal" style="left:10px;bottom:10px;">清光阁</span>
            <span class="stone-seal baiwen hs-stamp">悟道</span>
          </div>
          <div class="hs-ground-foot"></div>
        </div>
        ${ANTIQUE.carvedHangingRollerSvg(296)}
        <div class="tassel-wrap gentle" style="margin-top:-3px;animation-delay:${i*0.9}s;">${ANTIQUE.tasselSvg(false)}</div>
      </div>
    `).join("");
    document.getElementById("rerollCostLbl").textContent = state.rerollCost;
  }

  function selectCard(i) { state.selectedCard = i; renderUpgrade(); }
  function rerollCards() {
    if (state.stones < state.rerollCost) return;
    state.stones -= state.rerollCost; state.rerollCost *= 2; state.cardPoolIdx++; state.selectedCard = 0; renderAll();
  }

  function buildRightPageHtml(pageKey) {
    if (pageKey === "gear") {
      const ready = RECIPES.filter(readyRec);
      const evoHtml = ready.map(r => {
        const ga = GEAR_DB[r.a], gb = GEAR_DB[r.b];
        return `<div class="book-evo-banner">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:5px;">
            <span style="font-family:var(--font-calli);font-size:21px;color:#154c41;">✦ 可进化：${r.name}</span>
            <span style="font-family:var(--font-song);font-size:11px;color:#5a3812;">300 灵石 · 另一件降为 1 级</span>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
              <span style="display:flex;align-items:center;gap:5px;font-family:var(--font-song);font-size:12px;"><span class="gear-ico s24" style="${gPos(ga.tile,24)}"></span><b>${ga.evo}</b></span>
              <button class="seal-action gold" onclick="UI.evolve('${r.id}','${r.a}')" ${state.stones<300?"disabled":""}><span>选择进化</span></button>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;gap:4px;">
              <span style="display:flex;align-items:center;gap:5px;font-family:var(--font-song);font-size:12px;"><span class="gear-ico s24" style="${gPos(gb.tile,24)}"></span><b>${gb.evo}</b></span>
              <button class="seal-action gold" onclick="UI.evolve('${r.id}','${r.b}')" ${state.stones<300?"disabled":""}><span>选择进化</span></button>
            </div>
          </div>
        </div>`;
      }).join("");

      const sec = (title, cat) => {
        const items = state.loadout.filter(x => GEAR_DB[x.id].cat === cat);
        return `<div class="stat-sec-head" style="margin-top:5px;"><span class="zhusha-dot"></span>${title}（${items.length}/3）</div>` + items.map(it => {
          const g = GEAR_DB[it.id];
          const tier = it.evolved ? "Evolved" : (it.lv>=5 ? "Legendary" : (it.lv>=3 ? "Rare" : "Common"));
          const cnt = it.evolved ? g.evoCount : g.count[it.lv-1];
          const pips = it.evolved
            ? `<span style="font-size:11px;color:#155246;font-weight:700;">已进化 +${it.refine}</span>`
            : `<span class="lotus-pips">${[1,2,3,4,5].map(n=>`<span class="lotus-pip ${n<=it.lv?"on":""}"></span>`).join("")}</span>`;
          const ptags = g.partners.map(pid => {
            const pg = GEAR_DB[pid]; if (!pg) return "";
            const own = owned(pid);
            const cls = own ? (own.lv>=5 && it.lv>=5 ? "ready" : "owned") : "";
            return `<span class="p-tag ${cls}">${own?"◆":"◇"}${pg.name}</span>`;
          }).join(" ");
          const up = UPGRADE_COSTS[it.lv]||0, ref = 220 + it.refine*140;
          const act = it.evolved
            ? `<button class="seal-action gold" onclick="UI.refine('${it.id}')" ${state.stones<ref?"disabled":""}><span>突破 ${ref}</span></button>`
            : (it.lv<5 ? `<button class="seal-action cinnabar" onclick="UI.upgrade('${it.id}')" ${state.stones<up?"disabled":""}><span>升级 ${up}</span></button>` : `<span style="font-family:var(--font-song);font-size:11px;font-weight:600;color:#7c4e0a;padding:0 4px;">已满级</span>`);
          return `<div class="book-gear-row ${it.evolved?"evo":""}">
            <div class="begonia-slot" style="width:36px;height:36px;flex-shrink:0;">
              ${ANTIQUE.begoniaJadeSvg(tier)}<span class="ico-host"><span class="gear-ico s24" style="${gPos(g.tile,24)}"></span></span>
            </div>
            <div style="flex:1;min-width:0;">
              <div style="display:flex;align-items:center;gap:6px;">
                <span style="font-family:var(--font-calli);font-size:20px;color:${it.evolved?"#155246":"var(--ink-black)"};">${it.evolved?g.evo:g.name}</span>
                ${pips}<span class="tabular" style="font-family:var(--font-song);font-size:10.5px;color:var(--ink-soft);">攻击数 ${cnt}</span>
              </div>
              <div style="font-family:var(--font-song);font-size:10.5px;color:var(--ink-soft);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">搭档：${ptags}</div>
            </div>
            <div style="display:flex;gap:5px;">
              ${act}
              <button class="seal-action" onclick="UI.sell('${it.id}')" ${cat==="Weapon"&&items.length<=1?"disabled":""}><span>售出 +${refundOf(it)}</span></button>
            </div>
          </div>`;
        }).join("");
      };
      return `<div class="page-head"><h2>藏器谱</h2><span class="folio">万象秘典・卷二</span></div>
        ${evoHtml}${sec("武器三席","Weapon")}${sec("法宝三席","Artifact")}
        <div class="book-foot-note">${state.feedback || "悬停下角卷角预掀古页 · 点卷角或书签体验 3D 翻书"}</div>`;
    }

    if (pageKey === "recipes") {
      const filters = [{k:"ALL",l:"全部"},{k:"WW",l:"武+武"},{k:"WA",l:"武+法"},{k:"AA",l:"法+法"}];
      const list = RECIPES.filter(r => state.recipeFilter==="ALL" || r.kind===state.recipeFilter);
      return `<div class="page-head"><h2>化神录</h2><span class="folio">万象秘典・卷三</span></div>
        <div style="display:flex;gap:8px;margin-bottom:8px;">${filters.map(f=>`<button class="seal-action ${state.recipeFilter===f.k?"jade":""}" onclick="UI.setRecipeFilter('${f.k}')"><span>${f.l}</span></button>`).join("")}</div>
        ${list.map(r => {
          const ga = GEAR_DB[r.a], gb = GEAR_DB[r.b], ok = readyRec(r);
          return `<div class="book-gear-row" style="flex-direction:column;align-items:stretch;gap:3px;padding:7px 2px;">
            <div style="display:flex;align-items:center;justify-content:space-between;">
              <span style="font-family:var(--font-calli);font-size:21px;color:${ok?"#155246":"var(--ink-black)"};">${ok?"● ":""}${r.name}</span>
              <span style="display:flex;align-items:center;gap:6px;font-family:var(--font-song);font-size:12px;">
                <span class="gear-ico s24" style="${gPos(ga.tile,24)}"></span>${ga.name} ⇄ <span class="gear-ico s24" style="${gPos(gb.tile,24)}"></span>${gb.name}
              </span>
            </div>
            <div style="font-family:var(--font-song);font-size:11px;color:var(--ink-soft);">${ga.evo}：${r.ba} ｜ ${gb.evo}：${r.bb}</div>
          </div>`;
        }).join("")}
        <div class="book-foot-note">两件契合器物皆达五重后，耗 300 灵石可择一化神</div>`;
    }

    if (pageKey === "atlas") {
      const items = Object.values(GEAR_DB).filter(g => g.cat === state.atlasFilter);
      return `<div class="page-head"><h2>百器图鉴</h2><span class="folio">万象秘典・卷四</span></div>
        <div style="display:flex;gap:8px;margin-bottom:6px;align-items:center;">
          <button class="seal-action ${state.atlasFilter==="Weapon"?"jade":""}" onclick="UI.setAtlasFilter('Weapon')"><span>十二仙兵</span></button>
          <button class="seal-action ${state.atlasFilter==="Artifact"?"jade":""}" onclick="UI.setAtlasFilter('Artifact')"><span>十二灵宝</span></button>
          <span style="margin-left:auto;font-family:var(--font-song);font-size:11px;color:var(--ink-soft);">仿《宣和博古图》连栏收录</span>
        </div>
        <div class="codex-grid">
          ${items.map(g => {
            const has = !!owned(g.id);
            return `<div class="codex-cell ${has?"owned-cell":""}" title="${g.desc}">
              ${has ? `<span class="codex-owned-seal">佩</span>` : ""}
              <div class="begonia-slot" style="width:42px;height:42px;">
                ${ANTIQUE.begoniaJadeSvg(has?"Legendary":"Common")}
                <span class="ico-host"><span class="gear-ico s24" style="${gPos(g.tile,24)}"></span></span>
              </div>
              <span class="cn">${g.name}</span>
              <span class="ce">→ ${g.evo}</span>
            </div>`;
          }).join("")}
        </div>
        <div class="book-foot-note">朱印「佩」标当前已佩之器 · 悬停可阅真意</div>`;
    }

    return `<div class="page-head"><h2>心法注</h2><span class="folio">万象秘典・卷五</span></div>
      <div style="font-family:var(--font-song);font-size:13.5px;line-height:2.05;color:var(--ink-black);padding:6px 4px;">
        <p><span class="zhusha-dot"></span><b>双满级进化</b>：两件契合装备皆升至 <b>5 级</b>后，耗 <b>300 灵石</b>可二选一进化；另一件降为 1 级保留，仍可继续与其他装备进化。</p>
        <p><span class="zhusha-dot"></span><b>满栏直接进化</b>：栏位满（3 武 3 法）时，从宝箱或云游商人遇到满级搭档，可直接耗灵石破境进化。</p>
        <p><span class="zhusha-dot"></span><b>进化后无限突破</b>：进化装备可无限投入灵石强化（+1 / +2 / +3…），持续提升伤害与攻击速度。</p>
        <p><span class="zhusha-dot"></span><b>随时售出</b>：售出任意装备返还 <b>25 + 累计投入 × 60%</b> 灵石，至少保留 1 把武器以防卡关。</p>
        <div style="display:flex;justify-content:flex-end;align-items:center;gap:14px;margin-top:16px;">
          <span style="font-family:var(--font-kai);font-size:14px;color:var(--ink-soft);letter-spacing:0.16em;">丙午秋日 · 清光阁校刊</span>
          <span class="stone-seal baiwen" style="width:42px;height:42px;font-size:16px;transform:rotate(-8deg);">万法</span>
        </div>
      </div>`;
  }

  function setRecipeFilter(k) { state.recipeFilter = k; renderBook(); }
  function setAtlasFilter(k) { state.atlasFilter = k; renderBook(); }

  function renderBook() {
    document.getElementById("forgeStones").textContent = state.stones.toLocaleString();
    document.getElementById("spineFolioLbl").textContent = `万象秘典・${FOLIO_NUM[state.bookPage] || "卷二・藏器"}`;
    document.getElementById("bookStatsArea").innerHTML = STAT_GROUPS.map(g => `
      <div class="stat-sec-head"><span class="zhusha-dot"></span>${g.title}</div>
      ${g.items.map(s => `<div class="book-stat-row">
        <span class="stat-ico s24" style="${sPos(s.idx,24)}"></span>
        <span>${s.n}</span><span class="v tabular">${s.v}</span>
      </div>`).join("")}
    `).join("");
    document.getElementById("bookRightInner").innerHTML = buildRightPageHtml(state.bookPage);
    const badge = document.getElementById("hudEvoAlert");
    if (badge) badge.style.display = RECIPES.some(readyRec) ? "inline-flex" : "none";
  }

  function flipBookPage(target) {
    if (target === state.bookPage || state.isFlipping) return;
    const oldIdx = BOOK_ORDER.indexOf(state.bookPage), newIdx = BOOK_ORDER.indexOf(target);
    const forward = newIdx > oldIdx;
    const cover = document.querySelector(".book-cover");
    const leaf = document.getElementById("flipLeaf"), front = document.getElementById("flipFrontInner");
    const shR = document.getElementById("turnShadowRight"), shL = document.getElementById("turnShadowLeft");
    state.isFlipping = true;
    cover.classList.add("is-flipping");
    ANTIQUE.playPaperRustle(state.vol);
    shR.className = "turn-cast-shadow " + (forward ? "sweeping-fwd" : "sweeping-bwd");
    shL.className = "turn-cast-shadow left-side " + (forward ? "sweeping-left-fwd" : "sweeping-left-bwd");
    if (forward) {
      front.innerHTML = buildRightPageHtml(state.bookPage);
      state.bookPage = target;
      document.getElementById("bookRightInner").innerHTML = buildRightPageHtml(target);
      leaf.style.animation = "none"; void leaf.offsetWidth; leaf.classList.add("turning");
      leaf.style.animation = "turnForward 0.72s cubic-bezier(.34,.04,.20,1) both";
    } else {
      front.innerHTML = buildRightPageHtml(target);
      leaf.style.animation = "none"; void leaf.offsetWidth; leaf.classList.add("turning");
      leaf.style.animation = "turnBackward 0.72s cubic-bezier(.34,.04,.20,1) both";
      state.bookPage = target;
    }
    document.querySelectorAll(".book-tab-wrap[data-bpage]").forEach(t => t.classList.toggle("active", t.dataset.bpage === target));
    document.getElementById("spineFolioLbl").textContent = `万象秘典・${FOLIO_NUM[target] || "卷二・藏器"}`;
    setTimeout(() => {
      leaf.classList.remove("turning");
      cover.classList.remove("is-flipping");
      shR.className = "turn-cast-shadow";
      shL.className = "turn-cast-shadow left-side";
      document.getElementById("bookRightInner").innerHTML = buildRightPageHtml(state.bookPage);
      state.isFlipping = false;
    }, 740);
  }
  function flipNextPage() { flipBookPage(BOOK_ORDER[(BOOK_ORDER.indexOf(state.bookPage)+1)%BOOK_ORDER.length]); }
  function flipPrevPage() { flipBookPage(BOOK_ORDER[(BOOK_ORDER.indexOf(state.bookPage)+BOOK_ORDER.length-1)%BOOK_ORDER.length]); }

  function upgrade(id) {
    const it = owned(id); if (!it || it.evolved || it.lv>=5) return;
    const c = UPGRADE_COSTS[it.lv]; if (state.stones < c) return;
    state.stones -= c; it.spent += c; it.lv++;
    state.feedback = `【${GEAR_DB[id].name}】已升级至 ${it.lv} 级。`; renderAll();
  }
  function refine(id) {
    const it = owned(id); if (!it || !it.evolved) return;
    const c = 220 + it.refine*140; if (state.stones < c) return;
    state.stones -= c; it.spent += c; it.refine++;
    state.feedback = `【${GEAR_DB[id].evo}】突破至 +${it.refine}。`; renderAll();
  }
  function evolve(rid, cid) {
    const r = RECIPES.find(x => x.id === rid); if (!r || state.stones < 300) return;
    const oid = cid===r.a ? r.b : r.a; const ch = owned(cid), ot = owned(oid); if (!ch||!ot) return;
    state.stones -= 300; ch.evolved = true; ch.refine = 0; ch.spent += 300; ot.lv = 1; ot.spent = 0;
    state.feedback = `✦ 【${GEAR_DB[cid].evo}】进化成功，【${GEAR_DB[oid].name}】降为 1 级保留。`; renderAll();
  }
  function sell(id) {
    const it = owned(id); if (!it) return;
    const ref = refundOf(it); state.stones += ref;
    state.loadout = state.loadout.filter(x => x.id !== id);
    state.feedback = `已售出【${GEAR_DB[id].name}】，返还 ${ref} 灵石。`; renderAll();
  }

  function synPartner(id) {
    const g = GEAR_DB[id]; if (!g) return null;
    for (const p of g.partners) if (owned(p)) return GEAR_DB[p].name;
    return null;
  }

  function buildOfferDrawer(gearId, costDirect, isShop) {
    const g = GEAR_DB[gearId]; if (!g) return "";
    const catItems = state.loadout.filter(x => GEAR_DB[x.id].cat === g.cat);
    const full = catItems.length >= 3, directRecs = directEvoPartners(gearId);
    let btns = "";
    if (directRecs.length) {
      const r = directRecs[0], partnerId = r.a === gearId ? r.b : r.a;
      btns += `<button class="seal-action gold" ${state.stones<costDirect?"disabled":""} onclick="UI.execDirectEvo('${r.id}','${gearId}','${partnerId}',${costDirect},${isShop})"><span>✦ 直接进化为【${g.evo}】（${costDirect} 灵石）</span></button>`;
    }
    if (full) {
      btns += catItems.map(old => `<button class="seal-action" onclick="UI.execReplace('${old.id}','${gearId}',${isShop})"><span>替换【${GEAR_DB[old.id].name}】(+${refundOf(old)}灵石)</span></button>`).join("");
    }
    return `<div class="offer-drawer"><div style="font-family:var(--font-song);font-size:12.5px;color:#155246;font-weight:700;">已选【${g.name}】（${full?"当前栏位已满":"有空余栏位"}）— 请选择：</div><div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center;">${btns}</div></div>`;
  }

  function selectChestOffer(id) {
    const g = GEAR_DB[id], catItems = state.loadout.filter(x => GEAR_DB[x.id].cat === g.cat);
    if (catItems.length < 3 && directEvoPartners(id).length === 0) {
      state.loadout.push({ id, lv:1, evolved:false, refine:0, spent:0 }); state.chestPendingId = null; switchScreen("hud"); return;
    }
    state.chestPendingId = id; renderOffers(); requestAnimationFrame(syncScrollHandles);
  }
  function execReplace(oldId, newId, isShop) {
    const price = isShop ? (220 + state.merchBought*60) : 0;
    if (isShop && state.stones < price) return;
    if (isShop) { state.stones -= price; state.merchBought++; state.merchSoldIds.add(newId); }
    const old = owned(oldId); if (old) state.stones += refundOf(old);
    state.loadout = state.loadout.filter(x => x.id !== oldId);
    state.loadout.push({ id:newId, lv:1, evolved:false, refine:0, spent:price });
    state.chestPendingId = null; state.merchPendingId = null; renderAll(); requestAnimationFrame(syncScrollHandles);
    if (!isShop) switchScreen("hud");
  }
  function execDirectEvo(rid, incomingId, partnerId, cost, isShop) {
    if (state.stones < cost) return;
    state.stones -= cost;
    if (isShop) { state.merchBought++; state.merchSoldIds.add(incomingId); }
    const p = owned(partnerId); if (p) { p.evolved = true; p.refine = 0; p.spent += cost; }
    state.chestPendingId = null; state.merchPendingId = null; renderAll(); requestAnimationFrame(syncScrollHandles);
    if (!isShop) switchScreen("hud");
  }
  function salvageChest() { state.stones += 234; state.chestPendingId = null; switchScreen("hud"); }
  function buyMerchClick(id) {
    const price = 220 + state.merchBought*60;
    if (state.stones < price || state.merchSoldIds.has(id)) return;
    const g = GEAR_DB[id], catItems = state.loadout.filter(x => GEAR_DB[x.id].cat === g.cat);
    if (catItems.length < 3) {
      state.stones -= price; state.merchBought++; state.merchSoldIds.add(id);
      state.loadout.push({ id, lv:1, evolved:false, refine:0, spent:price });
      state.merchPendingId = null; renderAll(); return;
    }
    state.merchPendingId = id; renderOffers(); requestAnimationFrame(syncScrollHandles);
  }

  function renderOffers() {
    document.getElementById("chestStones").textContent = state.stones.toLocaleString();
    document.getElementById("chestOfferGrid").innerHTML = state.chestOffers.map(id => {
      const g = GEAR_DB[id], syn = synPartner(id);
      return `<div class="moon-item">
        <div class="moon-niche">${ANTIQUE.lotusMirrorNicheSvg(!!syn)}<span class="ico-host"><span class="gear-ico s48" style="${gPos(g.tile,48)}"></span></span></div>
        <div style="font-family:var(--font-calli);font-size:29px;color:var(--ink-black);margin-top:4px;">${g.name}</div>
        ${syn ? `<span style="font-family:var(--font-song);font-size:12px;color:#155246;font-weight:700;">✦ 共鸣【${syn}】</span>` : `<span style="height:17px;"></span>`}
        <div style="font-family:var(--font-song);font-size:12px;color:var(--ink-soft);min-height:32px;">${g.desc}</div>
        <div class="torn-btn-wrap"><button class="torn-btn imperial" style="font-size:14.5px;padding:7px 24px;" onclick="UI.selectChestOffer('${id}')"><span class="paper-bg"></span><span class="lbl">选取此器</span></button></div>
      </div>`;
    }).join("");
    document.getElementById("chestDrawer").innerHTML = state.chestPendingId ? buildOfferDrawer(state.chestPendingId, 500, false) : "";

    const price = 220 + state.merchBought*60;
    document.getElementById("merchStones").textContent = state.stones.toLocaleString();
    document.getElementById("merchPrice").textContent = price;
    document.getElementById("merchantOfferGrid").innerHTML = state.merchOffers.map(id => {
      const g = GEAR_DB[id], syn = synPartner(id), sold = state.merchSoldIds.has(id);
      return `<div class="moon-item compact ${sold?"sold":""}">
        <div class="moon-niche">${ANTIQUE.lotusMirrorNicheSvg(!!syn)}<span class="ico-host"><span class="gear-ico s48" style="${gPos(g.tile,48)}"></span></span><span class="wood-price-tag tabular">${sold?"已售":price+"石"}</span></div>
        <div style="font-family:var(--font-calli);font-size:24px;color:var(--ink-black);margin-top:6px;">${g.name}</div>
        ${syn ? `<span style="font-family:var(--font-song);font-size:11px;color:#155246;font-weight:700;">✦ ${syn}</span>` : `<span style="height:15px;"></span>`}
        <div style="font-family:var(--font-song);font-size:11px;color:var(--ink-soft);min-height:28px;">${g.desc}</div>
        <button class="seal-action ${sold?"":"gold"}" ${sold||state.stones<price?"disabled":""} onclick="UI.buyMerchClick('${id}')"><span>${sold?"已购得":"购买"}</span></button>
      </div>`;
    }).join("");
    document.getElementById("merchDrawer").innerHTML = state.merchPendingId ? buildOfferDrawer(state.merchPendingId, price + 350, true) : "";

    document.getElementById("merchantSellBar").innerHTML =
      `<span style="font-family:var(--font-song);font-size:12px;color:var(--ink-soft);">解下旧装备售出凑钱：</span>` +
      state.loadout.map(it => {
        const g = GEAR_DB[it.id];
        return `<span class="rope-tag" onclick="UI.sell('${it.id}')"><span class="gear-ico s24" style="${gPos(g.tile,24)}"></span>${g.name} · 售出 <b style="color:var(--ink-cinnabar);">+${refundOf(it)}</b></span>`;
      }).join("");
  }

  // Settlement 6 Antique Vermilion-Ringed Jade Medallions (replaces black RPG boxes!)
  function renderSettleSeals() {
    document.getElementById("settleGearRow").innerHTML = state.loadout.map(it => {
      const g = GEAR_DB[it.id];
      const ring = it.evolved ? "#2e9682" : (it.lv>=5 ? "#b88224" : (it.lv>=3 ? "#366f8e" : "#8c622c"));
      return `<span class="settle-gear-medallion" title="${it.evolved?g.evo:g.name}">
        <svg viewBox="0 0 42 42">
          <circle cx="21" cy="21" r="19" fill="rgba(26,48,46,0.14)" stroke="${ring}" stroke-width="1.8"/>
          <circle cx="21" cy="21" r="15.5" fill="rgba(22,44,42,0.86)" stroke="rgba(232,204,136,0.65)" stroke-width="0.9"/>
        </svg>
        <span class="ico-host"><span class="gear-ico s24" style="${gPos(g.tile,24)}"></span></span>
      </span>`;
    }).join("");
  }

  function applySettleVisual() {
    const t = document.getElementById("settleTitle"), s = document.getElementById("settleSub"), st = document.getElementById("settleStamp"), tm = document.getElementById("settleTime");
    const btn = document.getElementById("btnSettle");
    if (state.settleWin) {
      t.textContent = "破卷证道"; t.className = "settle-calli win"; s.textContent = "镇卷仙灵已破 · 朱印题名出画";
      st.textContent = "证道"; tm.textContent = "22:18"; btn.textContent = "结算：破卷证道";
    } else {
      t.textContent = "神魂出画"; t.className = "settle-calli lose"; s.textContent = "清风托归 · 且再展卷悟道";
      st.textContent = "归元"; tm.textContent = "14:52"; btn.textContent = "结算：神魂出画";
    }
  }

  function renderAll() {
    document.getElementById("hudStonesTxt").textContent = state.stones.toLocaleString();
    renderHudGear("hudLoadout");
    renderHudGear("bossLoadout");
    renderUpgrade();
    renderBook();
    renderOffers();
    renderSettleSeals();
  }

  window.UI = {
    switchScreen, replayDecree, syncVolume, toggleOrbit, toggleShield,
    selectCard, rerollCards, flipBookPage, flipNextPage, flipPrevPage,
    setRecipeFilter, setAtlasFilter, upgrade, refine, evolve, sell,
    selectChestOffer, execReplace, execDirectEvo, salvageChest, buyMerchClick
  };

  function boot() {
    ANTIQUE.injectAntiqueTextures();
    initCarvedProps();
    new ResizeObserver(fitCanvas).observe(document.getElementById("viewport"));
    // Observe every scroll frame so cylinder handles ALWAYS match exact live scroll height!
    const scrollRo = new ResizeObserver(() => syncScrollHandles());
    document.querySelectorAll(".scroll-silk-frame").forEach(f => scrollRo.observe(f));
    fitCanvas();

    document.querySelectorAll(".studio-tab").forEach(b => b.addEventListener("click", () => switchScreen(b.dataset.screen)));
    document.getElementById("btnRealm").addEventListener("click", e => {
      state.realm = state.realm === "lake" ? "bridge" : "lake";
      const l = state.realm === "lake";
      e.target.textContent = "画境：" + (l ? "照花台" : "玉京云桥");
      document.getElementById("menuRealmSub").textContent = l ? "瑶池桃源・照花台" : "玉京・云桥";
      document.getElementById("menuCornerTag").textContent = l ? "卷一・瑶池桃源" : "卷二・玉京云桥";
      document.getElementById("tideMapTitle").textContent = l ? "瑶池・照花台" : "玉京・云桥";
      document.getElementById("settleRealm").textContent = l ? "瑶池桃源・照花台" : "玉京・云桥";
      updateBackdrop();
    });
    document.getElementById("btnSettle").addEventListener("click", () => {
      state.settleWin = !state.settleWin; applySettleVisual();
      if (state.screen !== "settle") switchScreen("settle");
    });
    document.getElementById("btnMask").addEventListener("click", e => {
      const m = document.getElementById("legacyMask"); m.classList.toggle("off");
      const on = !m.classList.contains("off"); e.target.classList.toggle("on", on);
      e.target.textContent = "柔化旧角标：" + (on ? "开" : "关");
      updateBackdrop();
    });
    window.addEventListener("keydown", e => {
      if (e.key === "Tab") { e.preventDefault(); switchScreen(state.screen === "forge" ? "hud" : "forge"); }
      else if (e.key === "Escape") { if (state.screen === "pause") switchScreen("hud"); else if (["hud","boss","forge"].includes(state.screen)) switchScreen(state.screen==="forge"?"hud":"pause"); }
      else if (state.screen === "upgrade") { if (["1","2","3"].includes(e.key)) selectCard(+e.key-1); if (e.key === "Enter") switchScreen("hud"); }
      else if (state.screen === "forge") { if (e.key === "ArrowRight") flipNextPage(); if (e.key === "ArrowLeft") flipPrevPage(); }
      else if (state.screen === "menu" && e.key === "Enter") switchScreen("hud");
      else if (state.screen === "settle" && (e.key === "Enter" || e.key.toLowerCase() === "r")) switchScreen("hud");
    });

    const qs = new URLSearchParams(location.search);
    if (qs.get("realm") === "bridge") document.getElementById("btnRealm").click();
    if (qs.get("settle") === "lose") { state.settleWin = false; }
    if (qs.get("page") && BOOK_ORDER.includes(qs.get("page"))) {
      state.bookPage = qs.get("page");
      document.querySelectorAll(".book-tab-wrap[data-bpage]").forEach(t => t.classList.toggle("active", t.dataset.bpage === state.bookPage));
    }
    if (qs.get("studio") === "0") {
      document.querySelector(".studio-bar").style.display = "none";
      document.querySelector(".studio-note").style.display = "none";
      document.querySelector(".stage-wrap").style.padding = "0";
      document.querySelector(".viewport-shell").style.width = "100vw";
      fitCanvas();
    }

    applySettleVisual();
    renderAll();
    updateBackdrop();
    if (qs.get("screen") && document.getElementById("scr-" + qs.get("screen"))) {
      switchScreen(qs.get("screen"));
    }
    document.fonts?.ready?.then(() => requestAnimationFrame(syncScrollHandles));
  }

  window.addEventListener("DOMContentLoaded", boot);
})();
