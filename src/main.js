import "./style.css";

const app = document.querySelector("#app");
const trackPath = `M -120 450
  C 40 432, 110 420, 180 424
  C 236 428, 270 402, 270 360
  C 270 304, 174 300, 174 360
  C 174 424, 304 444, 390 430
  C 470 418, 538 388, 560 342
  C 582 296, 542 244, 476 244
  C 412 244, 392 324, 448 352
  C 508 382, 612 382, 694 396
  C 760 408, 798 444, 796 494
  C 794 550, 700 554, 698 496
  C 696 442, 798 430, 890 408
  C 1010 380, 1128 358, 1320 338`;

app.innerHTML = `
  <div class="hud">
    <div class="money-counter" data-money>Money: $650</div>
    <div class="health-counter" data-health>Health: 100</div>
    <div class="pop-counter" data-pops>Pops: 0</div>
    <button class="hud-button" type="button" data-cheat>Add $1000</button>
    <button class="hud-button hud-button-secondary" type="button" data-cheat-health>Add 1M Health</button>
    <button class="hud-button hud-button-secondary" type="button" data-skip-round>Skip Round</button>
  </div>
  <div class="round-counter" data-round>Round 1</div>
  <div class="play-controls">
    <button class="autoplay-button" type="button" aria-label="Toggle autoplay" data-autoplay>Auto</button>
    <button class="play-button" type="button" aria-label="Start round" data-play>
      <span class="play-icon" aria-hidden="true"></span>
    </button>
  </div>
  <div class="track" aria-hidden="true">
    <svg class="track-svg" viewBox="0 0 1200 700" preserveAspectRatio="none">
      <defs>
        <linearGradient id="rainbow-balloon-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ff4d4d" />
          <stop offset="18%" stop-color="#ff9f43" />
          <stop offset="36%" stop-color="#ffe15a" />
          <stop offset="54%" stop-color="#42d96b" />
          <stop offset="72%" stop-color="#47a9ff" />
          <stop offset="88%" stop-color="#7a63ff" />
          <stop offset="100%" stop-color="#ff63cf" />
        </linearGradient>
      </defs>
      <ellipse
        class="water water-second-loop"
        cx="490"
        cy="308"
        rx="66"
        ry="58"
      />
      <path
        class="track-bed"
        data-track-path
        d="${trackPath}"
      />
      <path
        class="track-pebbles track-pebbles-dark"
        d="${trackPath}"
      />
      <path
        class="track-pebbles track-pebbles-light"
        d="${trackPath}"
      />
      <g class="selection-layer" data-selection-layer></g>
      <g class="balloon-layer" data-balloon-layer></g>
      <g class="dart-layer" data-dart-layer></g>
      <g class="monkey-layer" data-monkey-layer></g>
      <g class="tree tree-first-loop" data-tree>
        <rect class="tree-trunk" x="216" y="330" width="14" height="34" rx="5" />
        <circle class="tree-canopy tree-canopy-back" cx="223" cy="319" r="26" />
        <circle class="tree-canopy tree-canopy-left" cx="204" cy="325" r="20" />
        <circle class="tree-canopy tree-canopy-right" cx="241" cy="326" r="18" />
        <circle class="tree-canopy tree-canopy-top" cx="223" cy="300" r="22" />
      </g>
    </svg>
  </div>
  <div class="shop">
    <button class="shop-item" type="button" data-monkey-button>
      <span class="shop-icon" aria-hidden="true">
        <span class="shop-monkey">
          <span class="shop-monkey-head"></span>
          <span class="shop-monkey-body"></span>
          <span class="shop-monkey-arm"></span>
          <span class="shop-monkey-dart"></span>
        </span>
      </span>
      <span class="shop-label">Dart Monkey</span>
      <span class="shop-price">$200</span>
    </button>
    <button class="shop-item" type="button" data-bomb-button>
      <span class="shop-icon" aria-hidden="true">
        <span class="shop-bomb">
          <span class="shop-bomb-base"></span>
          <span class="shop-bomb-barrel"></span>
          <span class="shop-bomb-fuse"></span>
          <span class="shop-bomb-ball"></span>
        </span>
      </span>
      <span class="shop-label">Bomb Shooter</span>
      <span class="shop-price">$500</span>
    </button>
  </div>
  <aside class="tower-panel" data-tower-panel hidden>
    <div class="tower-panel-title" data-tower-panel-title>Dart Monkey</div>
    <div class="tower-panel-meta" data-tower-panel-meta>0 pops</div>
    <div class="tower-panel-note" data-tower-panel-note hidden>No upgrades available.</div>
    <button class="tower-upgrade-button tower-upgrade-button-single" type="button" data-upgrade-bigger-bombs hidden>Bigger Bombs $300</button>
    <button class="tower-sell-button" type="button" data-sell-tower>Sell Tower</button>
    <div class="tower-upgrade-stack">
      <div class="tower-upgrade-grid tower-upgrade-grid-top">
        <button class="tower-upgrade-button" type="button" data-upgrade-speed>Quicker Shots $175</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-speed-two>Super Fast Shots $300</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-inspiration>Inspiration $1000</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-inspirerer>Inspirerer $2300</button>
      </div>
      <div class="tower-upgrade-grid tower-upgrade-grid-middle">
        <button class="tower-upgrade-button" type="button" data-upgrade-damage>Sharper Shots $165</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-damage-two>Even Sharper Shots $230</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-hot>Hot Darts $600</button>
      </div>
      <div class="tower-upgrade-grid tower-upgrade-grid-bottom">
        <button class="tower-upgrade-button" type="button" data-upgrade-one>More Range $150</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-two>Even More Range $200</button>
        <button class="tower-upgrade-button" type="button" data-upgrade-camo>Trained Eyesight $400</button>
      </div>
    </div>
  </aside>
  <div class="tree-popup" data-tree-popup hidden>
    <div class="tree-popup-message" data-tree-popup-message></div>
    <div class="tree-popup-actions">
      <button class="tree-popup-button tree-popup-confirm" type="button" data-tree-confirm aria-label="Confirm tree removal">✓</button>
      <button class="tree-popup-button tree-popup-cancel" type="button" data-tree-cancel aria-label="Cancel tree removal">✕</button>
    </div>
  </div>
  <div class="game-over-overlay" data-game-over hidden>
    <div class="game-over-card">
      <div class="game-over-title">Game Over</div>
      <div class="game-over-copy">You ran out of health.</div>
      <button class="restart-button" type="button" data-restart>Restart</button>
    </div>
  </div>
`;

let money = 650;
let health = 100;
let popCount = 0;
let round = 1;
let treeRemoved = false;
let treePromptOpen = false;
let isPlaying = false;
let waveActive = false;
let gameOver = false;
let autoplayEnabled = false;
let animationFrame = 0;
let lastTimestamp = 0;
let leadDistance = 0;
let activeBalloonCount = 10;
let activeBalloonSpacing = 72;
let activeWaveTailDistance = activeBalloonSpacing * (activeBalloonCount - 1);
let waveElapsed = 0;
let selectedTower = null;
let selectedMonkeyId = null;
let placementPoint = null;
let balloonId = 0;
let monkeyId = 0;
let dartId = 0;
let balloonEntities = [];
let monkeyEntities = [];
let dartEntities = [];
let pendingWaveSpawns = [];
let audioContext = null;

const moneyCounter = document.querySelector("[data-money]");
const healthCounter = document.querySelector("[data-health]");
const popCounter = document.querySelector("[data-pops]");
const roundCounter = document.querySelector("[data-round]");
const cheatButton = document.querySelector("[data-cheat]");
const cheatHealthButton = document.querySelector("[data-cheat-health]");
const skipRoundButton = document.querySelector("[data-skip-round]");
const tree = document.querySelector("[data-tree]");
const treePopup = document.querySelector("[data-tree-popup]");
const treePopupMessage = document.querySelector("[data-tree-popup-message]");
const treeConfirmButton = document.querySelector("[data-tree-confirm]");
const treeCancelButton = document.querySelector("[data-tree-cancel]");
const autoplayButton = document.querySelector("[data-autoplay]");
const playButton = document.querySelector("[data-play]");
const gameOverOverlay = document.querySelector("[data-game-over]");
const restartButton = document.querySelector("[data-restart]");
const towerPanel = document.querySelector("[data-tower-panel]");
const towerPanelTitle = document.querySelector("[data-tower-panel-title]");
const towerPanelMeta = document.querySelector("[data-tower-panel-meta]");
const towerPanelNote = document.querySelector("[data-tower-panel-note]");
const upgradeBiggerBombsButton = document.querySelector("[data-upgrade-bigger-bombs]");
const sellTowerButton = document.querySelector("[data-sell-tower]");
const towerUpgradeStack = document.querySelector(".tower-upgrade-stack");
const upgradeSpeedButton = document.querySelector("[data-upgrade-speed]");
const upgradeSpeedTwoButton = document.querySelector("[data-upgrade-speed-two]");
const upgradeInspirationButton = document.querySelector("[data-upgrade-inspiration]");
const upgradeInspirererButton = document.querySelector("[data-upgrade-inspirerer]");
const upgradeDamageButton = document.querySelector("[data-upgrade-damage]");
const upgradeDamageTwoButton = document.querySelector("[data-upgrade-damage-two]");
const upgradeHotButton = document.querySelector("[data-upgrade-hot]");
const upgradeOneButton = document.querySelector("[data-upgrade-one]");
const upgradeTwoButton = document.querySelector("[data-upgrade-two]");
const upgradeCamoButton = document.querySelector("[data-upgrade-camo]");
const selectionLayer = document.querySelector("[data-selection-layer]");
const balloonLayer = document.querySelector("[data-balloon-layer]");
const dartLayer = document.querySelector("[data-dart-layer]");
const monkeyLayer = document.querySelector("[data-monkey-layer]");
const monkeyButton = document.querySelector("[data-monkey-button]");
const bombButton = document.querySelector("[data-bomb-button]");
const track = document.querySelector(".track");
const trackSvg = document.querySelector(".track-svg");
const trackPathElement = document.querySelector("[data-track-path]");
const trackLength = trackPathElement.getTotalLength();
const mapWidth = 1200;

const balloonSpeed = 97.5;
const blueBalloonSpeedMultiplier = 1.2;
const balloonRadius = 14;
const blueBalloonRadius = 17;
const greenBalloonRadius = 20;
const bossBlueBalloonRadius = 42;
const bossRedBalloonRadius = 34;
const monkeyCost = 200;
const monkeyRange = 150;
const monkeyCooldown = 1.5;
const dartSpeed = 430;
const bombShooterCost = 500;
const bombShooterRange = 150;
const bombShooterCooldown = 1.5;
const bombProjectileSpeed = 340;
const bombExplosionRadius = 36;
const monkeyStandOffsetY = 22;
const monkeyFootprintRadius = 20;
const trackPlacementRadius = 38;
const waterPlacementPadding = 16;
const treePlacementRadius = 30;
const treeRemovalCost = 1000;
const monkeySpeedUpgradeCost = 175;
const monkeySpeedUpgradeTwoCost = 300;
const monkeyInspirationUpgradeCost = 1000;
const monkeyInspirererUpgradeCost = 2300;
const monkeyDamageUpgradeCost = 165;
const monkeyDamageUpgradeTwoCost = 230;
const monkeyHotDartsUpgradeCost = 600;
const monkeyUpgradeOneCost = 150;
const monkeyUpgradeTwoCost = 200;
const monkeyCamoUpgradeCost = 400;
const bombBiggerBombsUpgradeCost = 300;
const towerSellMultiplier = 0.7;
const moneyPerPop = 5;
const regrowDelay = 3.5;
const bossSpeedMultiplier = 0.35;

const balloonTypeStats = {
  red: { speed: balloonSpeed, leakDamage: 1, radius: balloonRadius },
  blue: { speed: balloonSpeed * blueBalloonSpeedMultiplier, leakDamage: 2, radius: blueBalloonRadius },
  green: { speed: balloonSpeed * 1.3, leakDamage: 3, radius: greenBalloonRadius },
  yellow: { speed: balloonSpeed * 1.55, leakDamage: 4, radius: 21 },
  pink: { speed: balloonSpeed * 1.95, leakDamage: 5, radius: 22 },
  black: { speed: balloonSpeed * 1.45, leakDamage: 6, radius: 20, immuneExplosive: true },
  white: { speed: balloonSpeed * 1.45, leakDamage: 6, radius: 20, immuneIce: true },
  zebra: { speed: balloonSpeed * 1.55, leakDamage: 8, radius: 22, immuneExplosive: true, immuneIce: true },
  lead: { speed: balloonSpeed * 0.8, leakDamage: 9, radius: 23, immuneSharp: true },
  rainbow: { speed: balloonSpeed * 1.65, leakDamage: 12, radius: 24 },
  ceramic: { speed: balloonSpeed * 0.95, leakDamage: 15, radius: 26, health: 10 },
};

const bossTypeStats = {
  red: { health: 20, radius: 30 },
  blue: { health: 40, radius: bossBlueBalloonRadius },
  green: { health: 60, radius: 48 },
  yellow: { health: 80, radius: 52 },
  pink: { health: 100, radius: 56 },
  black: { health: 120, radius: 58 },
  white: { health: 120, radius: 58 },
  zebra: { health: 140, radius: 62 },
  rainbow: { health: 160, radius: 66 },
  ceramic: { health: 180, radius: 72 },
};

const trackSamples = [];
for (let distance = 0; distance <= trackLength; distance += 12) {
  trackSamples.push(trackPathElement.getPointAtLength(distance));
}
trackSamples.push(trackPathElement.getPointAtLength(trackLength));

function render() {
  const selectedMonkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId) ?? null;
  const isDartMonkeySelected = selectedMonkey?.type === "Dart Monkey";
  const isBombShooterSelected = selectedMonkey?.type === "Bomb Shooter";
  const sellValue = selectedMonkey ? Math.floor(selectedMonkey.spent * towerSellMultiplier) : 0;
  moneyCounter.textContent = `Money: $${money}`;
  healthCounter.textContent = `Health: ${health}`;
  popCounter.textContent = `Pops: ${popCount}`;
  roundCounter.textContent = `Round ${round}`;
  playButton.classList.toggle("is-paused", isPlaying);
  playButton.disabled = gameOver;
  skipRoundButton.disabled = gameOver;
  cheatHealthButton.disabled = gameOver;
  const autoplayLabel = autoplayEnabled ? "Auto On" : "Auto";
  autoplayButton.textContent = autoplayLabel;
  autoplayButton.setAttribute("aria-pressed", String(autoplayEnabled));
  autoplayButton.classList.toggle("is-active", autoplayEnabled);
  autoplayButton.disabled = gameOver;
  monkeyButton.disabled = gameOver || money < monkeyCost;
  bombButton.disabled = gameOver || money < bombShooterCost;
  monkeyButton.classList.toggle("is-selected", selectedTower === "monkey");
  bombButton.classList.toggle("is-selected", selectedTower === "bomb");
  gameOverOverlay.hidden = !gameOver;
  towerPanel.hidden = selectedMonkey == null || gameOver;
  towerUpgradeStack.hidden = !isDartMonkeySelected;
  towerPanelNote.hidden = true;
  upgradeBiggerBombsButton.hidden = !isBombShooterSelected;
  sellTowerButton.hidden = !selectedMonkey;
  sellTowerButton.disabled = !selectedMonkey;
  sellTowerButton.textContent = `Sell Tower $${sellValue}`;
  tree.style.display = treeRemoved ? "none" : "";
  treePopup.hidden = !treePromptOpen || treeRemoved;
  treeConfirmButton.disabled = money < treeRemovalCost;
  treePopupMessage.textContent = `Remove tree for $${treeRemovalCost}?`;
  if (selectedMonkey) {
    towerPanelTitle.textContent = selectedMonkey.type;
    if (isDartMonkeySelected) {
      towerPanelMeta.textContent = `${selectedMonkey.popCount} pops • Damage ${selectedMonkey.damage} • Range ${Math.round(selectedMonkey.range)} • ${selectedMonkey.canDetectCamo ? "Camo" : "No Camo"} • ${selectedMonkey.hasHotDarts ? "Hot" : "Cold"}`;
      upgradeSpeedButton.disabled = selectedMonkey.speedTier >= 1 || money < monkeySpeedUpgradeCost;
      upgradeSpeedTwoButton.disabled = selectedMonkey.speedTier < 1 || selectedMonkey.speedTier >= 2 || money < monkeySpeedUpgradeTwoCost;
      upgradeInspirationButton.disabled = selectedMonkey.speedTier < 2 || selectedMonkey.canInspire || money < monkeyInspirationUpgradeCost;
      upgradeInspirererButton.disabled = !selectedMonkey.canInspire || selectedMonkey.hasGlobalInspiration || money < monkeyInspirererUpgradeCost;
      upgradeDamageButton.disabled = selectedMonkey.damageTier >= 1 || money < monkeyDamageUpgradeCost;
      upgradeDamageTwoButton.disabled = selectedMonkey.damageTier < 1 || selectedMonkey.damageTier >= 2 || money < monkeyDamageUpgradeTwoCost;
      upgradeHotButton.disabled = selectedMonkey.damageTier < 2 || selectedMonkey.hasHotDarts || money < monkeyHotDartsUpgradeCost;
      upgradeOneButton.disabled = selectedMonkey.upgradeTier >= 1 || money < monkeyUpgradeOneCost;
      upgradeTwoButton.disabled = selectedMonkey.upgradeTier < 1 || selectedMonkey.upgradeTier >= 2 || money < monkeyUpgradeTwoCost;
      upgradeCamoButton.disabled = selectedMonkey.upgradeTier < 2 || selectedMonkey.canDetectCamo || money < monkeyCamoUpgradeCost;
      upgradeSpeedButton.textContent = selectedMonkey.speedTier >= 1 ? "Quicker Shots Bought" : `Quicker Shots $${monkeySpeedUpgradeCost}`;
      upgradeSpeedTwoButton.textContent = selectedMonkey.speedTier >= 2 ? "Super Fast Shots Bought" : `Super Fast Shots $${monkeySpeedUpgradeTwoCost}`;
      upgradeInspirationButton.textContent = selectedMonkey.canInspire ? "Inspiration Bought" : `Inspiration $${monkeyInspirationUpgradeCost}`;
      upgradeInspirererButton.textContent = selectedMonkey.hasGlobalInspiration ? "Inspirerer Bought" : `Inspirerer $${monkeyInspirererUpgradeCost}`;
      upgradeDamageButton.textContent = selectedMonkey.damageTier >= 1 ? "Sharper Shots Bought" : `Sharper Shots $${monkeyDamageUpgradeCost}`;
      upgradeDamageTwoButton.textContent = selectedMonkey.damageTier >= 2 ? "Even Sharper Shots Bought" : `Even Sharper Shots $${monkeyDamageUpgradeTwoCost}`;
      upgradeHotButton.textContent = selectedMonkey.hasHotDarts ? "Hot Darts Bought" : `Hot Darts $${monkeyHotDartsUpgradeCost}`;
      upgradeOneButton.textContent = selectedMonkey.upgradeTier >= 1 ? "More Range Bought" : `More Range $${monkeyUpgradeOneCost}`;
      upgradeTwoButton.textContent = selectedMonkey.upgradeTier >= 2 ? "Even More Range Bought" : `Even More Range $${monkeyUpgradeTwoCost}`;
      upgradeCamoButton.textContent = selectedMonkey.canDetectCamo ? "Trained Eyesight Bought" : `Trained Eyesight $${monkeyCamoUpgradeCost}`;
    } else {
      towerPanelMeta.textContent = `${selectedMonkey.popCount} pops • Damage ${selectedMonkey.damage} • Pierce ${selectedMonkey.pierce} • Blast ${Math.round(selectedMonkey.explosionRadius)} • Range ${Math.round(selectedMonkey.range)} • ${Math.round(selectedMonkey.attackCooldown * 10) / 10}s cooldown`;
      upgradeBiggerBombsButton.disabled = selectedMonkey.hasBiggerBombs || money < bombBiggerBombsUpgradeCost;
      upgradeBiggerBombsButton.textContent = selectedMonkey.hasBiggerBombs ? "Bigger Bombs Bought" : `Bigger Bombs $${bombBiggerBombsUpgradeCost}`;
    }
  }
  track.classList.toggle("is-placement-mode", selectedTower != null && !gameOver);
  if (selectedTower == null || gameOver) {
    track.classList.remove("is-placement-valid", "is-placement-invalid");
    placementPoint = null;
  }
  updateTreePopupPosition();
  renderMonkeySelection();
}

function ensureAudioContext() {
  if (audioContext) {
    if (audioContext.state === "suspended") {
      audioContext.resume().catch(() => {});
    }
    return audioContext;
  }

  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) {
    return null;
  }

  audioContext = new AudioContextClass();
  if (audioContext.state === "suspended") {
    audioContext.resume().catch(() => {});
  }
  return audioContext;
}

function playPopSound(balloonType) {
  const context = ensureAudioContext();
  if (!context) {
    return;
  }

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const filter = context.createBiquadFilter();
  const now = context.currentTime;
  const pitch = balloonType === "blue" ? 420 : 520;

  oscillator.type = "triangle";
  oscillator.frequency.setValueAtTime(pitch, now);
  oscillator.frequency.exponentialRampToValueAtTime(pitch * 0.55, now + 0.08);

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(1800, now);
  filter.Q.setValueAtTime(3, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.09, now + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.09);

  oscillator.connect(filter);
  filter.connect(gain);
  gain.connect(context.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.1);
}

function playDinkSound() {
  const context = ensureAudioContext();
  if (!context) {
    return;
  }

  const oscillator = context.createOscillator();
  const gain = context.createGain();
  const now = context.currentTime;

  oscillator.type = "square";
  oscillator.frequency.setValueAtTime(620, now);
  oscillator.frequency.exponentialRampToValueAtTime(460, now + 0.05);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(0.045, now + 0.006);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.07);

  oscillator.connect(gain);
  gain.connect(context.destination);

  oscillator.start(now);
  oscillator.stop(now + 0.08);
}

function updateTreePopupPosition() {
  if (treePopup.hidden) {
    return;
  }

  const point = trackSvg.createSVGPoint();
  point.x = 223;
  point.y = 280;
  const screenPoint = point.matrixTransform(trackSvg.getScreenCTM());
  treePopup.style.left = `${screenPoint.x + 12}px`;
  treePopup.style.top = `${screenPoint.y - 8}px`;
}

function getBalloonRadius(type) {
  return (balloonTypeStats[type] || balloonTypeStats.red).radius;
}

function getBalloonBaseStats(type) {
  return balloonTypeStats[type] || balloonTypeStats.red;
}

function makeBalloonSpec(type, overrides = {}) {
  const base = getBalloonBaseStats(type);
  return {
    type,
    radius: base.radius,
    speed: base.speed,
    health: base.health || 1,
    leakDamage: base.leakDamage,
    childSpecs: getDefaultChildSpecs(type),
    immuneSharp: Boolean(base.immuneSharp),
    immuneExplosive: Boolean(base.immuneExplosive),
    immuneIce: Boolean(base.immuneIce),
    isCamo: false,
    isRegrow: false,
    regrowChain: [],
    regrowTimer: 0,
    ...overrides,
  };
}

function makeBossSpec(type, overrides = {}) {
  const boss = bossTypeStats[type] || bossTypeStats.red;
  const base = getBalloonBaseStats(type);
  return makeBalloonSpec(type, {
    radius: boss.radius,
    speed: Math.max(20, base.speed * bossSpeedMultiplier),
    health: boss.health,
    leakDamage: 1000,
    childSpecs: getBossChildSpecs(type),
    ...overrides,
  });
}

function getDefaultChildSpecs(type) {
  if (type === "blue") {
    return [makeBalloonSpec("red")];
  }
  if (type === "green") {
    return [makeBalloonSpec("blue")];
  }
  if (type === "yellow") {
    return [makeBalloonSpec("green")];
  }
  if (type === "pink") {
    return [makeBalloonSpec("yellow")];
  }
  if (type === "black") {
    return [makeBalloonSpec("pink")];
  }
  if (type === "white") {
    return [makeBalloonSpec("pink")];
  }
  if (type === "zebra") {
    return [makeBalloonSpec("white"), makeBalloonSpec("black")];
  }
  if (type === "lead") {
    return [makeBalloonSpec("black"), makeBalloonSpec("black")];
  }
  if (type === "rainbow") {
    return [makeBalloonSpec("zebra")];
  }
  if (type === "ceramic") {
    return [makeBalloonSpec("rainbow"), makeBalloonSpec("rainbow")];
  }
  return [];
}

function getBossChildSpecs(type) {
  if (type === "blue") {
    return [makeBossSpec("red")];
  }
  if (type === "green") {
    return [makeBossSpec("blue")];
  }
  if (type === "yellow") {
    return [makeBossSpec("green")];
  }
  if (type === "pink") {
    return [makeBossSpec("yellow")];
  }
  if (type === "black") {
    return [makeBossSpec("pink")];
  }
  if (type === "white") {
    return [makeBossSpec("pink")];
  }
  if (type === "zebra") {
    return [makeBossSpec("white"), makeBossSpec("black")];
  }
  if (type === "rainbow") {
    return [makeBossSpec("zebra")];
  }
  if (type === "ceramic") {
    return [makeBossSpec("rainbow")];
  }
  return [];
}

function createBalloon(index, type = "red", radius = getBalloonRadius(type), isCamo = false, isRegrow = false) {
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.classList.add("balloon");
  group.dataset.index = String(index);
  group.dataset.balloonType = type;

  const body = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  body.classList.add("balloon-body", `balloon-body-${type}`);
  body.setAttribute("r", String(radius));

  const knot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  knot.classList.add("balloon-knot", `balloon-knot-${type}`);
  knot.setAttribute("r", "3");
  knot.setAttribute("cy", String(radius));

  const string = document.createElementNS("http://www.w3.org/2000/svg", "path");
  string.classList.add("balloon-string", `balloon-string-${type}`);
  string.setAttribute("d", `M 0 ${radius + 3} C 2 ${radius + 8}, -2 ${radius + 13}, 0 ${radius + 17}`);

  group.append(body);

  if (type === "zebra" || type === "rainbow") {
    const stripeOverlay = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    stripeOverlay.classList.add(`balloon-overlay-${type}`);
    stripeOverlay.setAttribute("r", String(radius - 2));
    group.append(stripeOverlay);
  }

  if (type === "lead" || type === "ceramic") {
    const shellOverlay = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    shellOverlay.classList.add(`balloon-overlay-${type}`);
    shellOverlay.setAttribute("r", String(radius - 2));
    group.append(shellOverlay);
  }

  if (isCamo) {
    const camoOverlay = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    camoOverlay.classList.add("balloon-camo-overlay");
    camoOverlay.setAttribute("r", String(radius - 2));
    group.append(camoOverlay);
  }

  if (isRegrow) {
    const regrowOverlay = document.createElementNS("http://www.w3.org/2000/svg", "path");
    regrowOverlay.classList.add("balloon-regrow-overlay");
    regrowOverlay.setAttribute("d", "M -8 -2 C -8 -8, -2 -10, 0 -5 C 2 -10, 8 -8, 8 -2 C 8 2, 4 6, 0 10 C -4 6, -8 2, -8 -2");
    group.append(regrowOverlay);
  }

  group.append(knot, string);
  return group;
}

function createDart() {
  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.classList.add("dart");
  path.setAttribute("d", "M -8 0 L 8 0 M 4 -3 L 8 0 L 4 3");
  return path;
}

function createBombProjectile() {
  const ball = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  ball.classList.add("bomb-projectile");
  ball.setAttribute("r", "6");
  return ball;
}

function createMonkey(baseX, baseY) {
  const x = baseX;
  const y = baseY - monkeyStandOffsetY;
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.classList.add("placed-monkey");
  group.setAttribute("transform", `translate(${x} ${y})`);

  const body = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  body.classList.add("placed-monkey-body");
  body.setAttribute("cx", "0");
  body.setAttribute("cy", "10");
  body.setAttribute("rx", "13");
  body.setAttribute("ry", "16");

  const head = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  head.classList.add("placed-monkey-head");
  head.setAttribute("cx", "0");
  head.setAttribute("cy", "-8");
  head.setAttribute("r", "13");

  const face = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  face.classList.add("placed-monkey-face");
  face.setAttribute("cx", "0");
  face.setAttribute("cy", "-6");
  face.setAttribute("rx", "8");
  face.setAttribute("ry", "7");

  const arm = document.createElementNS("http://www.w3.org/2000/svg", "path");
  arm.classList.add("placed-monkey-arm");
  arm.setAttribute("d", "M 8 2 C 18 -4, 20 -12, 25 -18");

  const dart = document.createElementNS("http://www.w3.org/2000/svg", "path");
  dart.classList.add("placed-monkey-dart");
  dart.setAttribute("d", "M 19 -15 L 31 -19 M 28 -21 L 31 -19 L 26 -15");

  group.append(body, head, face, arm, dart);
  return {
    element: group,
    x,
    y,
    baseX,
    baseY,
    cooldown: 0,
    attackCooldown: monkeyCooldown,
    id: monkeyId += 1,
    popCount: 0,
    spent: monkeyCost,
    damage: 1,
    pierce: 3,
    speedTier: 0,
    canInspire: false,
    hasGlobalInspiration: false,
    canHitLead: false,
    attackType: "sharp",
    damageTier: 0,
    hasHotDarts: false,
    canDetectCamo: false,
    range: monkeyRange,
    type: "Dart Monkey",
    upgradeTier: 0,
  };
}

function createBombShooter(baseX, baseY) {
  const x = baseX;
  const y = baseY - monkeyStandOffsetY;
  const group = document.createElementNS("http://www.w3.org/2000/svg", "g");
  group.classList.add("placed-bomb-shooter");
  group.setAttribute("transform", `translate(${x} ${y})`);

  const base = document.createElementNS("http://www.w3.org/2000/svg", "ellipse");
  base.classList.add("placed-bomb-base");
  base.setAttribute("cx", "0");
  base.setAttribute("cy", "10");
  base.setAttribute("rx", "15");
  base.setAttribute("ry", "11");

  const support = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  support.classList.add("placed-bomb-support");
  support.setAttribute("x", "-6");
  support.setAttribute("y", "-2");
  support.setAttribute("width", "12");
  support.setAttribute("height", "15");
  support.setAttribute("rx", "4");

  const barrel = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  barrel.classList.add("placed-bomb-barrel");
  barrel.setAttribute("x", "-4");
  barrel.setAttribute("y", "-19");
  barrel.setAttribute("width", "8");
  barrel.setAttribute("height", "30");
  barrel.setAttribute("rx", "4");

  const muzzle = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  muzzle.classList.add("placed-bomb-muzzle");
  muzzle.setAttribute("cx", "0");
  muzzle.setAttribute("cy", "-19");
  muzzle.setAttribute("r", "5");

  group.append(base, support, barrel, muzzle);
  return {
    element: group,
    x,
    y,
    baseX,
    baseY,
    cooldown: 0,
    attackCooldown: bombShooterCooldown,
    projectileSpeed: bombProjectileSpeed,
    id: monkeyId += 1,
    popCount: 0,
    spent: bombShooterCost,
    damage: 2,
    pierce: 5,
    explosionRadius: bombExplosionRadius,
    speedTier: 0,
    canInspire: false,
    hasGlobalInspiration: false,
    hasBiggerBombs: false,
    canHitLead: true,
    attackType: "explosive",
    damageTier: 0,
    hasHotDarts: false,
    canDetectCamo: false,
    range: bombShooterRange,
    type: "Bomb Shooter",
    upgradeTier: 0,
  };
}

function createTower(type, baseX, baseY) {
  if (type === "bomb") {
    return createBombShooter(baseX, baseY);
  }

  return createMonkey(baseX, baseY);
}

function getTowerPlacementRange(type) {
  return type === "bomb" ? bombShooterRange : monkeyRange;
}

function removeTower(tower) {
  tower.element.remove();
  monkeyEntities = monkeyEntities.filter((entry) => entry.id !== tower.id);
}

function applyBombExplosion(dart, monkey, impactX, impactY) {
  const hitCandidates = balloonEntities
    .filter((balloon) => (
      balloon.distance >= 0 &&
      balloon.distance <= trackLength &&
      !dart.ignoredBalloonIds.has(balloon.id) &&
      Math.hypot(balloon.x - impactX, balloon.y - impactY) <= (monkey.explosionRadius + balloon.radius)
    ))
    .sort((a, b) => a.distance - b.distance);

  hitCandidates.forEach((balloon) => {
    if (dart.pierceRemaining === 0) {
      return;
    }

    if (!balloonEntities.some((entry) => entry.id === balloon.id)) {
      return;
    }

    if (isBalloonImmuneToTower(balloon, monkey)) {
      dart.ignoredBalloonIds.add(balloon.id);
      return;
    }

    applyHitDamage(balloon, dart.damage, monkey, dart.ignoredBalloonIds);
    dart.pierceRemaining -= 1;
  });
}

function createPlacementPreview(type, baseX, baseY, valid) {
  const preview = createTower(type, baseX, baseY);
  preview.element.classList.add("placement-preview");
  preview.element.classList.toggle("is-invalid", !valid);
  return preview.element;
}

function getSvgPoint(event) {
  const point = trackSvg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(trackSvg.getScreenCTM().inverse());
}

function isPointNearTrack(x, y) {
  return trackSamples.some((sample) => Math.hypot(sample.x - x, sample.y - y) <= trackPlacementRadius);
}

function isPointInWater(x, y) {
  const rx = 66 + waterPlacementPadding;
  const ry = 58 + waterPlacementPadding;
  return (((x - 490) ** 2) / (rx ** 2)) + (((y - 308) ** 2) / (ry ** 2)) <= 1;
}

function isPointInTreeFootprint(x, y) {
  if (treeRemoved) {
    return false;
  }

  return Math.hypot(x - 223, y - 362) <= treePlacementRadius;
}

function isPointBlockedByMonkey(x, y) {
  return monkeyEntities.some((monkey) => (
    Math.hypot(x - monkey.baseX, y - monkey.baseY) < monkeyFootprintRadius * 2
  ));
}

function isPlacementValid(point) {
  const { x, y } = point;

  if (x < 24 || x > 1176 || y < 24 || y > 676) {
    return false;
  }

  if (isPointNearTrack(x, y)) {
    return false;
  }

  if (isPointInWater(x, y)) {
    return false;
  }

  if (isPointInTreeFootprint(x, y)) {
    return false;
  }

  if (isPointBlockedByMonkey(x, y)) {
    return false;
  }

  return true;
}

function updatePlacementCursor(point) {
  if (!selectedTower || gameOver) {
    track.classList.remove("is-placement-valid", "is-placement-invalid");
    placementPoint = null;
    renderMonkeySelection();
    return;
  }

  placementPoint = point;
  const valid = isPlacementValid(point);
  track.classList.toggle("is-placement-valid", valid);
  track.classList.toggle("is-placement-invalid", !valid);
  renderMonkeySelection();
}

function removeBalloon(balloon) {
  balloon.element.remove();
  balloonEntities = balloonEntities.filter((entry) => entry.id !== balloon.id);
}

function popBalloon(balloon) {
  const splitDistance = balloon.distance;
  const childSpecs = balloon.childSpecs || [];
  const regrowChain = balloon.isRegrow
    ? [{ type: balloon.type, isCamo: balloon.isCamo }, ...(balloon.regrowChain || [])]
    : [];

  playPopSound(balloon.type);
  removeBalloon(balloon);
  popCount += 1;
  money += moneyPerPop;
  render();

  if (!childSpecs.length) {
    return [];
  }

  return childSpecs.map((childSpec, index) => {
    const spec = makeBalloonSpec(childSpec.type, {
      ...childSpec,
      isCamo: childSpec.isCamo ?? balloon.isCamo,
      isRegrow: childSpec.isRegrow ?? balloon.isRegrow,
    });
    const childRegrowChain = spec.isRegrow ? [...regrowChain] : [];
    const element = createBalloon(0, spec.type, spec.radius, spec.isCamo, spec.isRegrow);
    const child = {
      id: balloonId += 1,
      element,
      type: spec.type,
      distance: splitDistance - (index * 0.35),
      x: balloon.x,
      y: balloon.y,
      radius: spec.radius,
      speed: spec.speed,
      health: spec.health,
      leakDamage: spec.leakDamage,
      childSpecs: spec.childSpecs,
      immuneSharp: spec.immuneSharp,
      immuneExplosive: spec.immuneExplosive,
      immuneIce: spec.immuneIce,
      isCamo: spec.isCamo,
      isRegrow: spec.isRegrow,
      regrowChain: childRegrowChain,
      regrowTimer: childRegrowChain.length > 0 ? regrowDelay : 0,
    };
    balloonLayer.append(element);
    balloonEntities.push(child);
    updateBalloonVisual(child);
    return child;
  });
}

function isBalloonImmuneToTower(balloon, tower) {
  if (balloon.immuneExplosive && tower.attackType === "explosive") {
    return true;
  }

  if (balloon.immuneSharp && tower.attackType === "sharp" && !tower.canHitLead) {
    return true;
  }

  return false;
}

function replaceBalloonStage(balloon, nextStage, regrowChain) {
  const spec = makeBalloonSpec(nextStage.type, {
    isCamo: nextStage.isCamo,
    isRegrow: true,
  });
  const element = createBalloon(0, spec.type, spec.radius, spec.isCamo, spec.isRegrow);
  balloon.element.replaceWith(element);
  balloon.element = element;
  balloon.type = spec.type;
  balloon.radius = spec.radius;
  balloon.speed = spec.speed;
  balloon.health = spec.health;
  balloon.leakDamage = spec.leakDamage;
  balloon.childSpecs = spec.childSpecs;
  balloon.immuneSharp = spec.immuneSharp;
  balloon.immuneExplosive = spec.immuneExplosive;
  balloon.immuneIce = spec.immuneIce;
  balloon.isCamo = spec.isCamo;
  balloon.isRegrow = true;
  balloon.regrowChain = regrowChain;
  balloon.regrowTimer = regrowChain.length > 0 ? regrowDelay : 0;
  updateBalloonVisual(balloon);
}

function updateRegrowBalloons(delta) {
  balloonEntities.forEach((balloon) => {
    if (!balloon.isRegrow || !balloon.regrowChain || balloon.regrowChain.length === 0) {
      return;
    }

    if (balloon.distance < 0 || balloon.distance > trackLength) {
      return;
    }

    balloon.regrowTimer = Math.max(0, (balloon.regrowTimer || regrowDelay) - delta);
    if (balloon.regrowTimer > 0) {
      return;
    }

    const [nextStage, ...rest] = balloon.regrowChain;
    replaceBalloonStage(balloon, nextStage, rest);
  });
}

function applyHitDamage(balloon, damage, monkey, ignoredBalloonIds) {
  if (!balloon || damage <= 0) {
    return damage;
  }

  if (!balloonEntities.some((entry) => entry.id === balloon.id)) {
    return damage;
  }

  ignoredBalloonIds.add(balloon.id);

  if (damage < balloon.health) {
    if (balloon.health > 1) {
      playDinkSound();
    }
    balloon.health -= damage;
    if (balloon.isRegrow) {
      balloon.regrowTimer = regrowDelay;
    }
    return 0;
  }

  const remainingDamage = damage - balloon.health;
  monkey.popCount += 1;
  const children = popBalloon(balloon);

  let leftover = remainingDamage;
  for (const child of children) {
    ignoredBalloonIds.add(child.id);
    if (leftover > 0) {
      leftover = applyHitDamage(child, leftover, monkey, ignoredBalloonIds);
    }
  }

  return leftover;
}

function getBalloonVelocity(balloon) {
  const sampleAhead = Math.min(trackLength, balloon.distance + 4);
  const sampleBehind = Math.max(0, balloon.distance - 4);
  const ahead = trackPathElement.getPointAtLength(sampleAhead);
  const behind = trackPathElement.getPointAtLength(sampleBehind);
  const dx = ahead.x - behind.x;
  const dy = ahead.y - behind.y;
  const length = Math.hypot(dx, dy) || 1;
  return {
    x: (dx / length) * balloon.speed,
    y: (dy / length) * balloon.speed,
  };
}

function getLeadVelocity(monkey, target, projectileSpeed = dartSpeed) {
  const originX = monkey.x;
  const originY = monkey.y - 10;
  const velocity = getBalloonVelocity(target);
  const relX = target.x - originX;
  const relY = target.y - originY;
  const a = (velocity.x ** 2 + velocity.y ** 2) - projectileSpeed ** 2;
  const b = 2 * ((relX * velocity.x) + (relY * velocity.y));
  const c = relX ** 2 + relY ** 2;
  let interceptTime = null;

  if (Math.abs(a) < 0.0001) {
    if (Math.abs(b) > 0.0001) {
      const linearTime = -c / b;
      if (linearTime > 0) {
        interceptTime = linearTime;
      }
    }
  } else {
    const discriminant = (b ** 2) - (4 * a * c);
    if (discriminant >= 0) {
      const sqrtDiscriminant = Math.sqrt(discriminant);
      const candidateA = (-b - sqrtDiscriminant) / (2 * a);
      const candidateB = (-b + sqrtDiscriminant) / (2 * a);
      const positiveCandidates = [candidateA, candidateB].filter((time) => time > 0);
      if (positiveCandidates.length > 0) {
        interceptTime = Math.min(...positiveCandidates);
      }
    }
  }

  const aimX = interceptTime == null ? target.x : target.x + (velocity.x * interceptTime);
  const aimY = interceptTime == null ? target.y : target.y + (velocity.y * interceptTime);
  const aimDx = aimX - originX;
  const aimDy = aimY - originY;
  const aimLength = Math.hypot(aimDx, aimDy) || 1;
  return {
    angle: Math.atan2(aimDy, aimDx),
    vx: (aimDx / aimLength) * projectileSpeed,
    vy: (aimDy / aimLength) * projectileSpeed,
    originX,
    originY,
  };
}

function getInspirationCount(targetMonkey) {
  if (targetMonkey.type !== "Dart Monkey") {
    return 0;
  }

  return monkeyEntities.filter((monkey) => (
    monkey.id !== targetMonkey.id &&
    monkey.type === "Dart Monkey" &&
    monkey.canInspire &&
    (
      monkey.hasGlobalInspiration ||
      Math.hypot(monkey.x - targetMonkey.x, monkey.y - targetMonkey.y) <= monkey.range
    )
  )).length;
}

function getEffectiveAttackCooldown(monkey) {
  const hasInspiration = getInspirationCount(monkey) > 0;
  return monkey.attackCooldown / (hasInspiration ? 1.3 : 1);
}

function getSegmentDistanceToPoint(ax, ay, bx, by, px, py) {
  const abx = bx - ax;
  const aby = by - ay;
  const abLengthSquared = (abx ** 2) + (aby ** 2);

  if (abLengthSquared === 0) {
    return Math.hypot(px - ax, py - ay);
  }

  const t = Math.max(0, Math.min(1, (((px - ax) * abx) + ((py - ay) * aby)) / abLengthSquared));
  const closestX = ax + (abx * t);
  const closestY = ay + (aby * t);
  return Math.hypot(px - closestX, py - closestY);
}

function clearDarts() {
  dartLayer.innerHTML = "";
  dartEntities = [];
}

function clearBalloons() {
  balloonLayer.innerHTML = "";
  balloonEntities = [];
}

function queueWaveBalloon(type, distance, speed, spawnTime = 0, options = {}) {
  pendingWaveSpawns.push({
    type,
    distance,
    speed,
    spawnTime,
    options,
  });
}

function flushPendingWaveSpawns() {
  const readySpawns = pendingWaveSpawns.filter((spawn) => spawn.spawnTime <= waveElapsed);
  pendingWaveSpawns = pendingWaveSpawns.filter((spawn) => spawn.spawnTime > waveElapsed);

  readySpawns.forEach((spawn) => {
    addWaveBalloon(spawn.type, spawn.distance, spawn.speed, spawn.options);
  });
}

function advanceRoundIfNeeded() {
  if (round < 40) {
    round += 1;
  }
}
function setPlaybackState(playing) {
  isPlaying = playing;
  lastTimestamp = 0;
  render();

  if (isPlaying) {
    if (!animationFrame) {
      animationFrame = requestAnimationFrame(step);
    }
  } else if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }
}

function startCurrentRound() {
  if (gameOver || waveActive) {
    return;
  }

  spawnWave();
  setPlaybackState(true);
}


function finishWave() {
  const previousRound = round;
  clearBalloons();
  clearDarts();
  advanceRoundIfNeeded();
  stopWave();

  if (autoplayEnabled && !gameOver && round !== previousRound) {
    startCurrentRound();
  }
}

function loseGame() {
  gameOver = true;
  treePromptOpen = false;
  selectedTower = null;
  selectedMonkeyId = null;
  clearBalloons();
  clearDarts();
  stopWave();
}

function resetGame() {
  money = 650;
  health = 100;
  popCount = 0;
  round = 1;
  treeRemoved = false;
  treePromptOpen = false;
  gameOver = false;
  selectedTower = null;
  selectedMonkeyId = null;
  leadDistance = 0;
  waveElapsed = 0;
  balloonId = 0;
  monkeyId = 0;
  dartId = 0;
  monkeyEntities = [];
  pendingWaveSpawns = [];
  monkeyLayer.innerHTML = "";
  clearBalloons();
  clearDarts();
  track.classList.remove("is-placement-valid", "is-placement-invalid");
  placementPoint = null;
  render();
}

function renderMonkeySelection() {
  selectionLayer.innerHTML = "";

  if (selectedTower && placementPoint) {
    const valid = isPlacementValid(placementPoint);
    const previewCenterY = placementPoint.y - monkeyStandOffsetY;

    const previewRange = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    previewRange.classList.add("tower-range", "tower-range-preview");
    previewRange.classList.toggle("is-invalid", !valid);
    previewRange.setAttribute("cx", String(placementPoint.x));
    previewRange.setAttribute("cy", String(previewCenterY));
    previewRange.setAttribute("r", String(getTowerPlacementRange(selectedTower)));

    selectionLayer.append(previewRange, createPlacementPreview(selectedTower, placementPoint.x, placementPoint.y, valid));
  }

  if (selectedMonkeyId == null) {
    return;
  }

  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (!monkey) {
    selectedMonkeyId = null;
    return;
  }

  const range = document.createElementNS("http://www.w3.org/2000/svg", "circle");
  range.classList.add("tower-range");
  range.setAttribute("cx", String(monkey.x));
  range.setAttribute("cy", String(monkey.y));
  range.setAttribute("r", String(monkey.range));

  const label = document.createElementNS("http://www.w3.org/2000/svg", "g");
  label.classList.add("tower-label");
  label.setAttribute("transform", `translate(${monkey.x} ${monkey.y - monkey.range - 22})`);

  const labelBg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
  labelBg.classList.add("tower-label-bg");
  labelBg.setAttribute("x", "-78");
  labelBg.setAttribute("y", "-16");
  labelBg.setAttribute("width", "156");
  labelBg.setAttribute("height", "24");
  labelBg.setAttribute("rx", "10");

  const labelText = document.createElementNS("http://www.w3.org/2000/svg", "text");
  labelText.classList.add("tower-label-text");
  labelText.setAttribute("text-anchor", "middle");
  labelText.setAttribute("dominant-baseline", "middle");
  labelText.textContent = `${monkey.type} • ${monkey.popCount} pops`;

  label.append(labelBg, labelText);
  selectionLayer.append(range, label);
}

function getTrackPointAtDistance(distance) {
  if (distance >= 0 && distance <= trackLength) {
    return trackPathElement.getPointAtLength(distance);
  }

  if (distance < 0) {
    const start = trackPathElement.getPointAtLength(0);
    const ahead = trackPathElement.getPointAtLength(8);
    const dx = ahead.x - start.x;
    const dy = ahead.y - start.y;
    const length = Math.hypot(dx, dy) || 1;
    return {
      x: start.x + ((dx / length) * distance),
      y: start.y + ((dy / length) * distance),
    };
  }

  const end = trackPathElement.getPointAtLength(trackLength);
  const behind = trackPathElement.getPointAtLength(Math.max(0, trackLength - 8));
  const dx = end.x - behind.x;
  const dy = end.y - behind.y;
  const length = Math.hypot(dx, dy) || 1;
  const overshoot = distance - trackLength;
  return {
    x: end.x + ((dx / length) * overshoot),
    y: end.y + ((dy / length) * overshoot),
  };
}

function updateBalloonVisual(balloon) {
  const point = getTrackPointAtDistance(balloon.distance);
  balloon.x = point.x;
  balloon.y = point.y - 18;
  balloon.element.style.display = "";
  balloon.element.setAttribute("transform", `translate(${balloon.x} ${balloon.y})`);
}

function addWaveBalloon(type, distance, speed, options = {}) {
  const spec = makeBalloonSpec(type, {
    speed,
    ...options,
  });
  const element = createBalloon(0, type, spec.radius, spec.isCamo, spec.isRegrow);
  const balloon = {
    id: balloonId += 1,
    element,
    type,
    distance,
    x: -999,
    y: -999,
    radius: spec.radius,
    speed: spec.speed,
    health: spec.health,
    leakDamage: spec.leakDamage,
    childSpecs: spec.childSpecs,
    immuneSharp: spec.immuneSharp,
    immuneExplosive: spec.immuneExplosive,
    immuneIce: spec.immuneIce,
    isCamo: spec.isCamo,
    isRegrow: spec.isRegrow,
    regrowChain: spec.regrowChain || [],
    regrowTimer: spec.regrowTimer || 0,
  };
  balloonLayer.append(element);
  balloonEntities.push(balloon);
}

function startQueuedWave() {
  leadDistance = 0;
  lastTimestamp = 0;
  waveActive = true;
  flushPendingWaveSpawns();
  updateBalloons();
}

function queueTrain(type, count, spacing, delay = 0, options = {}) {
  const speed = options.speed ?? getBalloonBaseStats(type).speed;
  for (let index = 0; index < count; index += 1) {
    queueWaveBalloon(type, -spacing * index, speed, delay, options);
  }
}

function queueBoss(type, delay = 0, options = {}) {
  const spec = {
    ...makeBossSpec(type),
    ...options,
  };
  queueWaveBalloon(type, -(spec.radius * 4), spec.speed, delay, spec);
}

function queueRoundPlan(round) {
  if (round === 8) {
    queueTrain("blue", 24, 26);
    queueTrain("green", 18, 42, 3);
    return;
  }
  if (round === 9) {
    queueTrain("green", 30, 22);
    queueTrain("blue", 24, 18, 4);
    return;
  }
  if (round === 10) {
    queueTrain("green", 35, 18);
    queueBoss("green", 6);
    return;
  }
  if (round === 11) {
    queueTrain("yellow", 18, 32);
    queueTrain("green", 24, 20, 4);
    return;
  }
  if (round === 12) {
    queueTrain("yellow", 24, 22);
    queueTrain("green", 28, 18, 4);
    return;
  }
  if (round === 13) {
    queueTrain("yellow", 30, 18);
    queueTrain("blue", 32, 16, 5);
    return;
  }
  if (round === 14) {
    queueTrain("yellow", 34, 16);
    queueTrain("green", 24, 14, 5);
    return;
  }
  if (round === 15) {
    queueTrain("pink", 16, 28);
    queueTrain("yellow", 26, 16, 4);
    queueBoss("pink", 9);
    return;
  }
  if (round === 16) {
    queueTrain("pink", 24, 18);
    queueTrain("yellow", 30, 14, 4);
    return;
  }
  if (round === 17) {
    queueTrain("yellow", 18, 28, 0, { isRegrow: true });
    queueTrain("green", 22, 22, 3, { isRegrow: true });
    queueTrain("pink", 10, 30, 7);
    return;
  }
  if (round === 18) {
    queueTrain("yellow", 28, 18, 0, { isRegrow: true });
    queueTrain("pink", 18, 18, 5);
    return;
  }
  if (round === 19) {
    queueTrain("pink", 22, 14);
    queueTrain("yellow", 28, 14, 4, { isRegrow: true });
    return;
  }
  if (round === 20) {
    queueTrain("black", 18, 30);
    queueTrain("pink", 28, 12, 4);
    queueBoss("black", 10);
    return;
  }
  if (round === 21) {
    queueTrain("black", 28, 20);
    queueTrain("pink", 32, 12, 4);
    return;
  }
  if (round === 22) {
    queueTrain("black", 34, 16);
    queueTrain("yellow", 40, 10, 5, { isRegrow: true });
    return;
  }
  if (round === 23) {
    queueTrain("white", 20, 26);
    queueTrain("black", 24, 18, 4);
    queueBoss("black", 10);
    return;
  }
  if (round === 24) {
    queueTrain("white", 30, 18);
    queueTrain("black", 30, 18, 4);
    return;
  }
  if (round === 25) {
    queueTrain("white", 20, 18);
    queueTrain("black", 20, 18, 4);
    queueBoss("white", 10);
    queueBoss("black", 10.8);
    return;
  }
  if (round === 26) {
    queueTrain("zebra", 18, 28);
    queueTrain("black", 20, 16, 4);
    return;
  }
  if (round === 27) {
    queueTrain("zebra", 24, 18);
    queueTrain("white", 26, 14, 4);
    return;
  }
  if (round === 28) {
    queueTrain("lead", 16, 34);
    queueTrain("zebra", 18, 16, 5);
    return;
  }
  if (round === 29) {
    queueTrain("lead", 22, 22);
    queueTrain("zebra", 26, 12, 5);
    return;
  }
  if (round === 30) {
    queueTrain("lead", 24, 18);
    queueBoss("zebra", 9);
    return;
  }
  if (round === 31) {
    queueTrain("lead", 28, 16);
    queueTrain("zebra", 22, 14, 4);
    return;
  }
  if (round === 32) {
    queueTrain("lead", 30, 14);
    queueTrain("black", 34, 10, 4);
    return;
  }
  if (round === 33) {
    queueTrain("zebra", 28, 14);
    queueTrain("lead", 24, 12, 5);
    return;
  }
  if (round === 34) {
    queueTrain("lead", 32, 12);
    queueTrain("zebra", 30, 10, 4);
    return;
  }
  if (round === 35) {
    queueTrain("rainbow", 24, 20);
    queueTrain("zebra", 28, 10, 4);
    queueBoss("rainbow", 10);
    return;
  }
  if (round === 36) {
    queueTrain("yellow", 18, 24, 0, { isRegrow: true, isCamo: true });
    queueTrain("pink", 14, 20, 4, { isRegrow: true, isCamo: true });
    queueTrain("rainbow", 16, 18, 9);
    return;
  }
  if (round === 37) {
    queueTrain("pink", 24, 14, 0, { isRegrow: true, isCamo: true });
    queueTrain("rainbow", 18, 14, 5);
    queueTrain("lead", 12, 18, 10);
    return;
  }
  if (round === 38) {
    queueTrain("ceramic", 10, 38);
    queueTrain("rainbow", 24, 12, 5);
    return;
  }
  if (round === 39) {
    queueTrain("ceramic", 14, 28);
    queueTrain("rainbow", 24, 10, 4);
    queueTrain("lead", 16, 14, 9);
    return;
  }
  if (round === 40) {
    queueTrain("ceramic", 16, 24);
    queueBoss("ceramic", 10);
    return;
  }
}

function spawnExtendedRound(round) {
  pendingWaveSpawns = [];
  waveElapsed = 0;
  queueRoundPlan(round);
  startQueuedWave();
}

function spawnWave() {
  clearBalloons();
  clearDarts();

  if (gameOver) {
    return;
  }

  pendingWaveSpawns = [];
  waveElapsed = 0;

  if (round >= 8) {
    spawnExtendedRound(round);
    return;
  }

  let balloonType = "red";
  let activeWaveBalloonSpeed = balloonSpeed;

  if (round === 1) {
    activeBalloonCount = 10;
    activeBalloonSpacing = 72;
  } else if (round === 2) {
    activeBalloonCount = 20;
    activeBalloonSpacing = 36;
  } else if (round === 3) {
    activeBalloonCount = 15;
    activeBalloonSpacing = 60;
    balloonType = "blue";
    activeWaveBalloonSpeed = balloonSpeed * blueBalloonSpeedMultiplier;
  } else if (round === 4) {
    const blueCount = 10;
    const blueSpacing = 30;
    const redCount = 15;
    const trainLength = blueSpacing * (blueCount - 1);
    const redSpacing = trainLength / (redCount - 1);
    const waveSpacingSeconds = 5;
    const denseBlueDelay = waveSpacingSeconds * 3;
    const denseBlueCount = 20;
    const denseBlueSpacing = 18;

    activeBalloonCount = redCount;
    activeBalloonSpacing = redSpacing;
    activeWaveTailDistance = trainLength;

    for (let waveIndex = 0; waveIndex < 3; waveIndex += 1) {
      const spawnTime = waveIndex * waveSpacingSeconds;

      for (let index = 0; index < blueCount; index += 1) {
        queueWaveBalloon("blue", -blueSpacing * index, balloonSpeed, spawnTime);
      }

      for (let index = 0; index < redCount; index += 1) {
        queueWaveBalloon("red", -redSpacing * index, balloonSpeed, spawnTime);
      }
    }

    for (let index = 0; index < denseBlueCount; index += 1) {
      queueWaveBalloon(
        "blue",
        -denseBlueSpacing * index,
        balloonSpeed * blueBalloonSpeedMultiplier,
        denseBlueDelay,
      );
    }

    leadDistance = 0;
    lastTimestamp = 0;
    waveActive = true;
    flushPendingWaveSpawns();
    updateBalloons();
    return;
  } else if (round === 5) {
    const blueCount = 38;
    const blueSpacing = 10;
    const redCount = 50;
    const redSpacing = blueSpacing / 2;
    const secondWaveDelay = 5;
    const bossDelay = 10;

    activeBalloonCount = redCount;
    activeBalloonSpacing = redSpacing;
    activeWaveTailDistance = redSpacing * (redCount - 1);

    for (let index = 0; index < blueCount; index += 1) {
      queueWaveBalloon(
        "blue",
        -blueSpacing * index,
        balloonSpeed * blueBalloonSpeedMultiplier,
        0,
      );
    }

    for (let index = 0; index < redCount; index += 1) {
      queueWaveBalloon("red", -redSpacing * index, balloonSpeed, secondWaveDelay);
    }

    const bossSpec = makeBossSpec("blue", {
      radius: bossBlueBalloonRadius,
      health: 40,
      leakDamage: 1000,
      childSpecs: [
        makeBossSpec("red", {
          radius: bossRedBalloonRadius,
          health: 20,
          leakDamage: 1000,
        }),
      ],
    });

    queueWaveBalloon(
      "blue",
      -(bossSpec.radius * 4),
      bossSpec.speed,
      bossDelay,
      bossSpec,
    );

    leadDistance = 0;
    lastTimestamp = 0;
    waveActive = true;
    flushPendingWaveSpawns();
    updateBalloons();
    return;
  } else if (round === 6) {
    const camoBlueCount = 5;
    const camoBlueSpacing = 110;
    const greenCount = 10;
    const greenSpacing = camoBlueSpacing / 2;
    const denseRedCount = 75;
    const denseBlueCount = 20;
    const denseSpacing = 10;
    const secondWaveDelay = 5;
    const thirdWaveDelay = 10;
    const fourthWaveDelay = 15;

    activeBalloonCount = denseRedCount;
    activeBalloonSpacing = denseSpacing;
    activeWaveTailDistance = denseSpacing * (denseRedCount - 1);

    for (let index = 0; index < camoBlueCount; index += 1) {
      queueWaveBalloon(
        "blue",
        -camoBlueSpacing * index,
        balloonSpeed * blueBalloonSpeedMultiplier,
        0,
      );
      pendingWaveSpawns[pendingWaveSpawns.length - 1].options = {
        isCamo: true,
        leakDamage: 2,
      };
    }

    for (let index = 0; index < greenCount; index += 1) {
      queueWaveBalloon("green", -greenSpacing * index, balloonSpeed, secondWaveDelay);
      pendingWaveSpawns[pendingWaveSpawns.length - 1].options = {
        leakDamage: 3,
      };
    }

    for (let index = 0; index < denseRedCount; index += 1) {
      queueWaveBalloon("red", -denseSpacing * index, balloonSpeed, thirdWaveDelay);
    }

    for (let index = 0; index < denseBlueCount; index += 1) {
      queueWaveBalloon(
        "blue",
        -denseSpacing * index,
        balloonSpeed * blueBalloonSpeedMultiplier,
        fourthWaveDelay,
      );
    }

    leadDistance = 0;
    lastTimestamp = 0;
    waveActive = true;
    flushPendingWaveSpawns();
    updateBalloons();
    return;
  } else {
    const greenCount = 70;
    const greenSpacing = 4.5;

    activeBalloonCount = greenCount;
    activeBalloonSpacing = greenSpacing;
    activeWaveTailDistance = greenSpacing * (greenCount - 1);

    for (let index = 0; index < greenCount; index += 1) {
      addWaveBalloon("green", -greenSpacing * index, balloonSpeed, {
        leakDamage: 3,
      });

      if (index < greenCount - 1) {
        addWaveBalloon(
          "blue",
          (-greenSpacing * index) - (greenSpacing / 2),
          balloonSpeed * blueBalloonSpeedMultiplier,
        );
      }
    }

    leadDistance = 0;
    lastTimestamp = 0;
    waveActive = true;
    updateBalloons();
    return;
  }

  activeWaveTailDistance = activeBalloonSpacing * (activeBalloonCount - 1);

  for (let index = 0; index < activeBalloonCount; index += 1) {
    addWaveBalloon(balloonType, -activeBalloonSpacing * index, activeWaveBalloonSpeed);
  }

  leadDistance = 0;
  lastTimestamp = 0;
  waveActive = true;
  updateBalloons();
}

function stopWave() {
  isPlaying = false;
  waveActive = false;
  lastTimestamp = 0;
  waveElapsed = 0;
  pendingWaveSpawns = [];
  clearDarts();

  if (animationFrame) {
    cancelAnimationFrame(animationFrame);
    animationFrame = 0;
  }

  render();
}

function updateBalloons() {
  let visibleCount = 0;
  const exited = [];

  balloonEntities.forEach((balloon) => {
    const distance = balloon.distance;

    const point = getTrackPointAtDistance(distance);
    const leakDamage = balloon.leakDamage;

    if (distance >= trackLength || point.x - balloon.radius >= mapWidth) {
      health = Math.max(0, health - leakDamage);
      exited.push(balloon);

      if (health === 0) {
        loseGame();
      }
      return;
    }

    updateBalloonVisual(balloon);
    visibleCount += 1;
  });

  exited.forEach((balloon) => removeBalloon(balloon));

  if (gameOver) {
    render();
    return;
  }

  if (exited.length > 0) {
    render();
  }

  if (!visibleCount && balloonEntities.length === 0 && pendingWaveSpawns.length === 0) {
    finishWave();
  }
}

function updateMonkeys(delta) {
  monkeyEntities.forEach((monkey) => {
    monkey.cooldown = Math.max(0, monkey.cooldown - delta);

    if (monkey.cooldown > 0) {
      return;
    }

    const target = balloonEntities
      .filter((balloon) => {
        if (balloon.distance < 0 || balloon.distance > trackLength) {
          return false;
        }

        if (balloon.isCamo && !monkey.canDetectCamo) {
          return false;
        }

        if (isBalloonImmuneToTower(balloon, monkey)) {
          return false;
        }

        const dx = balloon.x - monkey.x;
        const dy = balloon.y - monkey.y;
        return Math.hypot(dx, dy) <= monkey.range;
      })
      .sort((a, b) => b.distance - a.distance)[0];

    if (!target) {
      return;
    }

    const projectileType = monkey.type === "Bomb Shooter" ? "bomb" : "dart";
    const trajectory = getLeadVelocity(monkey, target, monkey.projectileSpeed ?? dartSpeed);
    const element = projectileType === "bomb" ? createBombProjectile() : createDart();
    element.setAttribute(
      "transform",
      `translate(${trajectory.originX} ${trajectory.originY}) rotate(${(trajectory.angle * 180) / Math.PI})`,
    );
    dartLayer.append(element);

    dartEntities.push({
      id: dartId += 1,
      element,
      x: trajectory.originX,
      y: trajectory.originY,
      sourceMonkeyId: monkey.id,
      originMonkeyX: monkey.x,
      originMonkeyY: monkey.y,
      vx: trajectory.vx,
      vy: trajectory.vy,
      angle: trajectory.angle,
      projectileType,
      damage: monkey.damage,
      maxRange: monkey.range,
      pierceRemaining: monkey.pierce,
      ignoredBalloonIds: new Set(),
    });

    monkey.cooldown = getEffectiveAttackCooldown(monkey);
  });
}

function updateDarts(delta) {
  dartEntities = dartEntities.filter((dart) => {
    const previousX = dart.x;
    const previousY = dart.y;
    dart.x += dart.vx * delta;
    dart.y += dart.vy * delta;

    const hitCandidates = balloonEntities
      .filter((balloon) => (
        balloon.distance >= 0 &&
        balloon.distance <= trackLength &&
        !dart.ignoredBalloonIds.has(balloon.id) &&
        getSegmentDistanceToPoint(previousX, previousY, dart.x, dart.y, balloon.x, balloon.y) <= balloon.radius
      ))
      .sort((a, b) => a.distance - b.distance);

    const monkey = monkeyEntities.find((entry) => entry.id === dart.sourceMonkeyId);
    if (!monkey) {
      dart.element.remove();
      return false;
    }

    if (dart.projectileType === "bomb") {
      const impactTarget = hitCandidates[0];

      if (impactTarget) {
        const impactX = impactTarget.x;
        const impactY = impactTarget.y;
        applyBombExplosion(dart, monkey, impactX, impactY);
        dart.pierceRemaining = 0;
      }
    } else {
      hitCandidates.forEach((balloon) => {
        if (dart.pierceRemaining === 0) {
          return;
        }

        if (!balloonEntities.some((entry) => entry.id === balloon.id)) {
          return;
        }

        if (isBalloonImmuneToTower(balloon, monkey)) {
          dart.ignoredBalloonIds.add(balloon.id);
          return;
        }

        applyHitDamage(balloon, dart.damage, monkey, dart.ignoredBalloonIds);
        dart.pierceRemaining -= 1;
      });
    }

    const distanceFromMonkey = Math.hypot(dart.x - dart.originMonkeyX, dart.y - dart.originMonkeyY);

    if (distanceFromMonkey >= dart.maxRange || dart.pierceRemaining === 0) {
      dart.element.remove();
      return false;
    }

    dart.element.setAttribute(
      "transform",
      `translate(${dart.x} ${dart.y}) rotate(${(dart.angle * 180) / Math.PI})`,
    );
    return true;
  });
}

function step(timestamp) {
  if (!isPlaying || gameOver) {
    return;
  }

  if (!lastTimestamp) {
    lastTimestamp = timestamp;
    animationFrame = requestAnimationFrame(step);
    return;
  }

  const delta = (timestamp - lastTimestamp) / 1000;
  lastTimestamp = timestamp;
  waveElapsed += delta;
  flushPendingWaveSpawns();
  leadDistance += Math.max(...balloonEntities.map((balloon) => balloon.speed), balloonSpeed) * delta;
  balloonEntities.forEach((balloon) => {
    balloon.distance += balloon.speed * delta;
  });
  updateBalloons();
  updateRegrowBalloons(delta);
  updateMonkeys(delta);
  updateDarts(delta);

  if (waveActive && balloonEntities.length === 0 && pendingWaveSpawns.length === 0) {
    finishWave();
    return;
  }

  animationFrame = requestAnimationFrame(step);
}

cheatButton.addEventListener("click", () => {
  money += 1000;
  render();
});

cheatHealthButton.addEventListener("click", () => {
  health += 1000000;
  render();
});

autoplayButton.addEventListener("click", () => {
  if (gameOver) {
    return;
  }

  autoplayEnabled = !autoplayEnabled;
  render();
});

skipRoundButton.addEventListener("click", () => {
  if (gameOver) {
    return;
  }

  if (!waveActive) {
    advanceRoundIfNeeded();
    render();
    return;
  }

  finishWave();
});

tree.addEventListener("click", (event) => {
  event.stopPropagation();

  if (treeRemoved) {
    return;
  }

  treePromptOpen = true;
  render();
});

treeConfirmButton.addEventListener("click", (event) => {
  event.stopPropagation();

  if (money < treeRemovalCost) {
    return;
  }

  money -= treeRemovalCost;
  treeRemoved = true;
  treePromptOpen = false;
  render();
});

treeCancelButton.addEventListener("click", (event) => {
  event.stopPropagation();
  treePromptOpen = false;
  render();
});

monkeyButton.addEventListener("click", () => {
  if (money < monkeyCost) {
    return;
  }

  selectedTower = selectedTower === "monkey" ? null : "monkey";
  selectedMonkeyId = null;
  render();
});

bombButton.addEventListener("click", () => {
  if (money < bombShooterCost) {
    return;
  }

  selectedTower = selectedTower === "bomb" ? null : "bomb";
  selectedMonkeyId = null;
  render();
});

track.addEventListener("click", (event) => {
  if (treePromptOpen) {
    treePromptOpen = false;
    render();
  }

  if (gameOver) {
    return;
  }

  const selectedTowerCost = selectedTower === "bomb" ? bombShooterCost : monkeyCost;
  if (!selectedTower || money < selectedTowerCost) {
    selectedMonkeyId = null;
    render();
    return;
  }

  const point = getSvgPoint(event);
  if (!isPlacementValid(point)) {
    updatePlacementCursor(point);
    return;
  }

  const monkey = createTower(selectedTower, point.x, point.y);
  monkey.element.dataset.monkeyId = String(monkey.id);
  monkeyLayer.append(monkey.element);
  monkeyEntities.push(monkey);
  money -= selectedTowerCost;
  selectedTower = null;
  placementPoint = null;
  selectedMonkeyId = monkey.id;
  render();
});

track.addEventListener("pointermove", (event) => {
  updatePlacementCursor(getSvgPoint(event));
});

track.addEventListener("pointerleave", () => {
  track.classList.remove("is-placement-valid", "is-placement-invalid");
  placementPoint = null;
  renderMonkeySelection();
});

monkeyLayer.addEventListener("click", (event) => {
  if (gameOver) {
    return;
  }

  const monkeyElement = event.target.closest("[data-monkey-id]");

  if (!monkeyElement) {
    return;
  }

  event.stopPropagation();
  selectedTower = null;
  selectedMonkeyId = Number(monkeyElement.dataset.monkeyId);
  render();
});

upgradeSpeedButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (!monkey || monkey.speedTier >= 1 || money < monkeySpeedUpgradeCost || gameOver) {
    return;
  }

  money -= monkeySpeedUpgradeCost;
  monkey.spent += monkeySpeedUpgradeCost;
  monkey.attackCooldown = monkeyCooldown * 0.8;
  monkey.speedTier = 1;
  monkey.cooldown = Math.min(monkey.cooldown, monkey.attackCooldown);
  render();
});

upgradeSpeedTwoButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.speedTier < 1 ||
    monkey.speedTier >= 2 ||
    money < monkeySpeedUpgradeTwoCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeySpeedUpgradeTwoCost;
  monkey.spent += monkeySpeedUpgradeTwoCost;
  monkey.attackCooldown = monkeyCooldown * 0.25;
  monkey.speedTier = 2;
  monkey.cooldown = Math.min(monkey.cooldown, monkey.attackCooldown);
  render();
});

upgradeInspirationButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.speedTier < 2 ||
    monkey.canInspire ||
    money < monkeyInspirationUpgradeCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeyInspirationUpgradeCost;
  monkey.spent += monkeyInspirationUpgradeCost;
  monkey.canInspire = true;
  render();
});

upgradeInspirererButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    !monkey.canInspire ||
    monkey.hasGlobalInspiration ||
    money < monkeyInspirererUpgradeCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeyInspirererUpgradeCost;
  monkey.spent += monkeyInspirererUpgradeCost;
  monkey.hasGlobalInspiration = true;
  render();
});

upgradeOneButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (!monkey || monkey.upgradeTier >= 1 || money < monkeyUpgradeOneCost || gameOver) {
    return;
  }

  money -= monkeyUpgradeOneCost;
  monkey.spent += monkeyUpgradeOneCost;
  monkey.range = monkeyRange * 1.25;
  monkey.upgradeTier = 1;
  render();
});

upgradeDamageButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (!monkey || monkey.damageTier >= 1 || money < monkeyDamageUpgradeCost || gameOver) {
    return;
  }

  money -= monkeyDamageUpgradeCost;
  monkey.spent += monkeyDamageUpgradeCost;
  monkey.damage = 2;
  monkey.damageTier = 1;
  render();
});

upgradeDamageTwoButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.damageTier < 1 ||
    monkey.damageTier >= 2 ||
    money < monkeyDamageUpgradeTwoCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeyDamageUpgradeTwoCost;
  monkey.spent += monkeyDamageUpgradeTwoCost;
  monkey.damage = 3;
  monkey.damageTier = 2;
  render();
});

upgradeHotButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.damageTier < 2 ||
    monkey.hasHotDarts ||
    money < monkeyHotDartsUpgradeCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeyHotDartsUpgradeCost;
  monkey.spent += monkeyHotDartsUpgradeCost;
  monkey.damage += 2;
  monkey.hasHotDarts = true;
  monkey.canHitLead = true;
  render();
});

upgradeTwoButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.upgradeTier < 1 ||
    monkey.upgradeTier >= 2 ||
    money < monkeyUpgradeTwoCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeyUpgradeTwoCost;
  monkey.spent += monkeyUpgradeTwoCost;
  monkey.range = monkeyRange * 1.5;
  monkey.upgradeTier = 2;
  render();
});

upgradeCamoButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.upgradeTier < 2 ||
    monkey.canDetectCamo ||
    money < monkeyCamoUpgradeCost ||
    gameOver
  ) {
    return;
  }

  money -= monkeyCamoUpgradeCost;
  monkey.spent += monkeyCamoUpgradeCost;
  monkey.canDetectCamo = true;
  render();
});

upgradeBiggerBombsButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (
    !monkey ||
    monkey.type !== "Bomb Shooter" ||
    monkey.hasBiggerBombs ||
    money < bombBiggerBombsUpgradeCost ||
    gameOver
  ) {
    return;
  }

  money -= bombBiggerBombsUpgradeCost;
  monkey.spent += bombBiggerBombsUpgradeCost;
  monkey.damage = 4;
  monkey.explosionRadius = bombExplosionRadius * 2;
  monkey.hasBiggerBombs = true;
  render();
});

sellTowerButton.addEventListener("click", () => {
  const monkey = monkeyEntities.find((entry) => entry.id === selectedMonkeyId);

  if (!monkey || gameOver) {
    return;
  }

  money += Math.floor(monkey.spent * towerSellMultiplier);
  selectedMonkeyId = null;
  removeTower(monkey);
  render();
});

playButton.addEventListener("click", () => {
  if (gameOver) {
    return;
  }

  if (!waveActive) {
    startCurrentRound();
    return;
  }

  setPlaybackState(!isPlaying);
});

restartButton.addEventListener("click", () => {
  resetGame();
});

render();
