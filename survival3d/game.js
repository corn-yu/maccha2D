// もちタピたちの3Dサバイバル（サバイバル×ローグライク、三人称視点）
// おばけをけちらしてレベルアップ、ボスをたおして宝箱で強化（ヴァンパイアサバイバー風）。

// ===== ゲームの設定データ =====

// ボスが出てくる時間（秒）。さいごのボスをたおすとクリア
const BOSS_TIMES = [60, 120, 180, 240, 300];
// 遊べる広さ（原点からの半径）
const ARENA_RADIUS = 70;

// えらべるキャラ
const CHARACTERS = [
  { id: "mochi", name: "もちタピ", color: "#bcd4cf", maxHp: 140, speed: 6.0, weaponName: "もちんもちんコロコロ",
    desc: "HPが多い。まわりにもちもち衝撃波！",
    passive: "爆寝：止まっていると回復", skillName: "もちんもちんコロコロ大ばくはつ（Fでまわりをふっとばして回復）" },
  { id: "corn", name: "こーん", color: "#f3dd84", maxHp: 100, speed: 6.4, weaponName: "パーフェクトアタック",
    desc: "コーンを正確に連射。たまにクリティカル！",
    passive: "けいさん：クリティカルが出やすい", skillName: "パーフェクトけいさん（Fで6秒、ぜんぶクリティカル＆連射）" },
  { id: "hoshi", name: "ほし", color: "#ffd84a", maxHp: 100, speed: 6.8, weaponName: "ほしのまわり",
    desc: "星がまわりをぐるぐる回って守る。",
    passive: "ほしあつめ：ジェムを遠くから集めて経験値+10%", skillName: "ながれぼし（Fで星をふらせる）" },
  { id: "axolotl", name: "ウーパールーパー", color: "#ffb3c7", maxHp: 110, speed: 6.2, weaponName: "あわあわバブル",
    desc: "あわをばらまく。HPがじわじわ回復。",
    passive: "さいせい：やられても1回だけ復活", skillName: "いやしの水（Fで8秒、回復＆あわ2倍）" },
];

// えらべるステージ
const STAGES = [
  { id: "meadow", name: "もちもち草原", sky: 0xbfe6ff, ground: 0x9fd98a, enemy: 0x7d8cff, prop: "tree",
    desc: "のんびり明るい草原。" },
  { id: "desert", name: "さばくのオアシス", sky: 0xffe2b0, ground: 0xe8cf8f, enemy: 0xd9694f, prop: "cactus",
    desc: "あつい砂漠。サボテンがいっぱい。" },
  { id: "night", name: "ほしぞらの夜", sky: 0x14163a, ground: 0x2b2f66, enemy: 0xb86bff, prop: "crystal",
    desc: "夜の世界。光るクリスタルの原っぱ。" },
];

// ストーリー（はじまり・ボスのせりふ・おわり）
const STORY_INTRO = {
  mochi: ["ここは、もちもちが ねむる しずかな世界。", "ある夜、おばけの国から おばけたちが やってきて、世界の『ねむりの月』を うばっていった！", "もちタピ「ふあぁ…ねむい…でも、月がないと ぐっすり爆寝できない…！」", "もちタピは のそのそと 立ちあがった。"],
  corn: ["ここは、計算とパズルが だいすきな者たちが くらす世界。", "ある夜、おばけたちが『ねむりの月』を うばって 夜をめちゃくちゃにした！", "こーん「…計算では、ぼくが一番早く月に たどりつける。…行く。」", "はずかしがりやの こーんは、そっと こぶしをにぎった。"],
  hoshi: ["ほしは、夜空で いちばん さいしょに光る 小さな星。", "でも、おばけたちが『ねむりの月』を うばったせいで、空が まっくらに なってしまった！", "ほし「みんなの空を、ぼくが もういちど かがやかせる！」", "ほしは きらきら 光りながら 地上へ おりていった。"],
  axolotl: ["ウーパールーパーは、月あかりの池で のんびり くらしていた。", "ところが、おばけたちが『ねむりの月』を うばい、池の水まで ひえはじめた！", "ウーパー「ぼくの池を かえして！ にこにこ ぱしゃぱしゃ、がんばるよ！」", "ウーパーは ぴょこぴょこ 池から とびだした。"],
};
const BOSS_STORY = [
  { name: "ぷよ大王", line: "ぷよぷよぷよ…月は わたさんぞ！" },
  { name: "ちょろ将軍", line: "ちょろちょろ…おまえに ついてこれるかな！" },
  { name: "どっしり公爵", line: "どっしり…この先へは 行かせぬ。" },
  { name: "かげのヨルノ", line: "ふふふ…月は もうすぐ ぼくのもの…" },
  { name: "ねむりの王", line: "よくぞ ここまで来た。だが ねむりの月は わたさん！" },
];
const STORY_ENDING = {
  mochi: "ねむりの王が たおれ、月が空に もどった。もちタピは ほっとして、その場で ぐっすり爆寝…。ぱっちり いい夢を見たよ。（クリア！）",
  corn: "月が空に もどった。こーん「…計算どおり。」と つぶやいて、ちょっとだけ 笑った。（クリア！）",
  hoshi: "月が もどり、夜空に ほしぞらが かえってきた。ほしは いちばん高いところで、いつまでも かがやいた。（クリア！）",
  axolotl: "月が もどり、池が またキラキラ。ウーパーは ぷかぷか ういて、みんなと にっこり ぱしゃぱしゃ。（クリア！）",
};

// おばけの種類
const ENEMY_TYPES = [
  { name: "ぷよ", hp: 20, speed: 2.4, radius: 0.6, damage: 6, xp: 1, scale: 1.0 },
  { name: "ちょろ", hp: 12, speed: 4.2, radius: 0.45, damage: 5, xp: 1, scale: 0.75 },
  { name: "どっしり", hp: 90, speed: 1.6, radius: 1.1, damage: 12, xp: 5, scale: 1.8 },
];

// ===== ゲームの状態 =====
let scene, camera, renderer, clock;
let selectedCharacter = CHARACTERS[0];
let selectedStage = STAGES[0];
let state = "menu"; // menu / playing / levelup / paused / result
let player, enemies, bullets, gems, effects, stageObjects;
let elapsedTime, killCount, spawnTimer;
let enemyBullets, chests, bossCount, pendingUpgrades, currentBoss;
let bossDefeated = 0;
let bossFinalDefeated = false;
let cameraYaw = 0;
let bannerTimer = 0;
let propList = [];
let coins = 0;
let runCoins = 0;
let metaLevels = { hp: 0, attack: 0, speed: 0, xp: 0, regen: 0 };
const keys = {};

// ===== ゲームをまたぐ強化（はじめから強くなる） =====

// 強化の一覧（1レベルごとにきく量と、買うのに必要なコイン）
const META_UPGRADES = [
  { key: "hp", name: "もりもり体力", desc: "さいしょのHPが +10%ずつ", cost: 40, max: 10 },
  { key: "attack", name: "つよいこうげき", desc: "ダメージが +8%ずつ", cost: 60, max: 10 },
  { key: "speed", name: "かるい足", desc: "移動が +4%ずつ", cost: 50, max: 8 },
  { key: "xp", name: "おべんきょう", desc: "経験値が +8%ずつ", cost: 50, max: 10 },
  { key: "regen", name: "じわじわ回復", desc: "HP回復が +0.3/秒ずつ", cost: 70, max: 8 },
];

// コインと強化レベルをブラウザからよみこむ
function loadMeta() {
  try {
    const saved = JSON.parse(localStorage.getItem("mochitapi3d") || "{}");
    coins = saved.coins || 0;
    Object.assign(metaLevels, saved.levels || {});
  } catch (e) { /* 保存できなくても遊べる */ }
}

// コインと強化レベルをブラウザにほぞんする
function saveMeta() {
  try { localStorage.setItem("mochitapi3d", JSON.stringify({ coins: coins, levels: metaLevels })); } catch (e) { /* 何もしない */ }
}

// 強化を買うボタンの一覧を作る
function renderMeta() {
  document.getElementById("coinText").textContent = coins;
  const list = document.getElementById("metaList");
  list.innerHTML = "";
  META_UPGRADES.forEach(item => {
    const level = metaLevels[item.key];
    const price = item.cost * (level + 1);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = "<b>" + item.name + " Lv" + level + "/" + item.max + "</b>" + item.desc + "<br>" + (level >= item.max ? "MAX" : "🪙" + price);
    card.onclick = () => {
      if (level >= item.max || coins < price) return;
      coins -= price;
      metaLevels[item.key]++;
      saveMeta();
      renderMeta();
    };
    list.appendChild(card);
  });
}

// ===== 小さな道具 =====

// 配列からランダムに1つえらぶ
function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

// 2点の距離（地面の上だけ）を返す
function flatDistance(ax, az, bx, bz) {
  return Math.hypot(ax - bx, az - bz);
}

// 目の黒い点を作って返す
function makeEye(x, y, z, size) {
  const eye = new THREE.Mesh(new THREE.SphereGeometry(size, 8, 8), new THREE.MeshBasicMaterial({ color: 0x111111 }));
  eye.position.set(x, y, z);
  return eye;
}

// 色つきの球（つぶして使える）を作って返す
function makeBlob(color, sx, sy, sz) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(1, 20, 14), new THREE.MeshLambertMaterial({ color: color }));
  mesh.scale.set(sx, sy, sz);
  return mesh;
}

// ===== キャラのモデル（すべて +z 方向が正面） =====

// もちタピ：ミント色の平たいおもち
function buildMochi() {
  const group = new THREE.Group();
  const body = makeBlob(0xbcd4cf, 0.75, 0.42, 1.0);
  body.position.y = 0.45;
  group.add(body);
  const bump = makeBlob(0xc6dcd7, 0.5, 0.25, 0.6);
  bump.position.set(0, 0.8, -0.1);
  group.add(bump);
  group.add(makeEye(-0.25, 0.65, 0.85, 0.07));
  group.add(makeEye(0.25, 0.65, 0.85, 0.07));
  return group;
}

// こーん：白い足とクリーム色のたまご形
function buildCorn() {
  const group = new THREE.Group();
  const white = makeBlob(0xffffff, 0.45, 0.3, 0.45);
  white.position.y = 0.3;
  group.add(white);
  const yellow = makeBlob(0xf6e08a, 0.6, 0.75, 0.6);
  yellow.position.y = 0.95;
  group.add(yellow);
  const hands = makeBlob(0xf9eaa8, 0.2, 0.12, 0.12);
  hands.position.set(0, 0.8, 0.55);
  group.add(hands);
  group.add(makeEye(-0.2, 1.1, 0.55, 0.06));
  group.add(makeEye(0.2, 1.1, 0.55, 0.06));
  return group;
}

// ほし：5つのとがりの星
function buildHoshi() {
  const group = new THREE.Group();
  const shape = new THREE.Shape();
  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? 0.8 : 0.38;
    const angle = Math.PI / 2 + (i * Math.PI) / 5;
    const px = Math.cos(angle) * radius;
    const py = Math.sin(angle) * radius;
    if (i === 0) shape.moveTo(px, py); else shape.lineTo(px, py);
  }
  shape.closePath();
  const geometry = new THREE.ExtrudeGeometry(shape, { depth: 0.35, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 2 });
  geometry.translate(0, 0, -0.17);
  const star = new THREE.Mesh(geometry, new THREE.MeshLambertMaterial({ color: 0xffd84a, emissive: 0x553a00 }));
  star.position.y = 1.0;
  group.add(star);
  group.add(makeEye(-0.14, 1.0, 0.27, 0.05));
  group.add(makeEye(0.14, 1.0, 0.27, 0.05));
  return group;
}

// ウーパールーパー：ピンクの体とえらのかざり
function buildAxolotl() {
  const group = new THREE.Group();
  const body = makeBlob(0xffb3c7, 0.45, 0.35, 0.8);
  body.position.y = 0.5;
  group.add(body);
  const head = makeBlob(0xffc2d2, 0.5, 0.38, 0.4);
  head.position.set(0, 0.6, 0.7);
  group.add(head);
  for (let side = -1; side <= 1; side += 2) {
    for (let i = 0; i < 3; i++) {
      const gill = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.4, 6), new THREE.MeshLambertMaterial({ color: 0xff7a9c }));
      gill.position.set(side * 0.55, 0.75 + i * 0.12, 0.65);
      gill.rotation.z = side * (-1.2 + i * 0.3);
      group.add(gill);
    }
    const foot = makeBlob(0xff9db6, 0.12, 0.1, 0.18);
    foot.position.set(side * 0.35, 0.12, side > 0 ? 0.4 : -0.3);
    group.add(foot);
  }
  const tail = makeBlob(0xff9db6, 0.12, 0.25, 0.55);
  tail.position.set(0, 0.45, -0.95);
  group.add(tail);
  group.add(makeEye(-0.2, 0.75, 1.02, 0.05));
  group.add(makeEye(0.2, 0.75, 1.02, 0.05));
  return group;
}

// キャラの id から見た目のモデルを作って返す
function buildCharacterModel(characterId) {
  if (characterId === "mochi") return buildMochi();
  if (characterId === "corn") return buildCorn();
  if (characterId === "hoshi") return buildHoshi();
  return buildAxolotl();
}

// おばけのモデルを作って返す（色はステージで変わる）
function buildEnemyModel(type, color) {
  const group = new THREE.Group();
  const material = new THREE.MeshLambertMaterial({ color: color });
  const body = new THREE.Mesh(new THREE.SphereGeometry(1, 16, 12), material);
  body.scale.set(0.8, 0.9, 0.8);
  body.position.y = 0.9;
  group.add(body);
  const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.8, 0.9, 0.5, 14), material);
  skirt.position.y = 0.35;
  group.add(skirt);
  group.add(makeEye(-0.3, 1.05, 0.7, 0.12));
  group.add(makeEye(0.3, 1.05, 0.7, 0.12));
  group.scale.setScalar(type.scale * 0.8);
  group.userData.material = material;
  group.userData.baseColor = color;
  return group;
}

// ===== ステージを作る =====

// ステージ用の置物（木・サボテン・クリスタル）を1つ作って返す
function buildProp(kind) {
  const group = new THREE.Group();
  if (kind === "tree") {
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.4, 2, 8), new THREE.MeshLambertMaterial({ color: 0x8a5a33 }));
    trunk.position.y = 1;
    group.add(trunk);
    const leaves = makeBlob(0x4fa34f, 1.6, 1.4, 1.6);
    leaves.position.y = 3;
    group.add(leaves);
  } else if (kind === "cactus") {
    const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 0.4, 3, 8), new THREE.MeshLambertMaterial({ color: 0x4f9a56 }));
    stem.position.y = 1.5;
    group.add(stem);
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.25, 1.2, 8), new THREE.MeshLambertMaterial({ color: 0x4f9a56 }));
    arm.position.set(0.7, 1.8, 0);
    group.add(arm);
  } else {
    const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(1, 0), new THREE.MeshLambertMaterial({ color: 0x8fd6ff, emissive: 0x2a5a8a }));
    crystal.scale.set(0.8, 2, 0.8);
    crystal.position.y = 2;
    group.add(crystal);
  }
  return group;
}

// 今のステージをシーンに作る（地面・空・置物）
function buildStage(stage) {
  stageObjects = new THREE.Group();
  propList = [];
  scene.add(stageObjects);
  scene.background = new THREE.Color(stage.sky);
  scene.fog = new THREE.Fog(stage.sky, 25, 80);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(ARENA_RADIUS + 20, 48), new THREE.MeshLambertMaterial({ color: stage.ground }));
  ground.rotation.x = -Math.PI / 2;
  stageObjects.add(ground);
  for (let i = 0; i < 70; i++) {
    const angle = Math.random() * Math.PI * 2;
    const distance = 8 + Math.random() * (ARENA_RADIUS + 10);
    const prop = buildProp(stage.prop);
    prop.position.set(Math.cos(angle) * distance, 0, Math.sin(angle) * distance);
    prop.rotation.y = Math.random() * 6;
    prop.scale.setScalar(0.8 + Math.random() * 0.7);
    stageObjects.add(prop);
    propList.push(prop);
  }
}

// ===== ゲームを始める・おわる =====

// 前のゲームで出したものを全部かたづける
function clearWorld() {
  if (stageObjects) scene.remove(stageObjects);
  [player && player.model, ...(enemies || []).map(e => e.model), ...(bullets || []).map(b => b.mesh), ...(gems || []).map(g => g.mesh), ...(effects || []).map(f => f.mesh), ...(enemyBullets || []).map(b => b.mesh), ...(chests || []).map(c => c.mesh)]
    .forEach(obj => { if (obj) scene.remove(obj); });
}

// えらんだキャラとステージでゲームを始める
function startGame() {
  clearWorld();
  buildStage(selectedStage);
  const model = buildCharacterModel(selectedCharacter.id);
  scene.add(model);
  // はじめの強化（コインで買ったもの）をまぜて、プレイヤーの状態を作る
  player = {
    model: model, x: 0, z: 0, facing: 0,
    hp: selectedCharacter.maxHp, maxHp: selectedCharacter.maxHp, speed: selectedCharacter.speed,
    level: 1, xp: 0, xpNeeded: 5,
    attack: 1, cooldownScale: 1, pickupRange: selectedCharacter.id === "hoshi" ? 4.5 : 3, regen: selectedCharacter.id === "axolotl" ? 1.0 : 0,
    weaponLevel: 1, weaponTimer: 0.5, orbitAngle: 0, hitInvincible: 0,
    dashTimer: 0, dashCooldown: 0, dashDirX: 0, dashDirZ: 0,
    skillCooldown: 0, buffTimer: 0, restTime: 0, reviveLeft: selectedCharacter.id === "axolotl" ? 1 : 0, xpBonus: selectedCharacter.id === "hoshi" ? 1.1 : 1,
  };
  player.maxHp = Math.round(player.maxHp * (1 + 0.1 * metaLevels.hp));
  player.hp = player.maxHp;
  player.attack *= 1 + 0.08 * metaLevels.attack;
  player.speed *= 1 + 0.04 * metaLevels.speed;
  player.xpBonus *= 1 + 0.08 * metaLevels.xp;
  player.regen += 0.3 * metaLevels.regen;
  enemies = []; bullets = []; gems = []; effects = [];
  runCoins = 0; bossDefeated = 0; bossFinalDefeated = false; enemyBullets = []; chests = []; bossCount = 0; pendingUpgrades = 0; currentBoss = null;
  elapsedTime = 0; killCount = 0; spawnTimer = 1;
  cameraYaw = 0;
  bannerTimer = 0;
  hideAll();
  document.getElementById("hud").classList.remove("hidden");
  state = "playing";
  requestLock();
}

// 結果の画面を出す（勝ったか負けたか）
function showResult(won) {
  state = "result";
  // コインをもらう（たおした数・ボス・クリアでふえる）
  const earned = runCoins + bossDefeated * 50 + (won ? 200 : 0);
  coins += earned;
  saveMeta();
  if (document.pointerLockElement) document.exitPointerLock();
  hideAll();
  document.getElementById("hud").classList.add("hidden");
  document.getElementById("resultTitle").textContent = won ? "クリア！おめでとう！" : "やられちゃった…";
  document.getElementById("resultText").textContent =
    "🪙" + earned + " 枚ゲット！ " + selectedCharacter.name + " で " + formatTime(elapsedTime) + " 生きのびて、ボスを " + bossDefeated + " 体、おばけを " + killCount + " 体たおしたよ！（Lv" + player.level + "）";
  if (won) document.getElementById("resultText").textContent = STORY_ENDING[selectedCharacter.id] + "　" + document.getElementById("resultText").textContent;
  document.getElementById("result").classList.remove("hidden");
}

// 画面の上に出ているパネルを全部閉じる
function hideAll() {
  ["menu", "levelUp", "pause", "result", "story"].forEach(id => document.getElementById(id).classList.add("hidden"));
}

// 秒を「分:秒」の文字にして返す
function formatTime(seconds) {
  const total = Math.max(0, Math.floor(seconds));
  return Math.floor(total / 60) + ":" + String(total % 60).padStart(2, "0");
}

// マウスで視点を動かせるようにする
function requestLock() {
  const canvas = renderer.domElement;
  if (canvas.requestPointerLock) {
    try { const result = canvas.requestPointerLock(); if (result && result.catch) result.catch(() => {}); } catch (e) { /* 失敗してもキーボードで遊べる */ }
  }
}

// ===== ボスと宝箱 =====

// ボスを1体出す（回を重ねるほど強い）
function spawnBoss(index) {
  const type = { name: "ボス", hp: 500 * (1 + index * 1.1), speed: 2.3 + index * 0.15, radius: 1.8, damage: 18, xp: 20, scale: 3.4, isBoss: true, isFinal: index === BOSS_TIMES.length - 1 };
  const angle = Math.random() * Math.PI * 2;
  const x = player.x + Math.cos(angle) * 24;
  const z = player.z + Math.sin(angle) * 24;
  const model = buildEnemyModel(type, 0xff4d6d);
  // ボスにはツノをつける
  for (let side = -1; side <= 1; side += 2) {
    const horn = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.7, 8), new THREE.MeshLambertMaterial({ color: 0xffe9a8 }));
    horn.position.set(side * 0.5, 1.8, 0);
    horn.rotation.z = -side * 0.4;
    model.add(horn);
  }
  model.position.set(x, 0, z);
  scene.add(model);
  const boss = { type: type, model: model, x: x, z: z, hp: type.hp, maxHp: type.hp, hitFlash: 0, orbitCooldown: 0, knockX: 0, knockZ: 0, shotTimer: 3 };
  enemies.push(boss);
  currentBoss = boss;
  showBanner(BOSS_STORY[index].name + "「" + BOSS_STORY[index].line + "」", 4);
  document.getElementById("bossName").textContent = BOSS_STORY[index].name;
  document.getElementById("bossBar").classList.remove("hidden");
}

// 時間になったら、つぎのボスを出す
function updateBossSchedule() {
  if (bossCount < BOSS_TIMES.length && elapsedTime >= BOSS_TIMES[bossCount]) {
    spawnBoss(bossCount);
    bossCount++;
  }
}

// ボスが輪になった弾をうつ
function updateBossShots(dt) {
  if (!currentBoss || currentBoss.dead) return;
  currentBoss.shotTimer -= dt;
  if (currentBoss.shotTimer > 0) return;
  currentBoss.shotTimer = Math.max(1.6, 3.2 - bossCount * 0.3);
  const count = 8 + bossCount * 2;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2 + elapsedTime;
    const mesh = new THREE.Mesh(new THREE.SphereGeometry(0.35, 8, 8), new THREE.MeshBasicMaterial({ color: 0xff3355 }));
    scene.add(mesh);
    enemyBullets.push({ mesh: mesh, x: currentBoss.x, z: currentBoss.z, vx: Math.cos(angle) * 8, vz: Math.sin(angle) * 8, life: 4 });
  }
}

// ボスの弾を進めて、当たったらプレイヤーにダメージ
function updateEnemyBullets(dt) {
  enemyBullets.forEach(bullet => {
    bullet.x += bullet.vx * dt;
    bullet.z += bullet.vz * dt;
    bullet.life -= dt;
    bullet.mesh.position.set(bullet.x, 0.9, bullet.z);
    if (flatDistance(bullet.x, bullet.z, player.x, player.z) < 0.8) { damagePlayer(8 + bossCount * 2); bullet.life = 0; }
  });
  enemyBullets = enemyBullets.filter(bullet => {
    if (bullet.life <= 0) scene.remove(bullet.mesh);
    return bullet.life > 0;
  });
}

// 宝箱を落とす
function dropChest(x, z) {
  const group = new THREE.Group();
  const box = new THREE.Mesh(new THREE.BoxGeometry(1.2, 0.8, 0.8), new THREE.MeshLambertMaterial({ color: 0xb5772e }));
  box.position.y = 0.4;
  group.add(box);
  const lid = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.3, 0.85), new THREE.MeshLambertMaterial({ color: 0xffd24d, emissive: 0x553d00 }));
  lid.position.y = 0.95;
  group.add(lid);
  group.position.set(x, 0, z);
  scene.add(group);
  chests.push({ mesh: group, x: x, z: z });
}

// 宝箱にふれたら開けて、強化を3回えらべる
function updateChests(dt) {
  chests.forEach(chest => {
    chest.mesh.rotation.y += dt * 1.5;
    if (flatDistance(chest.x, chest.z, player.x, player.z) < 1.6) chest.opened = true;
  });
  chests = chests.filter(chest => {
    if (chest.opened) { scene.remove(chest.mesh); pendingUpgrades += 3; runCoins += 30 + bossDefeated * 10; }
    return !chest.opened;
  });
  if (pendingUpgrades > 0 && state === "playing") { pendingUpgrades--; openLevelUp(true); }
}

// ボスのHPバーを更新する
function updateBossBar() {
  const bar = document.getElementById("bossBar");
  if (!currentBoss || currentBoss.dead) { bar.classList.add("hidden"); return; }
  document.getElementById("bossFill").style.width = Math.max(0, currentBoss.hp / currentBoss.maxHp * 100) + "%";
}

// ===== おばけの出現 =====

// 時間にあわせておばけを1体出す
function spawnEnemy() {
  const roll = Math.random();
  let type = ENEMY_TYPES[0];
  if (elapsedTime > 20 && roll < 0.3) type = ENEMY_TYPES[1];
  if (elapsedTime > 60 && roll > 0.9) type = ENEMY_TYPES[2];
  if (elapsedTime > 150 && roll > 0.8) type = ENEMY_TYPES[2];
  const angle = Math.random() * Math.PI * 2;
  const x = player.x + Math.cos(angle) * 28;
  const z = player.z + Math.sin(angle) * 28;
  const model = buildEnemyModel(type, selectedStage.enemy);
  model.position.set(x, 0, z);
  scene.add(model);
  const hpScale = 1 + elapsedTime / 80;
  enemies.push({ type: type, model: model, x: x, z: z, hp: type.hp * hpScale, hitFlash: 0, orbitCooldown: 0, knockX: 0, knockZ: 0 });
}

// 時間が進むほど多く出す
function updateSpawning(dt) {
  spawnTimer -= dt;
  if (spawnTimer > 0) return;
  const interval = Math.max(0.12, 1.0 - elapsedTime / 360);
  spawnTimer = interval;
  const burst = 1 + Math.floor(elapsedTime / 90);
  for (let i = 0; i < burst && enemies.length < 160; i++) spawnEnemy();
}

// ===== ダメージ・経験値 =====

// おばけにダメージをあたえる（たおしたらジェムを落とす）
function damageEnemy(enemy, amount, knockPower, fromX, fromZ) {
  enemy.hp -= amount;
  enemy.hitFlash = 0.12;
  const dx = enemy.x - fromX;
  const dz = enemy.z - fromZ;
  const length = Math.hypot(dx, dz) || 1;
  enemy.knockX = (dx / length) * knockPower;
  enemy.knockZ = (dz / length) * knockPower;
  if (enemy.hp <= 0 && !enemy.dead) {
    enemy.dead = true;
    killCount++;
    dropGem(enemy.x, enemy.z, enemy.type.xp);
    if (Math.random() < 0.12 + enemy.type.xp * 0.03) dropCoin(enemy.x + 0.5, enemy.z, enemy.type.xp > 1 ? 5 : 1);
    if (enemy.type.isBoss) {
      bossDefeated++;
      dropChest(enemy.x, enemy.z);
      if (enemy.type.isFinal) bossFinalDefeated = true;
    }
  }
}

// コインを落とす（拾うと、ゲーム後にもらえるコインがふえる）
function dropCoin(x, z, amount) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 14), new THREE.MeshBasicMaterial({ color: 0xffc400 }));
  mesh.rotation.x = Math.PI / 2;
  mesh.position.set(x, 0.5, z);
  scene.add(mesh);
  gems.push({ mesh: mesh, x: x, z: z, value: amount, isCoin: true });
}

// 経験値ジェムを落とす
function dropGem(x, z, value) {
  const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(value > 1 ? 0.4 : 0.25, 0), new THREE.MeshBasicMaterial({ color: value > 1 ? 0xff9bf0 : 0x7dffb2 }));
  mesh.position.set(x, 0.5, z);
  scene.add(mesh);
  gems.push({ mesh: mesh, x: x, z: z, value: value });
}

// ジェムを拾って経験値をふやす（たまったらレベルアップ）
function gainXp(value) {
  player.xp += value * player.xpBonus;
  if (player.xp >= player.xpNeeded) {
    player.xp -= player.xpNeeded;
    player.level++;
    player.xpNeeded = Math.floor(player.xpNeeded * 1.35 + 3);
    openLevelUp();
  }
}

// プレイヤーにダメージ（少しの間は無敵）
function damagePlayer(amount) {
  if (player.hitInvincible > 0 || player.dashTimer > 0) return;
  player.hp -= amount;
  player.hitInvincible = 0.6;
  if (player.hp <= 0 && player.reviveLeft > 0) {
    // ウーパーのさいせい：1回だけ復活
    player.reviveLeft--;
    player.hp = player.maxHp * 0.5;
    player.hitInvincible = 2;
    showBanner("ウーパー「さいせい！ まだまだいくよ！」", 3);
  } else if (player.hp <= 0) {
    player.hp = 0;
    showResult(false);
  }
}

// ===== レベルアップの強化 =====

// えらべる強化の一覧（すべて「やる」と player を直接かえる）
const UPGRADES = [
  { name: "ぶきレベルアップ", desc: "キャラのわざが強くなる", can: p => p.weaponLevel < 8, apply: p => { p.weaponLevel++; } },
  { name: "こうげき力 +25%", desc: "ダメージがふえる", can: () => true, apply: p => { p.attack *= 1.25; } },
  { name: "はやうち +15%", desc: "わざの間隔がみじかくなる", can: () => true, apply: p => { p.cooldownScale *= 0.85; } },
  { name: "あしがはやい +12%", desc: "移動がはやくなる", can: () => true, apply: p => { p.speed *= 1.12; } },
  { name: "元気もりもり", desc: "さいだいHP+30 ＆ 全回復", can: () => true, apply: p => { p.maxHp += 30; p.hp = p.maxHp; } },
  { name: "ひろいやすい", desc: "ジェムを遠くから集める", can: () => true, apply: p => { p.pickupRange *= 1.5; } },
  { name: "じわじわ回復", desc: "HPが少しずつ回復する", can: () => true, apply: p => { p.regen += 0.6; } },
];

// 強化を3つえらんで、えらぶ画面を出す
function openLevelUp(fromChest) {
  state = "levelup";
  document.getElementById("levelUpTitle").textContent = fromChest ? "宝箱ゲット！" : "レベルアップ！";
  if (document.pointerLockElement) document.exitPointerLock();
  const choices = UPGRADES.filter(u => u.can(player));
  const picked = [];
  // ぶきレベルアップは出やすくする
  if (choices[0] === UPGRADES[0] && Math.random() < 0.7) picked.push(UPGRADES[0]);
  while (picked.length < 3 && picked.length < choices.length) {
    const candidate = pickRandom(choices);
    if (!picked.includes(candidate)) picked.push(candidate);
  }
  const list = document.getElementById("upgradeList");
  list.innerHTML = "";
  picked.forEach((upgrade, index) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = "<b>" + (index + 1) + ". " + upgrade.name + "</b>" + upgrade.desc;
    card.onclick = () => chooseUpgrade(upgrade);
    list.appendChild(card);
  });
  list._picked = picked;
  document.getElementById("levelUp").classList.remove("hidden");
}

// 強化をえらんでゲームにもどる
function chooseUpgrade(upgrade) {
  upgrade.apply(player);
  document.getElementById("levelUp").classList.add("hidden");
  state = "playing";
  // 宝箱でまだえらぶ分があれば、つづけて出す
  if (pendingUpgrades > 0) { pendingUpgrades--; openLevelUp(true); return; }
  requestLock();
}

// ===== キャラのわざ =====

// いちばん近いおばけを返す（いなければ null）
function findNearestEnemy() {
  let best = null;
  let bestDistance = 40;
  enemies.forEach(enemy => {
    const distance = flatDistance(enemy.x, enemy.z, player.x, player.z);
    if (distance < bestDistance) { bestDistance = distance; best = enemy; }
  });
  return best;
}

// 弾をひとつ出す
function fireBullet(dirX, dirZ, speed, damage, radius, pierce, color, life) {
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(radius, 10, 8), new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.9 }));
  mesh.position.set(player.x, 0.9, player.z);
  scene.add(mesh);
  bullets.push({ mesh: mesh, x: player.x, z: player.z, vx: dirX * speed, vz: dirZ * speed, damage: damage, radius: radius, pierce: pierce, life: life, hitList: [] });
}

// 広がる輪のエフェクトを出す
function spawnRing(radius, color, x, z) {
  const mesh = new THREE.Mesh(new THREE.RingGeometry(0.85, 1, 40), new THREE.MeshBasicMaterial({ color: color, transparent: true, opacity: 0.8, side: THREE.DoubleSide }));
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(x, 0.15, z);
  scene.add(mesh);
  effects.push({ mesh: mesh, life: 0.4, maxLife: 0.4, targetScale: radius });
}

// キャラごとのわざを、時間がたつたびに使う
function updateWeapon(dt) {
  const level = player.weaponLevel;
  const id = selectedCharacter.id;
  player.weaponTimer -= dt;

  // ほし：星がまわりをまわる（弾は出さない）
  if (id === "hoshi") {
    player.orbitAngle += dt * (2.6 + level * 0.15);
    updateOrbitStars(dt);
    return;
  }
  if (player.weaponTimer > 0) return;

  if (id === "mochi") {
    // もちタピ：まわりにもちもち衝撃波
    const radius = 3.2 + level * 0.5;
    const damage = (14 + level * 5) * player.attack;
    spawnRing(radius, 0xbff5e6, player.x, player.z);
    enemies.forEach(enemy => {
      if (flatDistance(enemy.x, enemy.z, player.x, player.z) < radius + enemy.type.radius) damageEnemy(enemy, damage, 7, player.x, player.z);
    });
    player.weaponTimer = Math.max(0.5, 1.6 - level * 0.08) * player.cooldownScale;
  } else if (id === "corn") {
    // こーん：近いおばけにコーンを連射（たまにクリティカル）
    const target = findNearestEnemy();
    if (!target) { player.weaponTimer = 0.1; return; }
    const shots = 1 + Math.floor(level / 2);
    for (let i = 0; i < shots; i++) {
      const angle = Math.atan2(target.z - player.z, target.x - player.x) + (i - (shots - 1) / 2) * 0.18;
      const critical = player.buffTimer > 0 || Math.random() < 0.25 + level * 0.02;
      const damage = (12 + level * 3) * player.attack * (critical ? 2.5 : 1);
      fireBullet(Math.cos(angle), Math.sin(angle), 20, damage, critical ? 0.35 : 0.22, level >= 4 ? 2 : 1, critical ? 0xffffff : 0xffe14d, 1.4);
    }
    player.weaponTimer = Math.max(0.2, 0.7 - level * 0.04) * player.cooldownScale * (player.buffTimer > 0 ? 0.4 : 1);
  } else {
    // ウーパー：あわをばらまく
    const target = findNearestEnemy();
    const baseAngle = target ? Math.atan2(target.z - player.z, target.x - player.x) : Math.random() * Math.PI * 2;
    const count = (2 + Math.floor(level / 2)) * (player.buffTimer > 0 ? 2 : 1);
    for (let i = 0; i < count; i++) {
      const angle = baseAngle + (i - (count - 1) / 2) * 0.35;
      fireBullet(Math.cos(angle), Math.sin(angle), 9, (9 + level * 3) * player.attack, 0.55, 3, 0x9fe8ff, 2.2);
    }
    player.weaponTimer = Math.max(0.35, 1.0 - level * 0.06) * player.cooldownScale;
  }
}

// ほしの星のマスを用意して動かし、おばけに当てる
function updateOrbitStars(dt) {
  const count = 2 + player.weaponLevel;
  if (!player.orbitMeshes) player.orbitMeshes = [];
  // 数がたりなければ星を足す
  while (player.orbitMeshes.length < count) {
    const mesh = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 0), new THREE.MeshBasicMaterial({ color: 0xfff08a }));
    scene.add(mesh);
    player.orbitMeshes.push(mesh);
  }
  const radius = 3.4 + player.weaponLevel * 0.15;
  player.orbitMeshes.forEach((mesh, index) => {
    const angle = player.orbitAngle + (index / count) * Math.PI * 2;
    const sx = player.x + Math.cos(angle) * radius;
    const sz = player.z + Math.sin(angle) * radius;
    mesh.position.set(sx, 0.9, sz);
    mesh.rotation.y += dt * 5;
    // 星に当たったおばけにダメージ
    enemies.forEach(enemy => {
      enemy.orbitCooldown -= dt / count;
      if (enemy.orbitCooldown <= 0 && flatDistance(enemy.x, enemy.z, sx, sz) < enemy.type.radius + 0.6) {
        damageEnemy(enemy, (10 + player.weaponLevel * 3) * player.attack, 5, player.x, player.z);
        enemy.orbitCooldown = 0.35;
      }
    });
  });
}

// ===== 固有能力 =====

// Fキーのとくぎ：キャラごとにちがう大技を使う
function useSkill() {
  const id = selectedCharacter.id;
  player.skillCooldown = 20;
  if (id === "mochi") {
    // もちタピ：大ばくはつで、まわりをふっとばして回復
    spawnRing(10, 0xbff5e6, player.x, player.z);
    enemies.forEach(enemy => {
      if (flatDistance(enemy.x, enemy.z, player.x, player.z) < 10) damageEnemy(enemy, 80 * player.attack, 16, player.x, player.z);
    });
    player.hp = Math.min(player.maxHp, player.hp + player.maxHp * 0.25);
    showBanner("もちんもちんコロコロ大ばくはつ！", 1.5);
  } else if (id === "corn") {
    player.buffTimer = 6;
    showBanner("パーフェクトけいさん！", 1.5);
  } else if (id === "hoshi") {
    // ほし：近くのおばけに星をふらせる
    const targets = enemies.filter(enemy => flatDistance(enemy.x, enemy.z, player.x, player.z) < 28).slice(0, 14);
    targets.forEach(enemy => {
      spawnRing(2.5, 0xfff08a, enemy.x, enemy.z);
      damageEnemy(enemy, 70 * player.attack, 6, enemy.x, enemy.z + 0.1);
    });
    showBanner("ながれぼし！", 1.5);
  } else {
    player.buffTimer = 8;
    showBanner("いやしの水！", 1.5);
  }
}

// ひとこと表示（ボスのせりふなど）を出す
function showBanner(text, seconds) {
  const banner = document.getElementById("banner");
  banner.textContent = text;
  banner.classList.remove("hidden");
  bannerTimer = seconds;
}

// 固有能力の時間を進める（クールダウン・バフ・もちタピの爆寝）
function updateAbilities(dt, isMoving) {
  player.skillCooldown -= dt;
  player.buffTimer -= dt;
  if (keys["KeyF"] && player.skillCooldown <= 0) useSkill();
  if (selectedCharacter.id === "axolotl" && player.buffTimer > 0) player.hp = Math.min(player.maxHp, player.hp + 6 * dt);
  if (selectedCharacter.id === "mochi") {
    player.restTime = isMoving ? 0 : player.restTime + dt;
    if (player.restTime > 1.2) player.hp = Math.min(player.maxHp, player.hp + 4 * dt);
  }
  bannerTimer -= dt;
  if (bannerTimer <= 0) document.getElementById("banner").classList.add("hidden");
}

// ===== 毎フレームの更新 =====

// キー入力から移動の向きを出して、プレイヤーを動かす
function updatePlayer(dt) {
  const forwardX = -Math.sin(cameraYaw);
  const forwardZ = -Math.cos(cameraYaw);
  const rightX = Math.cos(cameraYaw);
  const rightZ = -Math.sin(cameraYaw);
  let inputX = 0;
  let inputZ = 0;
  if (keys["KeyW"] || keys["ArrowUp"]) { inputX += forwardX; inputZ += forwardZ; }
  if (keys["KeyS"] || keys["ArrowDown"]) { inputX -= forwardX; inputZ -= forwardZ; }
  if (keys["KeyD"] || keys["ArrowRight"]) { inputX += rightX; inputZ += rightZ; }
  if (keys["KeyA"] || keys["ArrowLeft"]) { inputX -= rightX; inputZ -= rightZ; }
  const length = Math.hypot(inputX, inputZ);
  if (length > 0) { inputX /= length; inputZ /= length; }

  // ダッシュ（スペース）：少しのあいだ速くて無敵
  player.dashCooldown -= dt;
  if (keys["Space"] && player.dashCooldown <= 0) {
    player.dashTimer = 0.25;
    player.dashCooldown = 2.0;
    player.dashDirX = length > 0 ? inputX : Math.sin(player.facing);
    player.dashDirZ = length > 0 ? inputZ : Math.cos(player.facing);
  }
  if (player.dashTimer > 0) {
    player.dashTimer -= dt;
    player.x += player.dashDirX * 20 * dt;
    player.z += player.dashDirZ * 20 * dt;
  } else {
    player.x += inputX * player.speed * dt;
    player.z += inputZ * player.speed * dt;
  }
  if (length > 0) player.facing = Math.atan2(inputX, inputZ);
  updateAbilities(dt, length > 0 || player.dashTimer > 0);

  // 遊べる範囲の外に出ないようにする
  const fromCenter = Math.hypot(player.x, player.z);
  if (fromCenter > ARENA_RADIUS) { player.x *= ARENA_RADIUS / fromCenter; player.z *= ARENA_RADIUS / fromCenter; }

  // 見た目に反映（歩くとぴょこぴょこ、ダッシュ中はコロコロ）
  player.model.position.set(player.x, Math.abs(Math.sin(elapsedTime * 10)) * (length > 0 ? 0.12 : 0), player.z);
  let turn = player.facing - player.model.rotation.y;
  turn = Math.atan2(Math.sin(turn), Math.cos(turn));
  player.model.rotation.y += turn * Math.min(1, dt * 12);
  player.model.rotation.x = player.dashTimer > 0 ? player.dashTimer * 25 : 0;

  // 無敵のあいだはチカチカ、HPのじわじわ回復
  player.hitInvincible -= dt;
  player.model.visible = player.hitInvincible <= 0 || Math.floor(elapsedTime * 20) % 2 === 0;
  player.hp = Math.min(player.maxHp, player.hp + player.regen * dt);
}

// おばけをプレイヤーに向かって動かし、ふれたらダメージ
function updateEnemies(dt) {
  enemies.forEach(enemy => {
    const dx = player.x - enemy.x;
    const dz = player.z - enemy.z;
    const distance = Math.hypot(dx, dz) || 1;
    const speed = enemy.type.speed * (1 + elapsedTime / 400);
    enemy.x += (dx / distance) * speed * dt + enemy.knockX * dt;
    enemy.z += (dz / distance) * speed * dt + enemy.knockZ * dt;
    enemy.knockX *= Math.max(0, 1 - dt * 8);
    enemy.knockZ *= Math.max(0, 1 - dt * 8);
    const bob = Math.sin(elapsedTime * 6 + enemy.x) * 0.1;
    enemy.model.position.set(enemy.x, bob, enemy.z);
    enemy.model.rotation.y = Math.atan2(dx, dz);
    // 当たったときは白く光らせる
    enemy.hitFlash -= dt;
    const material = enemy.model.userData.material;
    material.color.setHex(enemy.hitFlash > 0 ? 0xffffff : enemy.model.userData.baseColor);
    if (distance < enemy.type.radius * enemy.type.scale + 0.5) damagePlayer(enemy.type.damage);
  });
  // たおしたおばけをシーンから消す
  enemies = enemies.filter(enemy => {
    if (enemy.dead) scene.remove(enemy.model);
    return !enemy.dead;
  });
}

// 弾を進めて、おばけに当てる
function updateBullets(dt) {
  bullets.forEach(bullet => {
    bullet.x += bullet.vx * dt;
    bullet.z += bullet.vz * dt;
    bullet.life -= dt;
    bullet.mesh.position.set(bullet.x, 0.9, bullet.z);
    enemies.forEach(enemy => {
      if (bullet.life <= 0 || bullet.hitList.includes(enemy)) return;
      if (flatDistance(enemy.x, enemy.z, bullet.x, bullet.z) < enemy.type.radius * enemy.type.scale + bullet.radius) {
        bullet.hitList.push(enemy);
        damageEnemy(enemy, bullet.damage, 4, bullet.x - bullet.vx, bullet.z - bullet.vz);
        bullet.pierce--;
        if (bullet.pierce <= 0) bullet.life = 0;
      }
    });
  });
  bullets = bullets.filter(bullet => {
    if (bullet.life <= 0) scene.remove(bullet.mesh);
    return bullet.life > 0;
  });
}

// ジェムを引きよせて拾う
function updateGems(dt) {
  gems.forEach(gem => {
    const distance = flatDistance(gem.x, gem.z, player.x, player.z);
    if (distance < player.pickupRange) {
      const pull = 14 * dt / Math.max(distance, 0.3);
      gem.x += (player.x - gem.x) * pull;
      gem.z += (player.z - gem.z) * pull;
    }
    gem.mesh.position.set(gem.x, 0.5 + Math.sin(elapsedTime * 4 + gem.x) * 0.1, gem.z);
    gem.mesh.rotation.y += dt * 3;
    if (distance < 0.8) { gem.taken = true; }
  });
  gems = gems.filter(gem => {
    if (gem.taken) { scene.remove(gem.mesh); if (gem.isCoin) runCoins += gem.value; else gainXp(gem.value); }
    return !gem.taken;
  });
}

// 広がる輪のエフェクトを進める
function updateEffects(dt) {
  effects.forEach(effect => {
    effect.life -= dt;
    const progress = 1 - effect.life / effect.maxLife;
    effect.mesh.scale.setScalar(Math.max(0.1, effect.targetScale * progress));
    effect.mesh.material.opacity = 0.8 * (1 - progress);
  });
  effects = effects.filter(effect => {
    if (effect.life <= 0) scene.remove(effect.mesh);
    return effect.life > 0;
  });
}

// カメラをキャラの右上うしろに置く（三人称）
function updateCamera() {
  const forwardX = -Math.sin(cameraYaw);
  const forwardZ = -Math.cos(cameraYaw);
  const rightX = Math.cos(cameraYaw);
  const rightZ = -Math.sin(cameraYaw);
  camera.position.set(
    player.x - forwardX * 9 + rightX * 2.5,
    7.5,
    player.z - forwardZ * 9 + rightZ * 2.5
  );
  camera.lookAt(player.x + rightX * 1.2 + forwardX * 4, 0.3, player.z + rightZ * 1.2 + forwardZ * 3);
}

// カメラやキャラのじゃまになる置物をかくす
function hideBlockingProps() {
  propList.forEach(prop => {
    const nearPlayer = flatDistance(prop.position.x, prop.position.z, player.x, player.z) < 3;
    const nearCamera = flatDistance(prop.position.x, prop.position.z, camera.position.x, camera.position.z) < 5;
    prop.visible = !(nearPlayer || nearCamera);
  });
}

// 画面の上の体力・経験値・時間の表示を更新する
function updateHud() {
  document.getElementById("hpFill").style.width = (player.hp / player.maxHp * 100) + "%";
  document.getElementById("hpText").textContent = Math.ceil(player.hp) + " / " + player.maxHp;
  document.getElementById("xpFill").style.width = (player.xp / player.xpNeeded * 100) + "%";
  document.getElementById("lvText").textContent = player.level;
  document.getElementById("timeText").textContent = formatTime(elapsedTime);
  document.getElementById("killText").textContent = killCount;
  document.getElementById("coinHud").textContent = runCoins;
  const nextBoss = BOSS_TIMES[bossCount];
  document.getElementById("bossInfo").textContent = nextBoss === undefined ? "さいごのボスをたおせ！" : "つぎのボスまで " + Math.max(0, Math.ceil(nextBoss - elapsedTime)) + " びょう";
  document.getElementById("skillText").textContent = player.skillCooldown <= 0 ? "OK" : player.skillCooldown.toFixed(0) + "s";
  document.getElementById("dashText").textContent = player.dashCooldown <= 0 ? "OK" : player.dashCooldown.toFixed(1) + "s";
}

// ゲーム中の1フレーム分を進める
function updateGame(dt) {
  elapsedTime += dt;
  updatePlayer(dt);
  updateSpawning(dt);
  updateWeapon(dt);
  updateEnemies(dt);
  updateBullets(dt);
  updateGems(dt);
  updateEffects(dt);
  updateBossSchedule();
  updateBossShots(dt);
  updateEnemyBullets(dt);
  updateChests(dt);
  updateBossBar();
  updateHud();
  if (state === "playing" && bossFinalDefeated) showResult(true);
}

// アニメーションのくりかえし
function loop() {
  requestAnimationFrame(loop);
  const dt = Math.min(clock.getDelta(), 0.05);
  if (state === "playing") updateGame(dt);
  if (player && state !== "menu") { updateCamera(); hideBlockingProps(); }
  else { camera.position.set(0, 5, 10); camera.lookAt(0, 1, 0); }
  renderer.render(scene, camera);
}

// ===== メニューと入力 =====

// カードを並べて、えらんだものに「on」をつける
function buildCards(containerId, items, onSelect, colorOf) {
  const container = document.getElementById(containerId);
  container.innerHTML = "";
  items.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "card" + (index === 0 ? " on" : "");
    card.innerHTML = '<span class="dot" style="background:' + colorOf(item) + '"></span><b>' + item.name + "</b>" + item.desc +
      (item.weaponName ? "<br>わざ：" + item.weaponName : "");
    card.onclick = () => {
      [...container.children].forEach(child => child.classList.remove("on"));
      card.classList.add("on");
      onSelect(item);
    };
    container.appendChild(card);
  });
}

// 数字の文字色からCSS色を返す（ステージ用）
function hexToCss(value) {
  return "#" + value.toString(16).padStart(6, "0");
}

// はじまりのお話を出す（すすむを押すとゲーム開始）
function showIntro() {
  hideAll();
  document.getElementById("introTitle").textContent = selectedCharacter.name + " と " + selectedStage.name;
  document.getElementById("introText").innerHTML = STORY_INTRO[selectedCharacter.id].map(line => "<p>" + line + "</p>").join("") +
    "<p class='help'>とくぎ：" + selectedCharacter.skillName + "<br>パッシブ：" + selectedCharacter.passive + "</p>";
  document.getElementById("story").classList.remove("hidden");
}

// メニューの画面を用意する
function setupMenu() {
  buildCards("charList", CHARACTERS, item => { selectedCharacter = item; }, item => item.color);
  buildCards("stageList", STAGES, item => { selectedStage = item; }, item => hexToCss(item.ground));
  document.getElementById("startBtn").onclick = showIntro;
  document.getElementById("introBtn").onclick = startGame;
  document.getElementById("retryBtn").onclick = startGame;
  document.getElementById("menuBtn").onclick = () => { clearWorld(); player = null; state = "menu"; hideAll(); document.getElementById("hud").classList.add("hidden"); renderMeta(); document.getElementById("menu").classList.remove("hidden"); };
}

// キーボードとマウスの入力をつなぐ
function setupInput() {
  window.addEventListener("keydown", event => {
    keys[event.code] = true;
    if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.code)) event.preventDefault();
    // レベルアップ画面は数字キーでえらべる
    if (state === "levelup" && ["Digit1", "Digit2", "Digit3"].includes(event.code)) {
      const list = document.getElementById("upgradeList");
      const upgrade = list._picked[Number(event.code.slice(5)) - 1];
      if (upgrade) chooseUpgrade(upgrade);
    }
  });
  window.addEventListener("keyup", event => { keys[event.code] = false; });
  // マウスで視点を回す（ポインターロック中）
  window.addEventListener("mousemove", event => {
    if (document.pointerLockElement) cameraYaw -= event.movementX * 0.003;
  });
  // Q/E でも視点を回せる
  setInterval(() => {
    if (state !== "playing") return;
    if (keys["KeyQ"]) cameraYaw += 0.04;
    if (keys["KeyE"]) cameraYaw -= 0.04;
  }, 16);
  // ロックが外れたらポーズ（レベルアップ・結果のときは除く）
  document.addEventListener("pointerlockchange", () => {
    if (!document.pointerLockElement && state === "playing") {
      state = "paused";
      document.getElementById("pause").classList.remove("hidden");
    }
  });
  document.getElementById("pause").onclick = () => {
    document.getElementById("pause").classList.add("hidden");
    state = "playing";
    requestLock();
  };
  window.addEventListener("resize", resizeView);
}

// 画面の大きさにあわせて描画サイズを直す
function resizeView() {
  renderer.setSize(window.innerWidth, window.innerHeight);
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
}

// 最初の準備：シーン・光・メニュー
function init() {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 200);
  renderer = new THREE.WebGLRenderer({ canvas: document.getElementById("view"), antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  clock = new THREE.Clock();
  scene.add(new THREE.HemisphereLight(0xffffff, 0x667788, 0.9));
  const sun = new THREE.DirectionalLight(0xffffff, 0.8);
  sun.position.set(5, 10, 4);
  scene.add(sun);
  scene.background = new THREE.Color(0x222244);
  resizeView();
  loadMeta();
  setupMenu();
  renderMeta();
  setupInput();
  loop();
}

init();
