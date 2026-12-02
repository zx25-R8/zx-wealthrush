const viewButtons = document.querySelectorAll("[data-view-target]");
const pageViews = document.querySelectorAll("[data-page-view]");
const touchTooltip = document.createElement("div");
let touchTooltipTimer;
let touchTooltipTarget;
touchTooltip.className = "touch-tooltip";
touchTooltip.setAttribute("role", "tooltip");
touchTooltip.hidden = true;
document.body.append(touchTooltip);

const hideTouchTooltip = () => {
  touchTooltip.hidden = true;
  touchTooltip.classList.remove("is-visible");
  touchTooltipTarget = undefined;
};

const positionTouchTooltip = () => {
  if (
    !touchTooltipTarget ||
    !touchTooltipTarget.isConnected ||
    touchTooltipTarget.getClientRects().length === 0
  ) {
    hideTouchTooltip();
    return;
  }

  const targetBounds = touchTooltipTarget.getBoundingClientRect();
  const tooltipBounds = touchTooltip.getBoundingClientRect();
  const margin = 12;
  const left = Math.max(
    margin,
    Math.min(
      targetBounds.left + (targetBounds.width - tooltipBounds.width) / 2,
      window.innerWidth - tooltipBounds.width - margin,
    ),
  );
  const belowTarget = targetBounds.bottom + 8;
  const top = belowTarget + tooltipBounds.height <= window.innerHeight - margin
    ? belowTarget
    : Math.max(margin, targetBounds.top - tooltipBounds.height - 8);

  touchTooltip.style.left = `${left}px`;
  touchTooltip.style.top = `${top}px`;
};

const showTouchTooltip = (target) => {
  if (
    !target.isConnected ||
    target.getClientRects().length === 0 ||
    (target instanceof HTMLButtonElement && target.disabled)
  ) {
    hideTouchTooltip();
    return;
  }

  window.clearTimeout(touchTooltipTimer);
  touchTooltipTarget = target;
  touchTooltip.textContent = target.dataset.tooltip;
  touchTooltip.hidden = false;
  positionTouchTooltip();
  requestAnimationFrame(() => {
    if (touchTooltipTarget === target && !touchTooltip.hidden) {
      touchTooltip.classList.add("is-visible");
    }
  });
};

const setTooltipDescription = (element, description) => {
  element.dataset.tooltip = description;
  element.setAttribute("aria-description", description);
  if (!(element instanceof HTMLButtonElement)) {
    element.title = description;
  }
};

document.querySelectorAll("[data-tooltip]").forEach((element) => {
  if (element instanceof HTMLElement) {
    setTooltipDescription(element, element.dataset.tooltip);
  }
});

document.addEventListener(
  "pointerdown",
  (event) => {
    if (event.pointerType !== "touch") {
      return;
    }

    const target = event.target;
    if (!(target instanceof Element)) {
      return;
    }
    const tooltipTarget = target.closest("[data-tooltip]");
    if (!(tooltipTarget instanceof HTMLElement)) {
      hideTouchTooltip();
      return;
    }

    showTouchTooltip(tooltipTarget);
    touchTooltipTimer = window.setTimeout(() => {
      hideTouchTooltip();
    }, 2400);
  },
  true,
);

document.addEventListener("pointerover", (event) => {
  if (event.pointerType === "touch") {
    return;
  }

  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const tooltipTarget = target.closest("[data-tooltip]");
  if (tooltipTarget instanceof HTMLElement) {
    showTouchTooltip(tooltipTarget);
  }
});

document.addEventListener("pointerout", (event) => {
  const target = event.target;
  const relatedTarget = event.relatedTarget;
  if (
    touchTooltipTarget &&
    target instanceof Element &&
    touchTooltipTarget.contains(target) &&
    (!(relatedTarget instanceof Node) ||
      !touchTooltipTarget.contains(relatedTarget))
  ) {
    hideTouchTooltip();
  }
});

document.addEventListener("focusin", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const tooltipTarget = target.closest("[data-tooltip]");
  if (tooltipTarget instanceof HTMLElement) {
    showTouchTooltip(tooltipTarget);
  }
});

document.addEventListener("focusout", (event) => {
  const target = event.target;
  const relatedTarget = event.relatedTarget;
  if (
    touchTooltipTarget &&
    target instanceof Element &&
    touchTooltipTarget.contains(target) &&
    (!(relatedTarget instanceof Node) ||
      !touchTooltipTarget.contains(relatedTarget))
  ) {
    hideTouchTooltip();
  }
});

window.addEventListener("resize", positionTouchTooltip);
window.addEventListener("scroll", positionTouchTooltip, true);

document.addEventListener("click", (event) => {
  const clickedElement = event.target;
  if (!(clickedElement instanceof Element)) {
    return;
  }
  const button = clickedElement.closest("[data-view-target]");
  if (!button) {
    return;
  }

  const viewId = button.getAttribute("data-view-target");
  const targetView = document.getElementById(viewId);
  if (!targetView || !targetView.hasAttribute("data-page-view")) {
    throw new Error(`Unknown page view: ${viewId}`);
  }

  pageViews.forEach((view) => {
    view.hidden = view !== targetView;
  });
  viewButtons.forEach((tab) => {
    tab.setAttribute("aria-pressed", String(tab === button));
  });
});
const levelExperience = [100, 250, 430, 590, 720, 880, 760, 1100, 1250, 1500];
const levelLabel = document.getElementById("sapling-level");
const xpLabel = document.getElementById("sapling-xp");
const experienceGuideList = document.getElementById("experience-guide-list");
const experienceGuideMore = document.getElementById("experience-guide-more");
const experienceBar = document.getElementById("experience-bar");
const experienceProgress = document.getElementById("experience-progress");
const headerMoneyBalanceLabel = document.getElementById("header-money-balance");
const headerCreditsLabel = document.getElementById("header-credits");
const shopCreditsLabel = document.getElementById("shop-credit-balance");
const shopTokensLabel = document.getElementById("shop-token-balance");
const buySpinTokenPackButton = document.getElementById("buy-spin-token-pack");
const shopPurchaseStatus = document.getElementById("shop-purchase-status");
const plantShopCatalog = document.getElementById("plant-shop-catalog");
const plantShopStatus = document.getElementById("plant-shop-status");
const wheelTokensLabel = document.getElementById("wheel-token-balance");
const prizeWheel = document.getElementById("prize-wheel");
const wheelSpinButton = document.getElementById("spin-wheel-button");
const wheelStatus = document.getElementById("wheel-status");
const plantScene = document.getElementById("plant-scene");
const plantArt = document.getElementById("plant-art");
const plantLevelLeaves = document.getElementById("plant-level-leaves");
const plantGrowthStageLabel = document.getElementById("plant-growth-stage");
const plantUpgradeSummary = document.getElementById("plant-upgrade-summary");
const plantMutationSummary = document.getElementById("plant-mutation-summary");
const budgetItemForm = document.getElementById("budget-item-form");
const budgetItemName = document.getElementById("budget-item-name");
const budgetItemPrice = document.getElementById("budget-item-price");
const budgetItemUses = document.getElementById("budget-item-uses");
const budgetItemUsefulness = document.getElementById("budget-item-usefulness");
const budgetItemList = document.getElementById("budget-item-list");
const budgetStatus = document.getElementById("budget-status");
const budgetChatBalance = document.getElementById("budget-chat-balance");
const budgetChatForm = document.getElementById("budget-chat-form");
const budgetGoalInput = document.getElementById("budget-goal");
const budgetChatLog = document.getElementById("budget-chat-log");
const moneyHelpForm = document.getElementById("money-help-form");
const moneyHelpQuestion = document.getElementById("money-help-question");
const moneyHelpChatLog = document.getElementById("money-help-chat-log");
const plantActionNotice = document.getElementById("plant-care-notice");
const plantInventoryToggle = document.getElementById("plant-inventory-toggle");
const plantInventoryCount = document.getElementById("plant-inventory-count");
const plantInventoryPanel = document.getElementById("plant-inventory-panel");
const plantInventoryEmpty = document.getElementById("plant-inventory-empty");
const plantInventoryList = document.getElementById("plant-inventory-list");
const plantInventoryStatus = document.getElementById("plant-inventory-status");
const marketCashBalanceLabel = document.getElementById("market-cash-balance");
const marketPortfolioValueLabel = document.getElementById("market-portfolio-value");
const marketHoldingsEmpty = document.getElementById("market-holdings-empty");
const marketHoldingsList = document.getElementById("market-holdings-list");
const marketModeDescription = document.getElementById("market-mode-description");
const marketStatus = document.getElementById("market-status");
const marketStockList = document.getElementById("market-stock-list");
const marketModeButtons = document.querySelectorAll("[data-market-mode]");
const settingsBackgroundColorInput = document.getElementById("settings-background-color");
const settingsStatus = document.getElementById("settings-status");
const musicTrackInput = document.getElementById("music-track");
const musicVolumeInput = document.getElementById("music-volume");
const playMusicButton = document.getElementById("play-music-button");
const stopMusicButton = document.getElementById("stop-music-button");
const musicStatus = document.getElementById("music-status");
const wateringUsesLabel = document.getElementById("watering-uses");
const fertilizerUsesLabel = document.getElementById("fertilizer-uses");
const dailyAllowanceInput = document.getElementById("daily-allowance");
const dailySpendingSummary = document.getElementById("daily-spending-summary");
const dailySpendingMeter = document.getElementById("daily-spending-meter");
const dailySpendingProgress = document.getElementById("daily-spending-progress");
const dailyWarning = document.getElementById("daily-warning");
const storageWarning = document.getElementById("storage-warning");
const balanceButtons = document.querySelectorAll("[data-balance-change]");
const balanceAmountInputs = document.querySelectorAll(".balance-amount");
const plantActionButtons = document.querySelectorAll("[data-plant-care]");
const dashboardMissions = document.getElementById("dashboard-missions");
const dashboardActivities = document.getElementById("dashboard-activities");
const dashboardActivityEmpty = document.getElementById("dashboard-activity-empty");
const dashboardStatus = document.getElementById("dashboard-status");
const moneyStateStorageKey = "wealthrush.money-state.v1";
const settingsStorageKey = "wealthrush.settings.v1";
const budgetItemsStorageKey = "wealthrush.budget-items.v1";
const dashboardActivitiesStorageKey = "wealthrush.dashboard-activities.v1";
const defaultDailyAllowance = 50;
const dailyMissionReward = 5;
const dailyMissionIds = ["deposit", "budget", "water"];
const dashboardActivityLimit = 5;
const spinTokenPackSize = 1;
const spinTokenPackCost = 10;
const tokensPerWheelSpin = 1;
const musicTrackIds = [
  "rain",
  "waterfall",
  "bamboo-drips",
  "piano",
];
const marketAssets = [
  {
    id: "sprout-labs",
    name: "Sprout Labs",
    symbol: "SPRT",
    description: "A made-up company that sells garden tools.",
    startingPrice: 12.5,
    volatility: 0.04,
  },
  {
    id: "sunbeam-energy",
    name: "Sunbeam Energy",
    symbol: "SUNB",
    description: "A fictional company that makes solar panels.",
    startingPrice: 24.75,
    volatility: 0.03,
  },
  {
    id: "riverstone-foods",
    name: "Riverstone Foods",
    symbol: "RIVR",
    description: "A pretend business that grows and sells food.",
    startingPrice: 41.2,
    volatility: 0.025,
  },
];
const defaultMarketHoldings = () =>
  Object.fromEntries(marketAssets.map((asset) => [asset.id, 0]));
const defaultMarketAverageBuyPrices = () =>
  Object.fromEntries(marketAssets.map((asset) => [asset.id, 0]));
const defaultMarketPrices = () =>
  Object.fromEntries(
    marketAssets.map((asset) => [asset.id, asset.startingPrice]),
  );
const marketPriceHistoryLimit = 30;
const marketDividendPerShare = 0.01;
const marketPurchaseScenarios = [
  {
    direction: "drop",
    message: "A surprise production delay makes investors nervous.",
  },
  {
    direction: "drop",
    message: "The company reports a weaker-than-expected sales update.",
  },
  {
    direction: "drop",
    message: "A key order is unexpectedly cancelled.",
  },
  {
    direction: "rise",
    message: "A popular new product brings in surprise orders.",
  },
];
const defaultMarketPriceHistory = () =>
  Object.fromEntries(
    marketAssets.map((asset) => [asset.id, [asset.startingPrice]]),
  );
const marketPriceHistoryFromPrices = (prices) =>
  Object.fromEntries(
    marketAssets.map((asset) => [
      asset.id,
      [prices[asset.id] ?? asset.startingPrice],
    ]),
  );
const defaultAppSettings = () => ({
  backgroundColor: "#f7f6ef",
  backgroundImage: "",
  resetBackgroundOnRefresh: true,
  musicTrack: "rain",
  musicVolume: 0.35,
});
const isValidAppSettings = (settings) =>
  settings &&
  /^#[0-9a-f]{6}$/i.test(settings.backgroundColor) &&
  (settings.resetBackgroundOnRefresh === undefined ||
    typeof settings.resetBackgroundOnRefresh === "boolean") &&
  musicTrackIds.includes(settings.musicTrack) &&
  Number.isFinite(settings.musicVolume) &&
  settings.musicVolume >= 0 &&
  settings.musicVolume <= 1;
const hasMarketAssetKeys = (values) =>
  values &&
  typeof values === "object" &&
  !Array.isArray(values) &&
  Object.keys(values).length === marketAssets.length &&
  marketAssets.every((asset) =>
    Object.prototype.hasOwnProperty.call(values, asset.id),
  );
const isValidMarketHoldings = (holdings) =>
  hasMarketAssetKeys(holdings) &&
  Object.values(holdings).every(
    (shares) => Number.isSafeInteger(shares) && shares >= 0,
  );
const isValidMarketAverageBuyPrices = (prices) =>
  hasMarketAssetKeys(prices) &&
  Object.values(prices).every((price) => Number.isFinite(price) && price >= 0);
const isValidMarketPrices = (prices) =>
  hasMarketAssetKeys(prices) &&
  Object.values(prices).every((price) => Number.isFinite(price) && price > 0);
const isValidMarketPriceHistory = (history) =>
  hasMarketAssetKeys(history) &&
  Object.values(history).every(
    (prices) =>
      Array.isArray(prices) &&
      prices.length >= 1 &&
      prices.length <= marketPriceHistoryLimit &&
      prices.every((price) => Number.isFinite(price) && price > 0),
  );
const defaultPlantInventory = () => ({
  liquidFeed: 0,
  slowReleasePellets: 0,
  superBloom: 0,
  bioActiveSoil: 0,
  growthTonic: 0,
  soilLoam: 0,
  soilCompost: 0,
  soilBioActive: 0,
  rootGrowth1: 0,
  rootGrowth2: 0,
  rootGrowth3: 0,
  canopy1: 0,
  canopy2: 0,
  canopy3: 0,
  mycorrhizae: 0,
  grafting: 0,
});
const defaultPlantUpgrades = () => ({
  soilTier: 0,
  rootTier: 0,
  canopyTier: 0,
  fertilizerTier: 0,
  mycorrhizae: false,
  grafted: false,
  sunlightUpdatedAt: Date.now(),
  fertilizerBoostStartedAt: 0,
  fertilizerBoostUntil: 0,
});
const isValidPlantUpgrades = (upgrades) =>
  upgrades &&
  Number.isSafeInteger(upgrades.soilTier) &&
  upgrades.soilTier >= 0 &&
  upgrades.soilTier <= 3 &&
  Number.isSafeInteger(upgrades.rootTier) &&
  upgrades.rootTier >= 0 &&
  upgrades.rootTier <= 3 &&
  Number.isSafeInteger(upgrades.canopyTier) &&
  upgrades.canopyTier >= 0 &&
  upgrades.canopyTier <= 3 &&
  (upgrades.fertilizerTier === undefined ||
    (Number.isSafeInteger(upgrades.fertilizerTier) &&
      upgrades.fertilizerTier >= 0 &&
      upgrades.fertilizerTier <= 3)) &&
  typeof upgrades.mycorrhizae === "boolean" &&
  typeof upgrades.grafted === "boolean" &&
  Number.isSafeInteger(upgrades.sunlightUpdatedAt) &&
  upgrades.sunlightUpdatedAt >= 0 &&
  Number.isSafeInteger(upgrades.fertilizerBoostStartedAt) &&
  upgrades.fertilizerBoostStartedAt >= 0 &&
  Number.isSafeInteger(upgrades.fertilizerBoostUntil) &&
  upgrades.fertilizerBoostUntil >= 0;
const isValidPlantInventory = (inventory) =>
  inventory &&
  Object.values(inventory).every(
    (count) => Number.isSafeInteger(count) && count >= 0,
  );
const singaporeDateParts = (date = new Date()) =>
  Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Singapore",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(date)
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, Number(part.value)]),
  );
const todayDateKey = () => {
  const { year, month, day } = singaporeDateParts();
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};
const defaultMoneyState = () => ({
  balance: 0,
  allowance: defaultDailyAllowance,
  dailySpent: 0,
  date: todayDateKey(),
  credits: 0,
  creditRemainder: 0,
  plantLevel: 1,
  plantExperience: 0,
  lastRewardedPlantMilestone: 0,
  wateringUsesToday: 0,
  fertilizerUsesToday: 0,
  dailyMissions: {
    date: todayDateKey(),
    completed: [],
  },
  tokens: 0,
  betterSoilBags: 0,
  inventory: defaultPlantInventory(),
  plantUpgrades: defaultPlantUpgrades(),
  marketCash: 1000,
  marketHoldings: defaultMarketHoldings(),
  marketAverageBuyPrices: defaultMarketAverageBuyPrices(),
  marketPrices: defaultMarketPrices(),
  marketPriceHistory: defaultMarketPriceHistory(),
});
const isValidMoneyState = (state) =>
  state &&
  Number.isFinite(state.balance) &&
  state.balance >= 0 &&
  Number.isFinite(state.allowance) &&
  state.allowance > 0 &&
  Number.isFinite(state.dailySpent) &&
  state.dailySpent >= 0 &&
  (state.credits === undefined || Number.isFinite(state.credits)) &&
  (state.creditRemainder === undefined ||
    (Number.isFinite(state.creditRemainder) && state.creditRemainder >= 0 && state.creditRemainder < 1)) &&
  (state.plantLevel === undefined || (Number.isSafeInteger(state.plantLevel) && state.plantLevel >= 1)) &&
  (state.plantExperience === undefined ||
    (Number.isSafeInteger(state.plantExperience) && state.plantExperience >= 0)) &&
  (state.lastRewardedPlantMilestone === undefined ||
    (Number.isSafeInteger(state.lastRewardedPlantMilestone) &&
      state.lastRewardedPlantMilestone >= 0 &&
      state.lastRewardedPlantMilestone % 10 === 0)) &&
  (state.wateringUsesToday === undefined ||
    (Number.isSafeInteger(state.wateringUsesToday) && state.wateringUsesToday >= 0 && state.wateringUsesToday <= 5)) &&
  (state.fertilizerUsesToday === undefined ||
    (Number.isSafeInteger(state.fertilizerUsesToday) && state.fertilizerUsesToday >= 0 && state.fertilizerUsesToday <= 5)) &&
  (state.dailyMissions === undefined ||
    (state.dailyMissions &&
      /^\d{4}-\d{2}-\d{2}$/.test(state.dailyMissions.date) &&
      Array.isArray(state.dailyMissions.completed) &&
      state.dailyMissions.completed.every((id) => dailyMissionIds.includes(id)) &&
      new Set(state.dailyMissions.completed).size === state.dailyMissions.completed.length)) &&
  (state.tokens === undefined || (Number.isSafeInteger(state.tokens) && state.tokens >= 0)) &&
  (state.betterSoilBags === undefined ||
    (Number.isSafeInteger(state.betterSoilBags) && state.betterSoilBags >= 0)) &&
  (state.inventory === undefined || isValidPlantInventory(state.inventory)) &&
  (state.plantUpgrades === undefined || isValidPlantUpgrades(state.plantUpgrades)) &&
  (state.marketCash === undefined ||
    (Number.isFinite(state.marketCash) && state.marketCash >= 0)) &&
  (state.marketHoldings === undefined ||
    isValidMarketHoldings(state.marketHoldings)) &&
  (state.marketAverageBuyPrices === undefined ||
    isValidMarketAverageBuyPrices(state.marketAverageBuyPrices)) &&
  (state.marketPrices === undefined || isValidMarketPrices(state.marketPrices)) &&
  (state.marketPriceHistory === undefined ||
    isValidMarketPriceHistory(state.marketPriceHistory)) &&
  /^\d{4}-\d{2}-\d{2}$/.test(state.date);
let persistenceAvailable = true;
let moneyState;
let budgetItems = [];
let budgetStorageAvailable = true;
let appSettings = defaultAppSettings();
let settingsPersistenceAvailable = true;

const showStorageWarning = (message, error) => {
  storageWarning.textContent = message;
  storageWarning.hidden = false;
  console.error(message, error);
};

const showBudgetStatus = (message, isError = false) => {
  budgetStatus.textContent = message;
  budgetStatus.hidden = message === "";
  budgetStatus.classList.toggle("is-error", isError);
};

const isValidBudgetItem = (item) =>
  item &&
  typeof item.name === "string" &&
  item.name.trim().length > 0 &&
  item.name.length <= 60 &&
  Number.isFinite(item.price) &&
  item.price > 0 &&
  Number.isSafeInteger(item.expectedUses) &&
  item.expectedUses > 0 &&
  Number.isSafeInteger(item.usefulness) &&
  item.usefulness >= 1 &&
  item.usefulness <= 5;

try {
  const storedState = window.localStorage.getItem(moneyStateStorageKey);
  if (storedState === null) {
    moneyState = defaultMoneyState();
  } else {
    const parsedState = JSON.parse(storedState);
    if (!isValidMoneyState(parsedState)) {
      throw new Error("Saved money data has an invalid format.");
    }
    delete parsedState.wheelSpinsToday;
    moneyState = {
      ...parsedState,
      credits: parsedState.credits ?? 0,
      creditRemainder: parsedState.creditRemainder ?? 0,
      plantLevel: parsedState.plantLevel ?? 1,
      plantExperience: parsedState.plantExperience ?? 0,
      lastRewardedPlantMilestone:
        parsedState.lastRewardedPlantMilestone ??
        Math.floor((parsedState.plantLevel ?? 1) / 10) * 10,
      wateringUsesToday: parsedState.wateringUsesToday ?? 0,
      fertilizerUsesToday: parsedState.fertilizerUsesToday ?? 0,
      dailyMissions: parsedState.dailyMissions ?? {
        date: todayDateKey(),
        completed: [],
      },
      tokens: parsedState.tokens ?? 0,
      betterSoilBags: parsedState.betterSoilBags ?? 0,
      inventory: {
        ...defaultPlantInventory(),
        ...parsedState.inventory,
      },
      plantUpgrades: {
        ...defaultPlantUpgrades(),
        ...parsedState.plantUpgrades,
      },
      marketCash: parsedState.marketCash ?? 1000,
      marketHoldings: {
        ...defaultMarketHoldings(),
        ...parsedState.marketHoldings,
      },
      marketAverageBuyPrices: {
        ...defaultMarketAverageBuyPrices(),
        ...parsedState.marketAverageBuyPrices,
      },
      marketPrices: {
        ...defaultMarketPrices(),
        ...parsedState.marketPrices,
      },
      marketPriceHistory:
        parsedState.marketPriceHistory ??
        marketPriceHistoryFromPrices({
          ...defaultMarketPrices(),
          ...parsedState.marketPrices,
        }),
    };
  }

} catch (error) {
  persistenceAvailable = false;
  moneyState = defaultMoneyState();
  showStorageWarning(
    "Saved money data couldn't be loaded. Changes won't persist after this session.",
    error,
  );
}

try {
  const savedSettings = window.localStorage.getItem(settingsStorageKey);
  if (savedSettings !== null) {
    const parsedSettings = JSON.parse(savedSettings);
    if (!isValidAppSettings(parsedSettings)) {
      throw new Error("Saved appearance settings have an invalid format.");
    }
    appSettings = {
      ...defaultAppSettings(),
      ...parsedSettings,
    };
  }
  if (appSettings.resetBackgroundOnRefresh) {
    appSettings.backgroundColor = "#f7f6ef";
    appSettings.backgroundImage = "";
    window.localStorage.setItem(
      settingsStorageKey,
      JSON.stringify(appSettings),
    );
  }
} catch (error) {
  settingsPersistenceAvailable = false;
  appSettings = defaultAppSettings();
  settingsStatus.textContent =
    "Saved settings couldn't be loaded. Your choices won't be saved this time.";
  settingsStatus.classList.add("is-error");
  console.error("Saved settings couldn't be loaded.", error);
}

try {
  const savedBudgetItems = window.localStorage.getItem(budgetItemsStorageKey);
  if (savedBudgetItems !== null) {
    const parsedBudgetItems = JSON.parse(savedBudgetItems);
    if (!Array.isArray(parsedBudgetItems) || !parsedBudgetItems.every(isValidBudgetItem)) {
      throw new Error("Saved planner items have an invalid format.");
    }
    budgetItems = parsedBudgetItems;
  }
} catch (error) {
  budgetStorageAvailable = false;
  showBudgetStatus(
    "Saved planner items couldn't be loaded. Your list can be used for this visit but won't be saved.",
    true,
  );
  console.error("Saved planner items couldn't be loaded.", error);
}

let dashboardActivityItems = [];
let dashboardActivityStorageAvailable = true;
const isValidDashboardActivity = (activity) =>
  activity &&
  typeof activity.description === "string" &&
  activity.description.trim().length > 0 &&
  Number.isSafeInteger(activity.at) &&
  activity.at >= 0 &&
  activity.at <= 8640000000000000;
try {
  const savedActivities = window.localStorage.getItem(dashboardActivitiesStorageKey);
  if (savedActivities !== null) {
    const parsedActivities = JSON.parse(savedActivities);
    if (!Array.isArray(parsedActivities) || !parsedActivities.every(isValidDashboardActivity)) {
      throw new Error("Saved dashboard activity has an invalid format.");
    }
    dashboardActivityItems = parsedActivities;
  }
} catch (error) {
  dashboardActivityStorageAvailable = false;
  dashboardStatus.textContent =
    "Saved activity couldn't be loaded. New activity won't be saved this time.";
  dashboardStatus.hidden = false;
  dashboardStatus.classList.add("is-error");
  console.error("Saved dashboard activity couldn't be loaded.", error);
}

const saveMoneyState = () => {
  if (!persistenceAvailable) {
    return false;
  }

  try {
    window.localStorage.setItem(moneyStateStorageKey, JSON.stringify(moneyState));
    return true;
  } catch (error) {
    persistenceAvailable = false;
    showStorageWarning(
      "Money data couldn't be saved. Changes won't persist after this session.",
      error,
    );
    return false;
  }
};

const saveBudgetItems = () => {
  if (!budgetStorageAvailable) {
    return false;
  }

  try {
    window.localStorage.setItem(budgetItemsStorageKey, JSON.stringify(budgetItems));
    return true;
  } catch (error) {
    budgetStorageAvailable = false;
    showBudgetStatus("Planner items couldn't be saved. They'll be lost when you leave this page.", true);
    console.error("Planner items couldn't be saved.", error);
    return false;
  }
};

if (moneyState.date !== todayDateKey()) {
  moneyState.dailySpent = 0;
  moneyState.wateringUsesToday = 0;
  moneyState.fertilizerUsesToday = 0;
  moneyState.date = todayDateKey();
  saveMoneyState();
}

if (moneyState.dailySpent !== 0) {
  moneyState.dailySpent = 0;
  saveMoneyState();
}

dailyAllowanceInput.value = moneyState.allowance.toFixed(2);

const moneyFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const numberFormatter = new Intl.NumberFormat("en-US", {
  maximumFractionDigits: 2,
});
const formatMoney = (amount) => moneyFormatter.format(amount);
const formatNumber = (number) => numberFormatter.format(number);

const updateMoneyBalance = () => {
  const balanceText = formatMoney(moneyState.balance);
  const creditsText = formatNumber(Number(moneyState.credits.toFixed(2)));
  const tokensText = formatNumber(moneyState.tokens);
  headerMoneyBalanceLabel.textContent = balanceText;
  headerCreditsLabel.textContent = creditsText;
  shopCreditsLabel.textContent = creditsText;
  shopTokensLabel.textContent = tokensText;
  wheelTokensLabel.textContent = tokensText;
  budgetChatBalance.textContent = `Your current balance is ${balanceText}.`;
  updateWheelSpinButtonState();
  renderPlantShopCatalog();
};

const missionDefinitions = [
  { id: "deposit", label: "Add money to your balance" },
  { id: "budget", label: "Add an idea to your budget" },
  { id: "water", label: "Water your plant once" },
];
const singaporeActivityTimeFormatter = new Intl.DateTimeFormat("en-SG", {
  timeZone: "Asia/Singapore",
  dateStyle: "medium",
  timeStyle: "short",
});

const showDashboardStatus = (message, isError = false) => {
  dashboardStatus.textContent = message;
  dashboardStatus.hidden = message === "";
  dashboardStatus.classList.toggle("is-error", isError);
};

const saveDashboardActivities = () => {
  if (!dashboardActivityStorageAvailable) {
    showDashboardStatus(
      "Activity couldn't be saved on this device. It will be lost after you leave.",
      true,
    );
    return false;
  }

  try {
    window.localStorage.setItem(
      dashboardActivitiesStorageKey,
      JSON.stringify(dashboardActivityItems),
    );
    return true;
  } catch (error) {
    dashboardActivityStorageAvailable = false;
    showDashboardStatus(
      "Activity couldn't be saved on this device. It will be lost after you leave.",
      true,
    );
    console.error("Dashboard activity couldn't be saved.", error);
    return false;
  }
};

const renderDashboardActivities = () => {
  const recentActivities = [...dashboardActivityItems]
    .sort((first, second) => second.at - first.at)
    .slice(0, dashboardActivityLimit);
  const activityRows = recentActivities.map((activity) => {
    const row = document.createElement("li");
    row.className = "dashboard-activity";
    const description = document.createElement("span");
    description.textContent = activity.description;
    const time = document.createElement("time");
    time.dateTime = new Date(activity.at).toISOString();
    time.textContent = singaporeActivityTimeFormatter.format(activity.at);
    row.replaceChildren(description, time);
    return row;
  });
  dashboardActivities.replaceChildren(...activityRows);
  dashboardActivityEmpty.hidden = activityRows.length > 0;
};

const recordDashboardActivity = (description) => {
  dashboardActivityItems.unshift({ description, at: Date.now() });
  saveDashboardActivities();
  renderDashboardActivities();
};

const ensureDailyMissionsAreCurrent = () => {
  const today = todayDateKey();
  if (moneyState.dailyMissions.date === today) {
    return false;
  }

  moneyState.dailyMissions = { date: today, completed: [] };
  saveMoneyState();
  return true;
};

const renderDailyMissions = () => {
  ensureDailyMissionsAreCurrent();
  missionDefinitions.forEach((mission) => {
    const completed = moneyState.dailyMissions.completed.includes(mission.id);
    const missionElement = dashboardMissions.querySelector(
      `[data-mission-id="${mission.id}"]`,
    );
    const count = document.getElementById(`mission-${mission.id}-count`);
    const progressBar = document.getElementById(`mission-${mission.id}-bar`);
    const progressFill = document.getElementById(`mission-${mission.id}-fill`);
    missionElement.classList.toggle("is-complete", completed);
    count.textContent = completed ? "✓ 1 / 1" : "0 / 1";
    progressBar.setAttribute("aria-valuenow", completed ? "1" : "0");
    progressFill.style.width = completed ? "100%" : "0%";
  });
};

const completeDailyMission = (missionId) => {
  ensureDailyMissionsAreCurrent();
  const mission = missionDefinitions.find((item) => item.id === missionId);
  if (!mission) {
    throw new Error(`Unknown daily mission: ${missionId}`);
  }
  if (moneyState.dailyMissions.completed.includes(missionId)) {
    return false;
  }

  moneyState.dailyMissions.completed.push(missionId);
  moneyState.credits =
    Math.round((moneyState.credits + dailyMissionReward) * 100) / 100;
  saveMoneyState();
  updateMoneyBalance();
  renderDailyMissions();
  showDashboardStatus(
    `Mission complete: ${mission.label}. You earned ${formatNumber(dailyMissionReward)} credits!`,
  );
  recordDashboardActivity(
    `Earned ${formatNumber(dailyMissionReward)} credits for completing a daily mission.`,
  );
  return true;
};

const setMarketStatus = (message, isError = false) => {
  marketStatus.textContent = message;
  marketStatus.classList.toggle("is-error", isError);
};

const setSettingsStatus = (message, isError = false) => {
  settingsStatus.textContent = message;
  settingsStatus.classList.toggle("is-error", isError);
};

const applyAppSettings = () => {
  const root = document.documentElement;
  root.style.setProperty("--page-background-color", appSettings.backgroundColor);
  root.style.setProperty(
    "--page-background-image",
    "none",
  );
  settingsBackgroundColorInput.value = appSettings.backgroundColor;
  musicTrackInput.value = appSettings.musicTrack;
  musicVolumeInput.value = String(appSettings.musicVolume);
};

const saveAppSettings = () => {
  if (!settingsPersistenceAvailable) {
    setSettingsStatus(
      "Settings changed for now, but this device can't save them.",
      true,
    );
    return false;
  }
  try {
    window.localStorage.setItem(
      settingsStorageKey,
      JSON.stringify(appSettings),
    );
  } catch (error) {
    settingsPersistenceAvailable = false;
    setSettingsStatus(
      "Settings couldn't be saved. They will reset when you leave this page.",
      true,
    );
    console.error("Settings couldn't be saved.", error);
    return false;
  }

  setSettingsStatus("Settings saved on this device.");
  return true;
};

let activeAudio = null;
const setMusicStatus = (message, isError = false) => {
  musicStatus.textContent = message;
  musicStatus.classList.toggle("is-error", isError);
};

const createNoiseBed = (audio, filterType, frequency, volume) => {
  const { context, masterGain } = audio;
  const buffer = context.createBuffer(1, context.sampleRate * 2, context.sampleRate);
  const samples = buffer.getChannelData(0);
  for (let index = 0; index < samples.length; index += 1) {
    samples[index] = Math.random() * 2 - 1;
  }

  const source = context.createBufferSource();
  source.buffer = buffer;
  source.loop = true;
  const filter = context.createBiquadFilter();
  filter.type = filterType;
  filter.frequency.value = frequency;
  const gain = context.createGain();
  gain.gain.value = volume;
  source.connect(filter);
  filter.connect(gain);
  gain.connect(masterGain);
  source.start();
};

const playTone = (audio, frequency, duration, volume, type = "sine") => {
  const { context, masterGain } = audio;
  const now = context.currentTime;
  const oscillator = context.createOscillator();
  const envelope = context.createGain();
  oscillator.type = type;
  oscillator.frequency.setValueAtTime(frequency, now);
  envelope.gain.setValueAtTime(0.0001, now);
  envelope.gain.exponentialRampToValueAtTime(volume, now + 0.025);
  envelope.gain.exponentialRampToValueAtTime(0.0001, now + duration);
  oscillator.connect(envelope);
  envelope.connect(masterGain);
  oscillator.start(now);
  oscillator.stop(now + duration + 0.02);
};

const startPianoLoop = (audio) => {
  const notes = [261.63, 293.66, 329.63, 392, 440, 523.25];
  const playNote = () => {
    const note = notes[Math.floor(Math.random() * notes.length)];
    playTone(audio, note, 1.45, 0.12);
    playTone(audio, note * 1.5, 0.9, 0.035);
  };
  playNote();
  audio.timers.push(window.setInterval(playNote, 680));
};

const startAudioTrack = (audio, trackId) => {
  switch (trackId) {
    case "rain":
      createNoiseBed(audio, "lowpass", 3600, 0.24);
      createNoiseBed(audio, "highpass", 700, 0.1);
      break;
    case "waterfall":
      createNoiseBed(audio, "lowpass", 780, 0.42);
      break;
    case "bamboo-drips":
      createNoiseBed(audio, "lowpass", 260, 0.055);
      audio.timers.push(window.setInterval(() => {
        const frequency = 620 + Math.random() * 500;
        playTone(audio, frequency, 0.32, 0.12);
      }, 700 + Math.random() * 500));
      break;
    case "piano":
      startPianoLoop(audio);
      break;
    default:
      throw new Error(`Unknown sound selection: ${trackId}`);
  }
};

const stopMusic = () => {
  if (!activeAudio) {
    stopMusicButton.disabled = true;
    return;
  }

  const audio = activeAudio;
  activeAudio = null;
  audio.timers.forEach((timer) => window.clearInterval(timer));
  stopMusicButton.disabled = true;
  playMusicButton.disabled = false;
  setMusicStatus("Playback stopped.");
  audio.context.close().catch((error) => {
    setMusicStatus("The audio player couldn't close cleanly.", true);
    console.error("Audio context could not be closed.", error);
  });
};

const playSelectedMusic = async () => {
  stopMusic();
  const AudioContextConstructor = window.AudioContext;
  if (!AudioContextConstructor) {
    setMusicStatus("This browser doesn't support the built-in audio player.", true);
    return;
  }

  let audio;
  try {
    const context = new AudioContextConstructor();
    const masterGain = context.createGain();
    masterGain.gain.value = appSettings.musicVolume;
    masterGain.connect(context.destination);
    audio = {
      context,
      masterGain,
      startedAt: context.currentTime,
      timers: [],
    };
    activeAudio = audio;
    await context.resume();
    if (activeAudio !== audio) {
      await context.close();
      return;
    }
    startAudioTrack(audio, musicTrackInput.value);
    playMusicButton.disabled = true;
    stopMusicButton.disabled = false;
    setMusicStatus(`Playing ${musicTrackInput.selectedOptions[0].textContent}.`);
  } catch (error) {
    if (audio) {
      audio.timers.forEach((timer) => window.clearInterval(timer));
      if (activeAudio === audio) {
        activeAudio = null;
      }
      audio.context.close().catch((closeError) => {
        console.error("Audio context could not be closed after playback failed.", closeError);
      });
    }
    playMusicButton.disabled = false;
    stopMusicButton.disabled = true;
    setMusicStatus("The sound couldn't start in this browser.", true);
    console.error("Selected sound could not be played.", error);
  }
};

const renderMarket = (preserveTradeInputs = false) => {
  const sharesValue = marketAssets.reduce(
    (total, asset) =>
      total +
      moneyState.marketPrices[asset.id] *
        moneyState.marketHoldings[asset.id],
    0,
  );
  const portfolioValue =
    Math.round((moneyState.marketCash + sharesValue) * 100) / 100;
  marketCashBalanceLabel.textContent = formatMoney(moneyState.marketCash);
  marketPortfolioValueLabel.textContent = formatMoney(portfolioValue);
  const ownedAssets = marketAssets.filter(
    (asset) => moneyState.marketHoldings[asset.id] > 0,
  );
  const holdingRows = ownedAssets.map((asset) => {
    const shares = moneyState.marketHoldings[asset.id];
    const averageBuyPrice = moneyState.marketAverageBuyPrices[asset.id];
    const totalPaid = Math.round(shares * averageBuyPrice * 100) / 100;
    const row = document.createElement("li");
    row.textContent =
      `${asset.name} (${asset.symbol}): ${formatNumber(shares)} share${shares === 1 ? "" : "s"} · Paid ${formatMoney(totalPaid)}`;
    return row;
  });
  marketHoldingsList.replaceChildren(...holdingRows);
  marketHoldingsEmpty.hidden = ownedAssets.length > 0;
  marketHoldingsList.hidden = ownedAssets.length === 0;
  const previousQuantities = preserveTradeInputs
    ? new Map(
        [...marketStockList.querySelectorAll("[data-market-quantity]")].map(
          (input) => [
            input.closest("[data-market-asset]")?.dataset.marketAsset,
            input.value,
          ],
        ),
      )
    : new Map();
  const focusedAssetId =
    preserveTradeInputs &&
    document.activeElement instanceof HTMLInputElement &&
    document.activeElement.matches("[data-market-quantity]")
      ? document.activeElement.closest("[data-market-asset]")?.dataset.marketAsset
      : null;

  const cards = marketAssets.map((asset) => {
    const card = document.createElement("article");
    card.className = "market-stock-card";
    card.dataset.marketAsset = asset.id;

    const heading = document.createElement("div");
    heading.className = "market-stock-heading";
    const name = document.createElement("h2");
    name.textContent = asset.name;
    const symbol = document.createElement("span");
    symbol.className = "market-stock-symbol";
    symbol.textContent = asset.symbol;
    heading.append(name, symbol);

    const description = document.createElement("p");
    description.className = "market-stock-description";
    description.textContent = asset.description;

    const priceRow = document.createElement("div");
    priceRow.className = "market-stock-price-row";
    const price = document.createElement("strong");
    price.className = "market-stock-price";
    price.textContent = formatMoney(moneyState.marketPrices[asset.id]);
    price.setAttribute("aria-label", `Current price ${price.textContent} per share`);
    const owned = document.createElement("span");
    owned.className = "market-stock-owned";
    const ownedShares = moneyState.marketHoldings[asset.id];
    const averageBuyPrice = moneyState.marketAverageBuyPrices[asset.id];
    const costBasis =
      Math.round(ownedShares * averageBuyPrice * 100) / 100;
    const marketPerformance = ownedShares === 0 ||
      moneyState.marketPrices[asset.id] === averageBuyPrice
      ? "neutral"
      : moneyState.marketPrices[asset.id] > averageBuyPrice
        ? "profit"
        : "loss";
    owned.textContent = `You own ${formatNumber(ownedShares)} share${ownedShares === 1 ? "" : "s"}`;
    priceRow.append(price, owned);

    const priceHistory = moneyState.marketPriceHistory[asset.id];
    const lowestPrice = Math.min(...priceHistory);
    const highestPrice = Math.max(...priceHistory);
    const priceRange = highestPrice - lowestPrice || 1;
    const chartWidth = 240;
    const chartHeight = 72;
    const chartLeft = 8;
    const chartRight = chartWidth - chartLeft;
    const chartTop = 7;
    const chartBottom = chartHeight - 8;
    const chartPoints = priceHistory.map((historyPrice, index) => {
      const x = priceHistory.length === 1
        ? chartWidth / 2
        : chartLeft + (index / (priceHistory.length - 1)) * (chartRight - chartLeft);
      const y =
        chartBottom -
        ((historyPrice - lowestPrice) / priceRange) *
          (chartBottom - chartTop);
      return `${x},${y}`;
    });
    const priceChart = document.createElement("figure");
    priceChart.className = "market-stock-chart";
    const priceChartCaption = document.createElement("figcaption");
    priceChartCaption.textContent = ownedShares === 0
      ? "Share price changes every minute · oldest to newest"
      : "Green means above your average buy price; red means below.";
    const chart = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "svg",
    );
    chart.setAttribute("class", "market-price-chart");
    chart.setAttribute("viewBox", `0 0 ${chartWidth} ${chartHeight}`);
    chart.setAttribute("role", "img");
    const pricePosition = marketPerformance === "profit"
      ? "above"
      : marketPerformance === "loss"
        ? "below"
        : "at";
    const positionDescription = ownedShares === 0
      ? "No shares owned."
      : `Current price is ${pricePosition} your average buy price of ${formatMoney(averageBuyPrice)}.`;
    chart.setAttribute(
      "aria-label",
      `Share price history. Low ${formatMoney(lowestPrice)}, high ${formatMoney(highestPrice)}, current ${formatMoney(moneyState.marketPrices[asset.id])}. ${positionDescription}`,
    );
    const chartBaseline = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "line",
    );
    chartBaseline.setAttribute("x1", String(chartLeft));
    chartBaseline.setAttribute("x2", String(chartRight));
    chartBaseline.setAttribute("y1", String(chartBottom));
    chartBaseline.setAttribute("y2", String(chartBottom));
    chartBaseline.setAttribute("class", "market-chart-baseline");
    const chartLine = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "polyline",
    );
    chartLine.setAttribute("points", chartPoints.join(" "));
    chartLine.setAttribute("class", "market-chart-line");
    chartLine.classList.add(`is-${marketPerformance}`);
    chartLine.setAttribute("fill", "none");
    const [currentX, currentY] = chartPoints[chartPoints.length - 1].split(",");
    const chartCurrentPoint = document.createElementNS(
      "http://www.w3.org/2000/svg",
      "circle",
    );
    chartCurrentPoint.setAttribute("cx", currentX);
    chartCurrentPoint.setAttribute("cy", currentY);
    chartCurrentPoint.setAttribute("r", "3");
    chartCurrentPoint.setAttribute("class", "market-chart-point");
    chartCurrentPoint.classList.add(`is-${marketPerformance}`);
    chart.append(chartBaseline, chartLine, chartCurrentPoint);
    const chartScale = document.createElement("div");
    chartScale.className = "market-chart-scale";
    const lowLabel = document.createElement("span");
    lowLabel.textContent = `Low ${formatMoney(lowestPrice)}`;
    const highLabel = document.createElement("span");
    highLabel.textContent = `High ${formatMoney(highestPrice)}`;
    chartScale.append(lowLabel, highLabel);
    const costBasisLabel = document.createElement("p");
    costBasisLabel.className = "market-stock-cost-basis";
    costBasisLabel.textContent = ownedShares === 0
      ? "Buy shares to see your purchase cost."
      : `Avg. buy: ${formatMoney(averageBuyPrice)}/share · Paid for these shares: ${formatMoney(costBasis)}`;
    priceChart.append(priceChartCaption, chart, chartScale, costBasisLabel);

    const quantityLabel = document.createElement("label");
    quantityLabel.className = "market-stock-quantity-label";
    quantityLabel.textContent = "Shares to trade";
    const quantityInput = document.createElement("input");
    quantityInput.className = "market-stock-quantity";
    quantityInput.type = "number";
    quantityInput.min = "1";
    quantityInput.step = "1";
    quantityInput.value = previousQuantities.get(asset.id) ?? "1";
    quantityInput.dataset.marketQuantity = "";
    quantityInput.setAttribute("aria-label", `Number of ${asset.name} shares`);
    setTooltipDescription(quantityInput, "Enter a whole number of shares to buy or sell.");
    quantityLabel.append(quantityInput);
    const tradingWarning = document.createElement("p");
    tradingWarning.className = "market-trading-warning";
    tradingWarning.textContent =
      "“Buy low, sell high” is only a saying, not a promise. Prices can fall, so trading is risky.";

    const actions = document.createElement("div");
    actions.className = "market-stock-actions";
    for (const action of ["buy", "sell"]) {
      const button = document.createElement("button");
      button.className = "market-action-button";
      button.type = "button";
      button.dataset.marketAction = action;
      button.textContent = action === "buy" ? "Buy shares" : "Sell shares";
      button.setAttribute(
        "aria-label",
        `${action === "buy" ? "Buy" : "Sell"} ${asset.name} shares`,
      );
      setTooltipDescription(
        button,
        action === "buy"
          ? `Buy ${asset.name} shares with virtual cash at the current simulated price.`
          : `Sell shares you own in ${asset.name} for their current simulated value.`,
      );
      actions.append(button);
    }

    card.append(
      heading,
      description,
      priceRow,
      priceChart,
      quantityLabel,
      tradingWarning,
      actions,
    );
    return card;
  });
  marketStockList.replaceChildren(...cards);
  if (focusedAssetId) {
    marketStockList
      .querySelector(
        `[data-market-asset="${focusedAssetId}"] [data-market-quantity]`,
      )
      ?.focus({ preventScroll: true });
  }
};

const marketModeDescriptions = {
  investing: "Investing is about holding shares and thinking about the long term.",
  trading: "Trading is about buying and selling more often. Prices here are pretend and can move up or down.",
};
const setMarketMode = (mode) => {
  if (!Object.prototype.hasOwnProperty.call(marketModeDescriptions, mode)) {
    throw new Error(`Unknown market mode: ${mode}`);
  }
  marketModeDescription.textContent = marketModeDescriptions[mode];
  marketModeButtons.forEach((button) => {
    const isSelected = button.dataset.marketMode === mode;
    button.setAttribute("aria-pressed", String(isSelected));
  });
};

const applyRandomMarketScenario = (asset) => {
  if (Math.random() >= 0.25) {
    return null;
  }

  const scenario =
    marketPurchaseScenarios[
      Math.floor(Math.random() * marketPurchaseScenarios.length)
    ];
  const currentPrice = moneyState.marketPrices[asset.id];
  const change = scenario.direction === "drop"
    ? 0.25 + Math.random() * 0.21
    : 0.1 + Math.random() * 0.11;
  const nextPrice = Math.max(
    0.5,
    Math.round(
      currentPrice *
        (scenario.direction === "drop" ? 1 - change : 1 + change) *
        100,
    ) / 100,
  );
  if (nextPrice === currentPrice) {
    return null;
  }

  moneyState.marketPrices[asset.id] = nextPrice;
  moneyState.marketPriceHistory[asset.id].push(nextPrice);
  moneyState.marketPriceHistory[asset.id] =
    moneyState.marketPriceHistory[asset.id].slice(-marketPriceHistoryLimit);
  const directionText = scenario.direction === "drop" ? "fell" : "rose";
  return `${asset.name}: ${scenario.message} Its pretend share price ${directionText} from ${formatMoney(currentPrice)} to ${formatMoney(nextPrice)}.`;
};

const updateMarketPrices = () => {
  for (const asset of marketAssets) {
    const movement = (Math.random() - 0.5) * asset.volatility;
    const nextPrice = moneyState.marketPrices[asset.id] * (1 + movement);
    moneyState.marketPrices[asset.id] =
      Math.max(0.5, Math.round(nextPrice * 100) / 100);
    moneyState.marketPriceHistory[asset.id].push(
      moneyState.marketPrices[asset.id],
    );
    moneyState.marketPriceHistory[asset.id] =
      moneyState.marketPriceHistory[asset.id].slice(-marketPriceHistoryLimit);
  }
  saveMoneyState();
  renderMarket(true);
};

const payMarketDividends = () => {
  const totalShares = marketAssets.reduce(
    (total, asset) => total + moneyState.marketHoldings[asset.id],
    0,
  );
  const payout = Math.round(totalShares * marketDividendPerShare * 100) / 100;
  if (payout <= 0) {
    return;
  }

  moneyState.marketCash =
    Math.round((moneyState.marketCash + payout) * 100) / 100;
  saveMoneyState();
  renderMarket(true);
  setMarketStatus(
    `Pretend dividend: you earned ${formatMoney(payout)} for ${formatNumber(totalShares)} share${totalShares === 1 ? "" : "s"}.`,
  );
};

const wheelPrizeDefinitions = [
  { id: "growth-tonic", label: "Growth Tonic (1,000 XP)", weight: 70 },
  { id: "credits-400", label: "400 credits", weight: 70 },
  { id: "tokens-20", label: "20 tokens", weight: 70 },
  { id: "bio-active-soil", label: "Bio-Active Soil (500 XP)", weight: 100 },
  { id: "loam-soil", label: "a Loam Soil bag", weight: 240 },
  { id: "credits-20", label: "20 credits", weight: 1220 },
  { id: "tokens-1", label: "1 token", weight: 3660 },
  { id: "credits-5", label: "5 credits", weight: 4570 },
];
const wheelRollRange = wheelPrizeDefinitions.reduce((total, prize) => total + prize.weight, 0);

const chooseWheelPrize = (roll) => {
  let rangeStart = 0;
  let segmentIndex = 0;
  const segmentAngle = 360 / wheelPrizeDefinitions.length;
  for (const prize of wheelPrizeDefinitions) {
    const rangeEnd = rangeStart + prize.weight;
    if (roll < rangeEnd) {
      const angleAtPointer = segmentAngle * (segmentIndex + 0.5);
      return {
        ...prize,
        targetRotation: (360 - angleAtPointer) % 360,
      };
    }
    rangeStart = rangeEnd;
    segmentIndex += 1;
  }

  throw new RangeError("Wheel roll is outside the prize ranges.");
};

const levelMaximumFor = (level) =>
  levelExperience[level - 1] ??
  levelExperience[levelExperience.length - 1] + (level - levelExperience.length) * 125;

const plantGrowthStages = [
  { level: 1, id: "seed", label: "Seed" },
  { level: 5, id: "sprout", label: "Sprout" },
  { level: 10, id: "sapling", label: "Sapling" },
  { level: 20, id: "blooming", label: "Blooming" },
  { level: 30, id: "ancient-tree", label: "Ancient Tree" },
];
const plantMutations = [
  { level: 25, id: "variegated", label: "Variegated leaves", xpMultiplier: 1.1, creditMultiplier: 1.1 },
  { level: 50, id: "glowing", label: "Glowing flowers", xpMultiplier: 1.2, creditMultiplier: 1.2 },
  { level: 75, id: "golden", label: "Golden fruit", xpMultiplier: 1.3, creditMultiplier: 1.3 },
  { level: 100, id: "autumn", label: "Autumn leaves", xpMultiplier: 1.4, creditMultiplier: 1 },
  { level: 125, id: "silver-frost", label: "Silver frost", xpMultiplier: 1.5, creditMultiplier: 1 },
  { level: 150, id: "bluebell", label: "Bluebell blooms", xpMultiplier: 1.6, creditMultiplier: 1 },
];
const plantShopProducts = [
  {
    id: "soil-loam",
    category: "Soil upgrades",
    name: "Loam",
    price: 20,
    description: "One-time use: permanently raises sunlight growth from 1 to 2 XP per minute.",
    upgrade: "soilTier",
    tier: 1,
    inventoryKey: "soilLoam",
  },
  {
    id: "soil-compost",
    category: "Soil upgrades",
    name: "Rich Compost",
    price: 50,
    description: "One-time use: permanently raises sunlight growth to 4 XP per minute.",
    upgrade: "soilTier",
    tier: 2,
    inventoryKey: "soilCompost",
  },
  {
    id: "soil-bio-active",
    category: "Soil upgrades",
    name: "Bio-Active Soil",
    price: 100,
    description: "One-time use: permanently raises sunlight growth to 8 XP per minute.",
    upgrade: "soilTier",
    tier: 3,
    inventoryKey: "soilBioActive",
  },
  {
    id: "fertilizer-liquid",
    category: "Fertilisers",
    name: "Liquid Feed",
    price: 15,
    description: "Store it and use it later for 30 XP.",
    kind: "fertilizer",
    inventoryKey: "liquidFeed",
    fertilizerTier: 1,
    experience: 30,
  },
  {
    id: "fertilizer-pellets",
    category: "Fertilisers",
    name: "Slow-Release Pellets",
    price: 35,
    description: "Store it and use it later for 90 XP.",
    kind: "fertilizer",
    inventoryKey: "slowReleasePellets",
    fertilizerTier: 2,
    experience: 90,
  },
  {
    id: "fertilizer-super-bloom",
    category: "Fertilisers",
    name: "Super Bloom",
    price: 75,
    description: "Store it to gain 50 XP and double XP for 1 hour when used.",
    kind: "super-bloom",
    inventoryKey: "superBloom",
    fertilizerTier: 3,
  },
  {
    id: "root-growth-1",
    category: "XP multipliers",
    name: "Root Growth I",
    price: 25,
    description: "Watering and fertiliser XP multiplier becomes 1.2x.",
    upgrade: "rootTier",
    tier: 1,
    inventoryKey: "rootGrowth1",
  },
  {
    id: "root-growth-2",
    category: "XP multipliers",
    name: "Root Growth II",
    price: 60,
    description: "Watering and fertiliser XP multiplier becomes 1.5x.",
    upgrade: "rootTier",
    tier: 2,
    inventoryKey: "rootGrowth2",
  },
  {
    id: "root-growth-3",
    category: "XP multipliers",
    name: "Root Growth III",
    price: 125,
    description: "Watering and fertiliser XP multiplier becomes 2x.",
    upgrade: "rootTier",
    tier: 3,
    inventoryKey: "rootGrowth3",
  },
  {
    id: "canopy-1",
    category: "XP multipliers",
    name: "Leaf Size / Canopy I",
    price: 25,
    description: "Sunlight XP multiplier becomes 1.2x.",
    upgrade: "canopyTier",
    tier: 1,
    inventoryKey: "canopy1",
  },
  {
    id: "canopy-2",
    category: "XP multipliers",
    name: "Leaf Size / Canopy II",
    price: 60,
    description: "Sunlight XP multiplier becomes 1.5x.",
    upgrade: "canopyTier",
    tier: 2,
    inventoryKey: "canopy2",
  },
  {
    id: "canopy-3",
    category: "XP multipliers",
    name: "Leaf Size / Canopy III",
    price: 125,
    description: "Sunlight XP multiplier becomes 2x.",
    upgrade: "canopyTier",
    tier: 3,
    inventoryKey: "canopy3",
  },
  {
    id: "mycorrhizae",
    category: "XP multipliers",
    name: "Symbiotic Fungi (Mycorrhizae)",
    price: 100,
    description: "Boosts both sunlight XP and fertiliser XP by 1.5x.",
    kind: "mycorrhizae",
    inventoryKey: "mycorrhizae",
  },
  {
    id: "grafting",
    category: "XP multipliers",
    name: "Pruning / Grafting",
    price: 150,
    description: "A one-time purchase for a permanent 1.1x XP multiplier. It won't reset your progress.",
    kind: "grafting",
    inventoryKey: "grafting",
  },
];
const plantGrowthStageFor = (level) =>
  [...plantGrowthStages].reverse().find((stage) => level >= stage.level);
const consumablePlantInventoryItems = [
  {
    id: "growth-tonic",
    name: "Growth Tonic",
    description: "Use for 1,000 XP.",
    getCount: () => moneyState.inventory.growthTonic,
    consume: () => {
      moneyState.inventory.growthTonic -= 1;
    },
    experience: 1000,
    source: "unmodified",
  },
  {
    id: "bio-active-soil",
    name: "Bio-Active Soil",
    description: "Use for 500 XP.",
    getCount: () => moneyState.inventory.bioActiveSoil,
    consume: () => {
      moneyState.inventory.bioActiveSoil -= 1;
    },
    experience: 500,
    source: "unmodified",
  },
  {
    id: "loam-soil",
    name: "Loam Soil bag",
    description: "Use for 200 XP.",
    getCount: () => moneyState.betterSoilBags,
    consume: () => {
      moneyState.betterSoilBags -= 1;
    },
    experience: 200,
    source: "soil-bag",
  },
  {
    id: "fertilizer-liquid",
    name: "Liquid Feed",
    description: "Use for 30 XP.",
    getCount: () => moneyState.inventory.liquidFeed,
    consume: () => {
      moneyState.inventory.liquidFeed -= 1;
    },
    experience: 30,
    source: "fertilizer",
  },
  {
    id: "fertilizer-pellets",
    name: "Slow-Release Pellets",
    description: "Use for 90 XP.",
    getCount: () => moneyState.inventory.slowReleasePellets,
    consume: () => {
      moneyState.inventory.slowReleasePellets -= 1;
    },
    experience: 90,
    source: "fertilizer",
  },
  {
    id: "fertilizer-super-bloom",
    name: "Super Bloom",
    description: "Use for 50 XP and double XP for 1 hour.",
    getCount: () => moneyState.inventory.superBloom,
    consume: () => {
      moneyState.inventory.superBloom -= 1;
    },
    experience: 50,
    source: "fertilizer",
    startsTimedBoost: true,
  },
];
const storedPlantUpgradeItems = plantShopProducts
  .filter((product) => product.inventoryKey && !product.experience)
  .map((product) => {
    const previousTier = product.upgrade
      ? plantShopProducts.find(
          (item) =>
            item.upgrade === product.upgrade &&
            item.tier === product.tier - 1,
        )
      : null;
    return {
      id: product.id,
      name: product.name,
      description: previousTier
        ? `Use after ${previousTier.name} is active. ${product.description}`
        : product.description,
      getCount: () => moneyState.inventory[product.inventoryKey],
      consume: () => {
        moneyState.inventory[product.inventoryKey] -= 1;
      },
      canUse: () =>
        product.upgrade
          ? moneyState.plantUpgrades[product.upgrade] + 1 === product.tier
          : product.kind === "mycorrhizae"
            ? !moneyState.plantUpgrades.mycorrhizae
            : !moneyState.plantUpgrades.grafted,
      activate: () => {
        if (product.upgrade) {
          moneyState.plantUpgrades[product.upgrade] = product.tier;
          if (product.upgrade === "soilTier") {
            return `Sunlight now gives ${formatNumber(sunlightXpPerMinute())} XP per minute.`;
          }
          const multiplier = product.upgrade === "rootTier"
            ? rootGrowthMultipliers[product.tier]
            : canopyGrowthMultipliers[product.tier];
          return `Its multiplier is now ${formatMultiplier(multiplier)}.`;
        }
        if (product.kind === "mycorrhizae") {
          moneyState.plantUpgrades.mycorrhizae = true;
          return "Sunlight and fertiliser XP are now boosted.";
        }
        if (product.kind === "grafting") {
          moneyState.plantUpgrades.grafted = true;
          return "Your plant now has a permanent 1.1x XP multiplier.";
        }
        throw new Error(`Plant shop product has no activation effect: ${product.id}`);
      },
    };
  });
const plantInventoryItems = [
  ...consumablePlantInventoryItems,
  ...storedPlantUpgradeItems,
];
const unlockedPlantMutations = () =>
  plantMutations.filter((mutation) => moneyState.plantLevel >= mutation.level);
const rootGrowthMultipliers = [1, 1.2, 1.5, 2];
const canopyGrowthMultipliers = [1, 1.2, 1.5, 2];
const sunlightBaseRates = [1, 2, 4, 8];
const formatMultiplier = (multiplier) => `${Number(multiplier.toFixed(2))}x`;
const plantExperienceMultiplier = (source, at = Date.now(), includeTimedBoost = true) => {
  let multiplier = 1;
  const upgrades = moneyState.plantUpgrades;

  if (source === "watering" || source === "fertilizer") {
    multiplier *= rootGrowthMultipliers[upgrades.rootTier];
  }
  if (source === "sunlight") {
    multiplier *= canopyGrowthMultipliers[upgrades.canopyTier];
  }
  if (
    (source === "sunlight" || source === "fertilizer") &&
    upgrades.mycorrhizae
  ) {
    multiplier *= 1.5;
  }
  if (upgrades.grafted) {
    multiplier *= 1.1;
  }
  unlockedPlantMutations().forEach((mutation) => {
    multiplier *= mutation.xpMultiplier;
  });
  if (
    includeTimedBoost &&
    source !== "soil-bag" &&
    at >= upgrades.fertilizerBoostStartedAt &&
    at < upgrades.fertilizerBoostUntil
  ) {
    multiplier *= 2;
  }
  return multiplier;
};
const sunlightXpPerMinute = () =>
  sunlightBaseRates[moneyState.plantUpgrades.soilTier] *
  plantExperienceMultiplier("sunlight", Date.now(), false);
const formatBudgetMoney = (amount) => formatMoney(amount);
const localBudgetPriceGuide = [
  { keywords: ["water bottle"], price: 12, category: "water bottle" },
  { keywords: ["notebook"], price: 5, category: "notebook" },
  { keywords: ["backpack"], price: 30, category: "backpack" },
  { keywords: ["headphones", "earbuds"], price: 25, category: "headphones or earbuds" },
  { keywords: ["laptop", "computer"], price: 500, category: "computer" },
  { keywords: ["tablet"], price: 200, category: "tablet" },
  { keywords: ["smartphone", "mobile phone", "phone"], price: 300, category: "phone" },
  { keywords: ["bicycle", "bike"], price: 150, category: "bike" },
  { keywords: ["sneakers", "shoes"], price: 50, category: "shoes" },
  { keywords: ["hoodie", "shirt", "clothes", "clothing"], price: 25, category: "clothing" },
  { keywords: ["video game", "game"], price: 30, category: "game" },
  { keywords: ["toy"], price: 20, category: "toy" },
  { keywords: ["book"], price: 12, category: "book" },
  { keywords: ["pencil", "pen", "eraser", "ruler", "stationery"], price: 3, category: "school supply" },
  { keywords: ["snack", "drink", "food"], price: 5, category: "snack or drink" },
  { keywords: ["plant"], price: 15, category: "plant" },
];

const renderBudgetItems = () => {
  const listItems = [];

  if (!budgetItems.length) {
    const emptyItem = document.createElement("li");
    emptyItem.className = "budget-item-empty";
    emptyItem.textContent = "Your list is empty. Add something you would like to afford.";
    listItems.push(emptyItem);
  }

  budgetItems.forEach((item, index) => {
    const listItem = document.createElement("li");
    listItem.className = "budget-item";

    const details = document.createElement("div");
    details.className = "budget-item-details";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const summary = document.createElement("span");
    summary.textContent =
      `${formatBudgetMoney(item.price)} · ${formatNumber(item.expectedUses)} expected uses · usefulness ${item.usefulness}/5`;
    details.replaceChildren(name, summary);

    const removeButton = document.createElement("button");
    removeButton.className = "budget-remove-button";
    removeButton.type = "button";
    removeButton.textContent = "Remove";
    removeButton.setAttribute("aria-label", `Remove ${item.name}`);
    setTooltipDescription(removeButton, `Remove ${item.name} from your saved budget list.`);
    removeButton.addEventListener("click", () => {
      budgetItems.splice(index, 1);
      const saved = saveBudgetItems();
      renderBudgetItems();
      showBudgetStatus(saved ? `${item.name} was removed from your list.` : budgetStatus.textContent, !saved);
    });
    listItem.replaceChildren(details, removeButton);
    listItems.push(listItem);
  });

  budgetItemList.replaceChildren(...listItems);
};

const appendBudgetChatMessage = (className, message) => {
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = message;
  budgetChatLog.append(paragraph);
};

const estimateBudgetGoal = (goalName) => {
  const normalizedName = goalName.trim().toLocaleLowerCase();
  const savedMatch = budgetItems.find(
    (item) => item.name.trim().toLocaleLowerCase() === normalizedName,
  );
  if (savedMatch) {
    return {
      price: savedMatch.price,
      explanation: `I used the price you saved for ${savedMatch.name}.`,
    };
  }

  const guideMatch = localBudgetPriceGuide.find((entry) =>
    entry.keywords.some((keyword) => normalizedName.includes(keyword)),
  );
  if (!guideMatch) {
    return null;
  }

  return {
    price: guideMatch.price,
    explanation: `My rough on-device estimate for a ${guideMatch.category} is ${formatBudgetMoney(guideMatch.price)}. Real prices can be different.`,
  };
};

const recommendBudgetItems = (goal) => {
  const goalMessage = goal.price <= moneyState.balance
    ? `You can afford ${goal.name} (estimated at ${formatBudgetMoney(goal.price)}).`
    : `${goal.name} is estimated at ${formatBudgetMoney(goal.price)}; you need ${formatBudgetMoney(goal.price - moneyState.balance)} more.`;
  const affordableItems = budgetItems.filter((item) => item.price <= moneyState.balance);
  if (!affordableItems.length) {
    return [
      `Your balance is ${formatBudgetMoney(moneyState.balance)}. ${goalMessage}`,
      "None of the items on your list fit your current balance yet.",
    ].join("\n");
  }

  const valueScore = (item) => item.usefulness / item.price;
  const useCost = (item) => item.price / item.expectedUses;
  const bestValue = [...affordableItems].sort(
    (first, second) =>
      valueScore(second) - valueScore(first) ||
      useCost(first) - useCost(second),
  )[0];
  const lowestUseCost = [...affordableItems].sort(
    (first, second) =>
      useCost(first) - useCost(second) ||
      valueScore(second) - valueScore(first),
  )[0];
  return [
    `Your balance is ${formatBudgetMoney(moneyState.balance)}. ${goalMessage}`,
    `Best usefulness for the price: ${bestValue.name} (${valueScore(bestValue).toFixed(2)} usefulness points per dollar).`,
    `Lowest cost per use: ${lowestUseCost.name} (${formatBudgetMoney(useCost(lowestUseCost))} per use).`,
  ].join("\n");
};

const experienceGuideItems = levelExperience.map((experience, index) => {
  const item = document.createElement("li");
  item.textContent = `Level ${formatNumber(index + 1)}: ${formatNumber(experience)} XP`;
  return item;
});
experienceGuideList.replaceChildren(...experienceGuideItems);
experienceGuideMore.textContent =
  `Level ${formatNumber(levelExperience.length + 1)}: ${formatNumber(levelMaximumFor(levelExperience.length + 1))} XP, then +125 XP per level.`;

budgetItemForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!budgetItemForm.checkValidity()) {
    budgetItemForm.reportValidity();
    return;
  }

  const item = {
    name: budgetItemName.value.trim(),
    price: Math.round(budgetItemPrice.valueAsNumber * 100) / 100,
    expectedUses: budgetItemUses.valueAsNumber,
    usefulness: Number(budgetItemUsefulness.value),
  };
  if (!isValidBudgetItem(item)) {
    showBudgetStatus("Check the item name, price, uses, and usefulness rating.", true);
    return;
  }

  budgetItems.push(item);
  const saved = saveBudgetItems();
  budgetItemForm.reset();
  renderBudgetItems();
  if (saved) {
    showBudgetStatus(`${item.name} was added to your list.`);
    recordDashboardActivity("Created a new budget idea.");
    completeDailyMission("budget");
  }
});

budgetChatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const goalName = budgetGoalInput.value.trim();
  if (!goalName) {
    showBudgetStatus("Type what you hope to afford.", true);
    return;
  }

  appendBudgetChatMessage("user-message", `I hope to afford ${goalName}.`);
  const estimate = estimateBudgetGoal(goalName);
  if (!estimate) {
    appendBudgetChatMessage(
      "helper-message",
      "I couldn't make a useful local estimate for that yet. Try a common item name, or add it to your list with a price.",
    );
    return;
  }

  appendBudgetChatMessage(
    "helper-message",
    `${estimate.explanation}\n${recommendBudgetItems({ name: goalName, price: estimate.price })}`,
  );
});

const singaporeShoppingKnowledge = {
  vehicles: {
    label: "Vehicles",
    models: [
      { brand: "Suzuki", model: "Swift Mild Hybrid", price: 163000 },
      { brand: "BYD", model: "Atto 1", price: 164888 },
      { brand: "Honda", model: "Fit", price: 166900 },
      { brand: "BYD", model: "Atto 2", price: 166888 },
      { brand: "Honda", model: "WR-V", price: 173800 },
      { brand: "BYD", model: "Dolphin", price: 177888 },
      { brand: "Mazda", model: "3 Sedan", price: 180900 },
      { brand: "Toyota", model: "Prius Hybrid", price: 197888 },
      { brand: "Tesla", model: "Model 3", price: 199999 },
      { brand: "Hyundai", model: "Avante Hybrid", price: 206999 },
      { brand: "Toyota", model: "Corolla Altis", price: 233888 },
      { brand: "Toyota", model: "Yaris Cross", price: 231888 },
    ],
    terms: ["car", "cars", "vehicle", "vehicles", "motorcycle", "motorbike", "electric vehicle", "electric car", "ev", "hybrid", "used car", "coe"],
  },
  housing: {
    label: "Housing",
    products: [
      { name: "HDB BTO flat", terms: ["bto", "build-to-order", "build to order"], min: 120000, max: 700000, unit: "purchase price, before grants", advantages: "New flat and a published HDB sales launch price list.", disadvantages: "Eligibility, location, waiting time, flat size and grants affect the choice.", costs: "Plan for the down payment, loan interest, conservancy charges, utilities, furnishing and commuting." },
      { name: "Resale HDB flat", terms: ["resale hdb", "resale flat", "hdb flat", "4-room hdb", "4 room hdb", "three-room flat", "five-room flat"], min: 250000, max: 1600000, unit: "purchase price", advantages: "More locations and usually a shorter wait than a new flat.", disadvantages: "Price, remaining lease, condition and renovation needs vary a lot.", costs: "Include loan interest, renovation, repairs, conservancy charges, utilities and commuting." },
      { name: "Executive condominium", terms: ["executive condominium", "executive condo", "ec"], min: 600000, max: 3000000, unit: "purchase price", advantages: "Can offer a middle option between public and private housing.", disadvantages: "Eligibility, launch price, location and rules matter; it is a large commitment.", costs: "Include down payment, loan interest, maintenance fees, property tax, utilities and furnishing." },
      { name: "Private condominium", terms: ["private condominium", "private condo", "condo"], min: 700000, max: 10000000, unit: "purchase price", advantages: "Many locations and unit types to compare.", disadvantages: "Prices and monthly fees can be high; compare total costs, not just the listing.", costs: "Include loan interest, maintenance fees, property tax, insurance, utilities and furnishing." },
      { name: "Room rental", terms: ["room rental", "rent a room", "rental room", "renting a room"], min: 500, max: 2500, unit: "monthly rent", advantages: "Lower upfront commitment than buying a home.", disadvantages: "House rules, privacy, utilities and lease terms vary.", costs: "Check deposit, utilities, transport, internet and any agent fee." },
      { name: "Whole-home rental", terms: ["rental housing", "rent a flat", "rent a house", "renting a flat", "whole unit", "whole-home rental"], min: 1800, max: 15000, unit: "monthly rent", advantages: "Flexibility without a home purchase loan.", disadvantages: "Rent can change at renewal and does not build home ownership.", costs: "Check deposit, utilities, internet, transport and lease terms." },
    ],
  },
  electronics: {
    label: "Electronics",
    products: [
      { name: "Smartphone", terms: ["smartphone", "mobile phone", "cell phone", "phone"], min: 100, max: 3000, advantages: "Many price levels and a wide choice of everyday uses.", disadvantages: "Premium models can cost much more; older models may get fewer updates.", costs: "Check case, charger, repair, warranty and any mobile plan.", cheaper: "A previous-generation or refurbished phone from a trusted seller." },
      { name: "Laptop", terms: ["laptop", "notebook computer", "notebook"], min: 300, max: 5000, advantages: "Portable for study and work.", disadvantages: "Low-priced choices may not suit demanding tasks; repairs can be costly.", costs: "Check software, accessories, warranty and battery replacement.", cheaper: "A basic model or a reputable refurbished model that meets the task." },
      { name: "Desktop computer", terms: ["desktop computer", "desktop pc", "desktop"], min: 500, max: 8000, advantages: "Can be upgraded and is often easier to repair than a laptop.", disadvantages: "Needs desk space and usually a separate monitor and accessories.", costs: "Include monitor, keyboard, mouse, electricity and possible upgrades.", cheaper: "A simple desktop setup matched to the actual programs needed." },
      { name: "Tablet", terms: ["tablet", "ipad"], min: 100, max: 3000, advantages: "Light for reading, notes and video.", disadvantages: "May not replace a computer for every school or work task.", costs: "Check case, stylus, keyboard, apps and warranty.", cheaper: "A basic tablet if advanced apps are not needed." },
      { name: "Television", terms: ["television", "tv"], min: 150, max: 10000, advantages: "Available in many sizes and price levels.", disadvantages: "Large or premium sets cost more and use more space.", costs: "Check delivery, wall mounting, electricity and streaming services.", cheaper: "A smaller screen or an existing monitor if it meets the need." },
      { name: "Gaming console", terms: ["gaming console", "game console", "console"], min: 250, max: 1200, advantages: "A simple way to play supported games.", disadvantages: "Games and online services add to the cost.", costs: "Include games, controllers, subscriptions and storage.", cheaper: "A used console with tested condition, or games already owned." },
      { name: "Headphones", terms: ["headphones", "earbuds", "earphones"], min: 20, max: 2000, advantages: "Many options for calls, travel and listening.", disadvantages: "Premium prices do not guarantee a better fit for every person.", costs: "Check replacement tips, batteries, warranty and repairability.", cheaper: "Wired or basic headphones if advanced features are not needed." },
      { name: "Smartwatch", terms: ["smartwatch", "smart watch"], min: 50, max: 2000, advantages: "Can make notifications and activity tracking easier.", disadvantages: "Some features depend on a compatible phone and paid services.", costs: "Check straps, battery replacement, warranty and subscriptions.", cheaper: "A simple watch or fitness band if only basic tracking is needed." },
    ],
  },
  necessities: {
    label: "Everyday necessities",
    products: [
      { name: "Groceries", terms: ["groceries", "grocery", "food shopping"], min: 50, max: 200, unit: "weekly budget for one person", advantages: "Planning meals and comparing unit prices can reduce waste.", disadvantages: "Needs differ by diet, household size and where you shop.", costs: "Allow for food waste, delivery fees and household size.", cheaper: "Plan meals, use a shopping list and compare price per unit." },
      { name: "Food and drinks", terms: ["food", "drink", "drinks", "meal", "hawker", "cafe"], min: 3, max: 30, unit: "per meal or drink stop", advantages: "Convenient options exist at many price levels.", disadvantages: "Frequent small purchases can add up.", costs: "Include delivery and service charges where they apply.", cheaper: "Choose a lower-cost meal option and compare in-store prices." },
      { name: "Clothing", terms: ["clothing", "clothes", "shirt", "jacket", "uniform"], min: 10, max: 300, unit: "per item", advantages: "A planned wardrobe can cover many needs.", disadvantages: "Quality, sizing and return policies vary.", costs: "Check alterations, delivery and care needs.", cheaper: "Compare cost per wear, sales and second-hand options." },
      { name: "Shoes", terms: ["shoes", "shoe", "sneakers", "trainers"], min: 20, max: 500, unit: "per pair", advantages: "A comfortable pair suited to its use can last longer.", disadvantages: "Fit and durability vary; the highest price is not always best.", costs: "Check fit, return policy and likely replacement time.", cheaper: "Choose a comfortable, durable pair for the activity rather than a fashion extra." },
      { name: "School supplies", terms: ["school supplies", "stationery", "notebook", "pencil", "school items"], min: 1, max: 100, unit: "per item or small set", advantages: "Basic supplies can be bought in small amounts.", disadvantages: "Buying duplicates can waste money.", costs: "Check the school list before buying.", cheaper: "Reuse usable supplies and buy only what is needed." },
      { name: "Toiletries", terms: ["toiletries", "toothpaste", "shampoo", "soap", "personal care"], min: 2, max: 50, unit: "per item", advantages: "Many everyday choices have lower-cost alternatives.", disadvantages: "Pack size and suitability differ.", costs: "These are repeat purchases; consider the cost per use.", cheaper: "Compare unit prices and avoid buying a large pack before trying it." },
      { name: "Household products", terms: ["household products", "cleaning products", "detergent", "cleaning supplies"], min: 2, max: 200, unit: "per item", advantages: "Buying only what a home uses helps limit waste.", disadvantages: "Large packs need storage and may not save money if unused.", costs: "Include repeat purchases and delivery.", cheaper: "Compare unit prices and choose a size you will use." },
    ],
  },
  home: {
    label: "Home and furniture",
    products: [
      { name: "Bed", terms: ["bed", "mattress"], min: 150, max: 3000, advantages: "A comfortable, suitable bed can support daily rest.", disadvantages: "Size, delivery and quality make prices vary widely.", costs: "Include mattress, frame, delivery and removal of old furniture.", cheaper: "Compare a basic frame and mattress separately." },
      { name: "Sofa", terms: ["sofa", "couch"], min: 300, max: 6000, advantages: "Adds shared seating and can last several years.", disadvantages: "Large items are costly to deliver and hard to return.", costs: "Check delivery, assembly, fabric care and room measurements.", cheaper: "A smaller or second-hand sofa in good condition." },
      { name: "Desk", terms: ["desk", "study table"], min: 50, max: 1500, advantages: "A well-sized desk can make study or work more comfortable.", disadvantages: "A large desk may not fit the room.", costs: "Measure the space and include delivery or assembly.", cheaper: "A simple desk or a second-hand option." },
      { name: "Chair", terms: ["chair", "office chair", "study chair"], min: 30, max: 2000, advantages: "Comfort and fit matter for long periods of sitting.", disadvantages: "Price alone does not prove a chair will fit you.", costs: "Check assembly, delivery and return policy.", cheaper: "Try a basic chair in person before paying extra for features." },
      { name: "Refrigerator", terms: ["refrigerator", "fridge"], min: 400, max: 5000, advantages: "A suitable size can store food for the household.", disadvantages: "Large units use space and electricity.", costs: "Include delivery, installation, electricity and disposal of the old unit.", cheaper: "Choose capacity based on household needs." },
      { name: "Washing machine", terms: ["washing machine", "washer"], min: 300, max: 3000, advantages: "Can save time for a household that washes often.", disadvantages: "Size, installation and repair costs vary.", costs: "Include delivery, hoses, installation, water and electricity.", cheaper: "Compare capacity and basic functions before add-ons." },
      { name: "Air conditioner", terms: ["air conditioner", "aircon", "air conditioning"], min: 700, max: 8000, advantages: "Can improve comfort in hot weather.", disadvantages: "Purchase and running costs can both be significant.", costs: "Include installation, servicing, electricity and any home requirements.", cheaper: "A fan may suit some rooms or situations at much lower cost." },
      { name: "Kitchen appliance", terms: ["kitchen appliance", "microwave", "rice cooker", "air fryer", "kettle", "oven"], min: 20, max: 3000, advantages: "The right appliance can make a regular task easier.", disadvantages: "Extra features may go unused.", costs: "Check electricity use, counter space, warranty and accessories.", cheaper: "A basic model that does the one job you need." },
    ],
  },
  transport: {
    label: "Transport",
    products: [
      { name: "MRT and bus travel", terms: ["mrt", "bus fare", "public transport", "train fare", "bus and mrt"], range: "Fare depends on distance, travel type and fare rules; check the current fare calculator.", unit: "per trip", advantages: "Often avoids the high fixed costs of owning a car.", disadvantages: "Travel time and route coverage may not suit every trip.", costs: "Plan regular trips and any transfers.", cheaper: "Use a fare calculator and compare travel options for your usual route." },
      { name: "Bicycle", terms: ["bicycle", "bike", "cycling", "push bike"], min: 80, max: 3000, advantages: "No fuel bill and useful for some short trips.", disadvantages: "Not suitable for every route or weather; safety matters.", costs: "Include helmet, lights, lock, repairs and secure parking.", cheaper: "A safe, checked second-hand bicycle." },
      { name: "Electric mobility option", terms: ["electric scooter", "e-scooter", "personal mobility device", "pmd", "electric mobility"], min: 300, max: 4000, advantages: "May help with some short journeys where allowed.", disadvantages: "Rules, device compliance and where it can be used are strict and can change.", costs: "Include compliant equipment, safety gear, charging, repairs and insurance if needed.", cheaper: "Check current LTA rules first; walking, bus or MRT may be more practical." },
      { name: "Taxi or ride-hailing", terms: ["taxi", "ride-hailing", "grab", "ride hailing"], range: "The fare changes with route, time, demand and provider; check a live fare estimate before booking.", unit: "per trip", advantages: "Direct travel can help for some journeys.", disadvantages: "Frequent trips can cost much more than public transport.", costs: "Check surcharges, waiting fees and return trips.", cheaper: "Compare with MRT, bus or a shorter ride." },
    ],
  },
  lifestyle: {
    label: "Education and lifestyle",
    products: [
      { name: "Tuition", terms: ["tuition", "tutor", "tutoring"], min: 20, max: 200, unit: "per hour", advantages: "Focused support can help with a specific learning need.", disadvantages: "Regular sessions add up and results are not guaranteed.", costs: "Include travel, materials and number of weekly lessons.", cheaper: "Try school support, group lessons or a short trial first." },
      { name: "Course", terms: ["course", "class", "training"], min: 0, max: 10000, unit: "per course", advantages: "Can build a useful skill or qualification.", disadvantages: "Check course quality, time commitment and refund terms.", costs: "Include materials, exam fees, travel and time away from work.", cheaper: "Check public libraries, community courses and subsidies first." },
      { name: "Book", terms: ["books", "book"], min: 5, max: 150, unit: "per book", advantages: "Books can be reused or shared.", disadvantages: "Some books are used only briefly.", costs: "Include delivery and edition requirements.", cheaper: "Borrow from a library or buy a permitted used copy." },
      { name: "Sports equipment", terms: ["sports equipment", "sports gear", "football", "racket", "gym equipment"], min: 10, max: 3000, advantages: "Buying suitable equipment can support a regular activity.", disadvantages: "Specialist equipment may be expensive and used infrequently.", costs: "Include safety gear, upkeep and storage.", cheaper: "Borrow or rent first if you are trying a new sport." },
      { name: "Musical instrument", terms: ["musical instrument", "guitar", "keyboard", "piano", "violin", "instrument"], min: 30, max: 10000, advantages: "A suitable instrument can support long-term practice.", disadvantages: "Quality, upkeep and lessons can add significant cost.", costs: "Include accessories, tuning, repair, lessons and transport.", cheaper: "Rent or borrow an instrument before buying." },
      { name: "Hobby or entertainment", terms: ["hobby", "entertainment", "concert", "movie", "movies", "game", "games"], min: 0, max: 1000, unit: "per activity or item", advantages: "A planned hobby can be enjoyable and social.", disadvantages: "Tickets, subscriptions and small purchases can add up.", costs: "Check repeat fees, travel, equipment and cancellation terms.", cheaper: "Set a monthly limit and try free or low-cost activities." },
    ],
  },
};

const moneyHelpTopics = [
  {
    pattern: /\b(trad(?:e|ing)|buy(?:ing)?(?: and)? sell(?:ing)?|sell(?:ing)?(?: and)? buy(?:ing)?|shares?|stocks?|market simulator|stock market)\b/,
    reply: "Start with a paper plan or the pretend Market simulator. 1) Choose a company and check its price. 2) Decide how many shares you can afford without using money you need for bills or savings. 3) Use Buy shares to practise purchasing, or enter shares you own and use Sell shares to practise selling. A share's price can go up or down, so never use important or borrowed money. This game uses pretend money and made-up companies, not real investing advice.",
  },
  {
    pattern: /\b(owe|debt|borrow|loan|bill|rent|late payment)\b/,
    reply: "Write down what is owed and when it is due. Don't borrow money or share account details on your own. Talk with a trusted adult so you can make a safe plan.",
  },
  {
    pattern: /\b(spend|spending|shopping|impulse|buying|buy too much)\b/,
    reply: "Try writing down what you spend for a week. Before a non-essential purchase, wait a day and check whether it still fits your budget. You could also set a small spending limit.",
  },
  {
    pattern: /\b(save|saving|savings|goal|put aside)\b/,
    reply: "Choose one savings goal and its price. Set aside a small amount whenever you get money, track your progress, and adjust the amount if it feels too hard.",
  },
  {
    pattern: /\ballowance\b|\bpocket money\b|\bincome\b|\bpaycheck\b|\bearn(?:ing)?s?\b/,
    reply: "When you get your allowance or other money, decide how much to save first. Then plan how to use the rest, and keep a note of what you spend.",
  },
  {
    pattern: /\b(invest(?:ing|ment)?|stocks?|crypto)\b/,
    reply: "Investing can feel confusing. Start by learning what an investment is and how it can lose value as well as gain value. Use the pretend Market simulator to practise without real money. For real investing, don't rush or use money you need; talk it through with a trusted adult. This helper isn't personal financial advice.",
  },
];
const moneyRelatedPattern =
  /\b(money|cash|finance|financial|budget|balance|cost|price|afford|debt|owe|borrow|loan|bill|payment|allowance|pocket money|income|paycheck|earnings?|bank|saving|savings|spending|invest(?:ing|ment)?|trad(?:e|ing)|buy(?:ing)?|sell(?:ing)?|shares?|stocks?|stock market|market simulator|crypto)\b/;
const explicitlyUnrelatedPattern =
  /\b(not (?:about|related to) (?:money|finances?)|not a financial problem|unrelated to (?:money|finances?))\b/;

const getMoneyHelpReply = (question) => {
  const normalizedQuestion = question.toLocaleLowerCase();
  if (
    explicitlyUnrelatedPattern.test(normalizedQuestion) ||
    !moneyRelatedPattern.test(normalizedQuestion)
  ) {
    return "error, please try again.";
  }

  const topic = moneyHelpTopics.find(({ pattern }) => pattern.test(normalizedQuestion));
  return topic?.reply ??
    "Write down how much money you have, what you need to pay for, and what can wait. Make a simple plan, and ask a trusted adult for help if the problem feels difficult or urgent.";
};

const shoppingCurrencyFormatter = new Intl.NumberFormat("en-SG", {
  style: "currency",
  currency: "SGD",
  maximumFractionDigits: 0,
});
const shoppingPrice = (amount) => shoppingCurrencyFormatter.format(amount);
const shoppingProfiles = Object.entries(singaporeShoppingKnowledge)
  .flatMap(([categoryId, category]) =>
    (category.products ?? []).map((product) => ({
      ...product,
      categoryId,
      categoryLabel: category.label,
    })),
  );
const shoppingConversationContext = {
  categoryId: null,
  profiles: [],
  vehicles: [],
  budget: null,
  monthlyIncome: null,
};
const shoppingEstimateNotice =
  "Offline estimate only: this price guide has no live listings and was not checked today. Confirm current prices, terms and fees before deciding.";

const normalizeShoppingText = (text) =>
  text.toLocaleLowerCase().replace(/[^a-z0-9$]+/g, " ").trim();
const singularShoppingWord = (word) => {
  if (word.endsWith("ies") && word.length > 4) {
    return `${word.slice(0, -3)}y`;
  }
  if (/(?:s|x|z|ch|sh)es$/.test(word) && word.length > 4) {
    return word.slice(0, -2);
  }
  return word.endsWith("s") && word.length > 3
    ? word.slice(0, -1)
    : word;
};
const shoppingTextHasTerm = (text, term) => {
  const textWords = normalizeShoppingText(text).split(/\s+/);
  const termWords = normalizeShoppingText(term).split(/\s+/);
  if (termWords.length === 0 || termWords[0] === "") {
    return false;
  }
  return textWords.some((_, start) =>
    termWords.every((word, offset) => {
      const textWord = textWords[start + offset];
      return textWord !== undefined &&
        singularShoppingWord(textWord) === singularShoppingWord(word);
    }),
  );
};
const findShoppingProfiles = (question) =>
  shoppingProfiles.filter((profile) =>
    profile.terms.some((term) => shoppingTextHasTerm(question, term)),
  );
const getUnlistedVehicleModelTerms = (question) => {
  const knownWords = new Set(
    singaporeShoppingKnowledge.vehicles.models
      .flatMap((vehicle) => [vehicle.brand, vehicle.model])
      .flatMap((name) => normalizeShoppingText(name).split(/\s+/)),
  );
  const commonWords = new Set(
    "a about afford an and are as buy can car cars cheaper compare cost costs current does estimate estimated for from how i in including is it listed much my new of on or price prices reliable singapore the this to used vehicle vehicles versus vs what which".split(" "),
  );
  const mentionedBrand = singaporeShoppingKnowledge.vehicles.models.some(
    (vehicle) => shoppingTextHasTerm(question, vehicle.brand),
  );
  if (!mentionedBrand) {
    return [];
  }
  return normalizeShoppingText(question)
    .split(/\s+/)
    .filter((word) =>
      word.length > 2 &&
      !/^\d+$/.test(word) &&
      !knownWords.has(word) &&
      !commonWords.has(word),
    );
};
const findVehicleModels = (question) => {
  const models = singaporeShoppingKnowledge.vehicles.models;
  const matchedByFullName = models.filter((vehicle) =>
    shoppingTextHasTerm(question, vehicle.model),
  );
  if (matchedByFullName.length > 0) {
    return matchedByFullName;
  }
  const matchedByModel = models.filter((vehicle) =>
    [
      ...vehicle.model.split(/\s+/).filter((part) => part.length >= 4),
    ].some((term) => shoppingTextHasTerm(question, term)),
  );
  if (matchedByModel.length > 0) {
    return matchedByModel;
  }
  if (getUnlistedVehicleModelTerms(question).length > 0) {
    return [];
  }
  return models.filter((vehicle) =>
    shoppingTextHasTerm(question, vehicle.brand),
  );
};
const getShoppingBudget = (question) => {
  if (
    /\b(earn|earnings|income|salary|take[- ]home|paycheck)\b/i.test(question) &&
    !/\b(budget|spend|price|cost)\b/i.test(question)
  ) {
    return null;
  }
  const amountMatch = question.match(
    /(?:sgd\s*)?\$\s*([\d,]+(?:\.\d+)?)|([\d,]+(?:\.\d+)?)\s*(k|thousand)\b/i,
  );
  if (!amountMatch) {
    return null;
  }
  const amount = Number((amountMatch[1] ?? amountMatch[2]).replaceAll(",", ""));
  return Number.isFinite(amount)
    ? Math.round(amount * (amountMatch[3] ? 1000 : 1) * 100) / 100
    : null;
};
const getMonthlyIncome = (question) => {
  const incomeMatch = question.match(
    /\b(?:earn(?:s|ing)?|income|salary|take[- ]home|make)\b[^0-9]{0,24}([\d,]+(?:\.\d+)?)\s*(k|thousand)?/i,
  );
  if (!incomeMatch) {
    return null;
  }
  let income = Number(incomeMatch[1].replaceAll(",", ""));
  if (!Number.isFinite(income)) {
    return null;
  }
  if (incomeMatch[2]) {
    income *= 1000;
  }
  if (/\b(year|yearly|annual|annually)\b/i.test(question)) {
    income /= 12;
  }
  return income;
};
const getProfilePriceRange = (profile) =>
  profile.range ??
  `${shoppingPrice(profile.min)} to ${shoppingPrice(profile.max)}${profile.unit ? ` ${profile.unit}` : ""}`;
const isComparisonQuestion = (question) =>
  /\b(compare|comparison|versus|vs|cheaper|cheapest|best value|which one|which is better|options)\b/i.test(question);
const isAffordabilityQuestion = (question) =>
  /\b(afford|budget|can i buy|can we buy|worth buying|worth it|should i buy)\b/i.test(question);

const makeShoppingTable = (headers, rows) => ({ headers, rows });

const getVehicleReply = (question, rememberedVehicles = []) => {
  const vehicles = findVehicleModels(question);
  const matchedVehicles = vehicles.length > 0 ? vehicles : rememberedVehicles;
  const allCars = singaporeShoppingKnowledge.vehicles.models;
  const sortedCars = [...allCars].sort((first, second) => first.price - second.price);
  const unlistedModels = getUnlistedVehicleModelTerms(question);
  const unsupportedVehicleType =
    /\b(motorcycle|motorbike|used car|used vehicle|electric vehicle|electric car|ev)\b/i.test(question) &&
    vehicles.length === 0;
  const options = matchedVehicles.length > 0
    ? matchedVehicles
    : unlistedModels.length > 0 || unsupportedVehicleType
      ? []
      : sortedCars.slice(0, 3);
  const wantsComparison = isComparisonQuestion(question) || options.length > 1 || /\bcheapest\b/i.test(question);
  const rows = options.map((vehicle) => {
    const cheapest = vehicle.price === sortedCars[0].price;
    return [
      `${vehicle.brand} ${vehicle.model}`,
      shoppingPrice(vehicle.price),
      cheapest ? "Lowest price in this supplied list" : `${shoppingPrice(vehicle.price - sortedCars[0].price)} above its lowest listed price`,
    ];
  });
  const textParts = [
    options.length === 0
      ? unsupportedVehicleType
        ? "The supplied vehicle list does not identify prices for this vehicle type or current listings."
        : `I don't have ${unlistedModels.length > 0 ? `the model matching "${unlistedModels.join(" ")}"` : "a matching model"} in the supplied vehicle list. I won't guess its price.`
      : `Car prices below are preliminary Singapore estimates including COE. ${options.length === 1 ? `${options[0].brand} ${options[0].model} is listed at ${shoppingPrice(options[0].price)}.` : "The table compares the matching listed models."}`,
    "COE and vehicle prices can change, so these are not guaranteed dealer prices. This list has no model specifications or reliability data, so I can't rank reliability from it.",
    unsupportedVehicleType
      ? "The supplied data does not estimate this vehicle type. Check current COE, insurance, road tax, energy, parking, ERP and maintenance costs before comparing it."
      : "Owning a car also costs money for insurance, road tax, petrol or electricity, parking, ERP and maintenance. As a rough, unverified planning example only, allow about $800 to $1,500 a month for running costs, before any loan payment; real costs can be outside that range.",
  ];

  if (matchedVehicles.length === 1 && !wantsComparison) {
    const cheaperAlternatives = sortedCars
      .filter((vehicle) => vehicle.price < matchedVehicles[0].price)
      .slice(0, 3);
    if (cheaperAlternatives.length > 0) {
      textParts.push(
        `Lower-priced alternatives in this list include ${cheaperAlternatives.map((vehicle) => `${vehicle.brand} ${vehicle.model} (${shoppingPrice(vehicle.price)})`).join(", ")}.`,
      );
    }
  }
  if (/\breliable|reliability\b/i.test(question)) {
    textParts.push("For reliability, compare independent inspection results, service history, warranty and repair costs; this price list doesn't contain those details.");
  }
  if (wantsComparison) {
    textParts.push("The lowest listed price is not automatically the best choice. Compare your budget, the journeys you make and the total ownership costs before choosing.");
  }
  if (options.length === 0) {
    textParts.push("Share a model name or check a current dealer/listing quote. The supplied list covers only its 12 named car models.");
  } else if (vehicles.length === 0 && rememberedVehicles.length === 0) {
    textParts.push("Tell me the model or your budget if you want a closer comparison.");
  }
  shoppingConversationContext.categoryId = "vehicles";
  shoppingConversationContext.vehicles = options;
  shoppingConversationContext.profiles = [];
  shoppingConversationContext.budget = getShoppingBudget(question) ?? shoppingConversationContext.budget;
  shoppingConversationContext.monthlyIncome = getMonthlyIncome(question) ?? shoppingConversationContext.monthlyIncome;
  return {
    text: `${textParts.join("\n\n")}\n\n${shoppingEstimateNotice}`,
    table: wantsComparison
      ? makeShoppingTable(["Option", "Estimated price (SGD)", "Price comparison"], rows)
      : null,
  };
};

const getAffordabilityReply = (question, profile) => {
  const monthlyIncome = getMonthlyIncome(question) ??
    shoppingConversationContext.monthlyIncome;
  const budget = getShoppingBudget(question) ??
    shoppingConversationContext.budget;
  const isVehicle = profile?.categoryId === "vehicles" ||
    shoppingConversationContext.categoryId === "vehicles";

  if (isVehicle) {
    const cheapestCar = [...singaporeShoppingKnowledge.vehicles.models]
      .sort((first, second) => first.price - second.price)[0];
    const requestedCar = findVehicleModels(question)[0] ?? cheapestCar;
    if (!monthlyIncome) {
      return {
        text: `${requestedCar.brand} ${requestedCar.model} is listed at ${shoppingPrice(requestedCar.price)} upfront, including estimated COE. The lowest price in the supplied list is ${shoppingPrice(cheapestCar.price)}. A car also has insurance, road tax, petrol or electricity, parking, ERP and maintenance costs. I can't judge affordability from the purchase price alone. Share your monthly take-home income, regular bills/debts, savings and actual running-cost quotes for an illustrative budget check. Don't take on a loan just to make the upfront price seem smaller.\n\n${shoppingEstimateNotice}\n\nThis is an illustration, not personal financial advice.`,
        table: null,
      };
    }
    const runningCosts = { min: 800, max: 1500 };
    const lowShare = Math.round((runningCosts.min / monthlyIncome) * 100);
    const highShare = Math.round((runningCosts.max / monthlyIncome) * 100);
    const monthsOfIncome = Math.round((requestedCar.price / monthlyIncome) * 10) / 10;
    shoppingConversationContext.categoryId = "vehicles";
    shoppingConversationContext.vehicles = [requestedCar];
    shoppingConversationContext.monthlyIncome = monthlyIncome;
    return {
      text: `Using the monthly income you gave (${shoppingPrice(monthlyIncome)}), ${requestedCar.brand} ${requestedCar.model} costs ${shoppingPrice(requestedCar.price)} upfront—about ${monthsOfIncome} months of that income before bills or savings. That comparison is only to show scale, not a savings target.\n\nAn unverified planning example for running costs is ${shoppingPrice(runningCosts.min)} to ${shoppingPrice(runningCosts.max)} per month before any loan payment (about ${lowShare}% to ${highShare}% of that income). Actual insurance, road tax, energy, parking, ERP and maintenance costs vary. This does not show that a car is affordable: first protect rent, food, bills, debt payments, regular savings and emergency savings. Do not rely on a loan to make an unaffordable purchase look affordable.\n\n${shoppingEstimateNotice}\n\nThis is an illustration, not personal financial advice.`,
      table: makeShoppingTable(
        ["Planning item", "Illustrative amount (SGD)", "What it means"],
        [
          [`${requestedCar.brand} ${requestedCar.model} upfront`, shoppingPrice(requestedCar.price), "Preliminary estimate including COE"],
          ["Monthly running costs", `${shoppingPrice(runningCosts.min)} to ${shoppingPrice(runningCosts.max)}`, "Unverified example; excludes loan payments"],
        ],
      ),
    };
  }

  if (!profile) {
    return {
      text: "I need to know what you are considering before I can compare it with your budget. Share the item, your budget or monthly take-home pay, and the bills or savings you need to protect. Having enough for the upfront price alone does not prove a purchase is affordable.",
      table: null,
    };
  }
  const estimate = profile.min === undefined ? "No reliable offline price range is available for this item." : `The rough range is ${getProfilePriceRange(profile)}.`;
  const budgetMessage = budget
    ? ` Your stated budget is ${shoppingPrice(budget)}.`
    : "";
  const nextStep = budget
    ? "That comparison only checks the rough upfront range. It does not show that the full purchase or its ongoing costs fit your finances."
    : "Share your budget or monthly take-home pay, regular bills and savings goals for a more useful illustration.";
  shoppingConversationContext.monthlyIncome = monthlyIncome ?? shoppingConversationContext.monthlyIncome;
  return {
    text: `${estimate}${budgetMessage} ${nextStep} Add regular bills, debt, savings, delivery, setup and repeat costs before deciding.\n\n${shoppingEstimateNotice}\n\nThis is an illustration, not personal financial advice.`,
    table: null,
  };
};

const getProfileShoppingReply = (question, profiles) => {
  const profile = profiles[0];
  const comparison = isComparisonQuestion(question) || profiles.length > 1;
  shoppingConversationContext.categoryId = profile.categoryId;
  shoppingConversationContext.profiles = profiles;
  shoppingConversationContext.vehicles = [];
  shoppingConversationContext.budget = getShoppingBudget(question) ?? shoppingConversationContext.budget;
  shoppingConversationContext.monthlyIncome = getMonthlyIncome(question) ?? shoppingConversationContext.monthlyIncome;
  if (isAffordabilityQuestion(question)) {
    return getAffordabilityReply(question, profile);
  }

  const textParts = profiles.map((item) =>
    `${item.name}: ${item.min === undefined ? item.range : getProfilePriceRange(item)}. ${item.advantages} ${item.disadvantages} Extra costs: ${item.costs}`,
  );
  const cheaperOptions = profiles
    .map((item) => item.cheaper)
    .filter(Boolean);
  if (cheaperOptions.length > 0) {
    textParts.push(`Cheaper ideas: ${[...new Set(cheaperOptions)].join("; ")}.`);
  }
  textParts.push(
    "Worth buying? It depends on your budget, how often you will use it and whether a lower-cost option meets the need. Share your budget and the features that matter for a more useful recommendation.",
    shoppingEstimateNotice,
  );

  let table = null;
  if (comparison) {
    const rows = profiles.map((item) => [
      item.name,
      item.min === undefined ? item.range : getProfilePriceRange(item),
      item.cheaper ?? "Compare the features you will actually use.",
    ]);
    if (profiles.length === 1 && profile.min !== undefined) {
      const span = profile.max - profile.min;
      const lowMax = Math.round((profile.min + span / 3) / 10) * 10;
      const midMax = Math.round((profile.min + 2 * span / 3) / 10) * 10;
      rows.splice(
        0,
        rows.length,
        [`Lower-cost ${profile.name.toLowerCase()}`, `${shoppingPrice(profile.min)} to ${shoppingPrice(lowMax)}`, "Lower upfront cost; check that it meets your needs."],
        [`Mid-range ${profile.name.toLowerCase()}`, `${shoppingPrice(lowMax)} to ${shoppingPrice(midMax)}`, "Balance features against cost; compare actual models."],
        [`Higher-cost ${profile.name.toLowerCase()}`, `${shoppingPrice(midMax)} to ${shoppingPrice(profile.max)}`, "More expensive is not automatically better value."],
      );
    }
    table = makeShoppingTable(["Option", "Estimated price (SGD)", "Value note"], rows);
  }

  return { text: textParts.join("\n\n"), table };
};

const getSingaporeShoppingReply = (question) => {
  const vehicleMatches = findVehicleModels(question);
  const hasVehicleTopic = vehicleMatches.length > 0 ||
    singaporeShoppingKnowledge.vehicles.terms.some((term) =>
      shoppingTextHasTerm(question, term),
    );
  const profiles = findShoppingProfiles(question);
  const followUp = /\b(it|they|them|those|these|which|cheaper|cost|insurance|running costs|what about)\b/i.test(question);
  const asksUnpricedVehicleType =
    /\b(motorcycle|motorbike|used car|used vehicle|electric vehicle|electric car|ev)\b/i.test(question) &&
    vehicleMatches.length === 0;

  if (hasVehicleTopic) {
    if (asksUnpricedVehicleType && isAffordabilityQuestion(question)) {
      return {
        text: "I don't have a trustworthy price range for that vehicle type in the supplied data, so I can't estimate affordability. Get a current upfront quote and include insurance, road tax, petrol or electricity, parking, ERP and maintenance. Compare those costs with your take-home pay, essential bills, debts and savings; don't use a loan to hide a shortfall. This is general guidance, not personal financial advice.",
        table: null,
      };
    }
    return isAffordabilityQuestion(question)
      ? getAffordabilityReply(question, { categoryId: "vehicles" })
      : getVehicleReply(
          question,
          followUp ? shoppingConversationContext.vehicles : [],
        );
  }
  if (profiles.length > 0) {
    return getProfileShoppingReply(question, profiles);
  }
  if (followUp && shoppingConversationContext.categoryId === "vehicles") {
    return isAffordabilityQuestion(question)
      ? getAffordabilityReply(question, { categoryId: "vehicles" })
      : getVehicleReply(question, shoppingConversationContext.vehicles);
  }
  if (followUp && shoppingConversationContext.profiles.length > 0) {
    return getProfileShoppingReply(
      question,
      shoppingConversationContext.profiles,
    );
  }
  if (/\b(buy or rent|rent or buy|better to buy|better to rent)\b/i.test(question)) {
    shoppingConversationContext.categoryId = "housing";
    return {
      text: "Renting usually means a smaller upfront commitment and more flexibility, but rent continues and does not buy the home. Buying may suit a longer stay, but needs a large upfront payment and brings loan interest, maintenance and other costs. Compare the likely time in the home, deposit, monthly payment, fees, savings and flexibility; check current HDB eligibility and prices before deciding.\n\nThis assistant has no live housing listings, so it cannot say which is cheaper for your situation.",
      table: makeShoppingTable(
        ["Choice", "Possible advantage", "Costs and trade-offs"],
        [
          ["Rent", "More flexibility and usually less upfront than buying", "Ongoing rent, deposit, utilities and lease conditions"],
          ["Buy", "May suit a long-term home plan", "Large upfront payment, loan interest, fees, repairs and less flexibility"],
        ],
      ),
    };
  }
  if (/\b(move|moving|new home|new house)\b/i.test(question)) {
    return {
      text: "Buy essentials first: a safe place to sleep, basic cooking and cleaning items, and anything needed for work or school. Measure rooms before buying furniture. Delay decor and upgrades until you know what you actually use. Share your move-in budget and household size and I can help make a priority list.",
      table: null,
    };
  }
  if (/\b(what can i buy|what should i buy)\b/i.test(question)) {
    const budget = getShoppingBudget(question);
    return {
      text: `${budget ? `With ${shoppingPrice(budget)},` : "With your budget,"} I need to know the category and what matters most before suggesting options. Tell me whether you mean electronics, home items, transport, education, or everyday needs. Keep rent, bills, debt payments and savings separate from shopping money.`,
      table: null,
    };
  }
  return { text: getMoneyHelpReply(question), table: null };
};

const appendMoneyHelpMessage = (className, message) => {
  const paragraph = document.createElement("p");
  paragraph.className = className;
  paragraph.textContent = message;
  moneyHelpChatLog.append(paragraph);
};

const appendMoneyHelpReply = (reply) => {
  const message = document.createElement("div");
  message.className = "helper-message shopping-assistant-message";
  const paragraph = document.createElement("p");
  paragraph.textContent = reply.text;
  message.append(paragraph);

  if (reply.table) {
    const wrapper = document.createElement("div");
    wrapper.className = "shopping-comparison-wrapper";
    const table = document.createElement("table");
    table.className = "shopping-comparison";
    const head = document.createElement("thead");
    const headingRow = document.createElement("tr");
    reply.table.headers.forEach((label) => {
      const heading = document.createElement("th");
      heading.scope = "col";
      heading.textContent = label;
      headingRow.append(heading);
    });
    head.append(headingRow);

    const body = document.createElement("tbody");
    reply.table.rows.forEach((values) => {
      const row = document.createElement("tr");
      values.forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        row.append(cell);
      });
      body.append(row);
    });
    table.append(head, body);
    wrapper.append(table);
    message.append(wrapper);
  }
  moneyHelpChatLog.append(message);
};

moneyHelpForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const question = moneyHelpQuestion.value.trim();
  if (!question) {
    return;
  }

  appendMoneyHelpMessage("user-message", question);
  appendMoneyHelpReply(getSingaporeShoppingReply(question));
  moneyHelpForm.reset();
});

const updatePlantLevelLeaves = () => {
  const mutationFlowers = [];
  const svgNamespace = "http://www.w3.org/2000/svg";
  const makeCircle = (cx, cy, radius, className) => {
    const circle = document.createElementNS(svgNamespace, "circle");
    circle.setAttribute("class", className);
    circle.setAttribute("cx", String(cx));
    circle.setAttribute("cy", String(cy));
    circle.setAttribute("r", String(radius));
    mutationFlowers.push(circle);
  };

  const addBluebell = (x, y) => {
    for (let petal = 0; petal < 5; petal += 1) {
      const angle = (petal * Math.PI * 2) / 5;
      makeCircle(
        x + Math.cos(angle) * 4,
        y + Math.sin(angle) * 4,
        3,
        "plant-mutation-flower-petal",
      );
    }
    makeCircle(x, y, 2, "plant-mutation-flower-center");
  };

  if (moneyState.plantLevel >= 150) {
    [[85, 228], [276, 209], [102, 178], [138, 145], [225, 145]].forEach(
      ([x, y]) => addBluebell(x, y),
    );
  }

  plantLevelLeaves.replaceChildren(...mutationFlowers);
};

const updatePlantProgress = () => {
  const levelMaximum = levelMaximumFor(moneyState.plantLevel);
  const experiencePercentage = Math.min((moneyState.plantExperience / levelMaximum) * 100, 100);
  const stage = plantGrowthStageFor(moneyState.plantLevel);
  const mutations = unlockedPlantMutations();

  levelLabel.textContent = `Level ${formatNumber(moneyState.plantLevel)}`;
  xpLabel.textContent =
    `${formatNumber(moneyState.plantExperience)} / ${formatNumber(levelMaximum)} XP`;
  experienceBar.setAttribute("aria-valuemax", String(levelMaximum));
  experienceBar.setAttribute("aria-valuenow", String(moneyState.plantExperience));
  experienceProgress.style.width = `${experiencePercentage}%`;
  plantGrowthStageLabel.textContent = `Growth stage: ${stage.label}`;
  plantUpgradeSummary.textContent =
    `Sunlight: ${formatNumber(Number(sunlightXpPerMinute().toFixed(1)))} XP/min · ` +
    `Water/fertiliser: ${formatMultiplier(rootGrowthMultipliers[moneyState.plantUpgrades.rootTier])}` +
    `${moneyState.plantUpgrades.mycorrhizae ? " + fungi" : ""}` +
    `${moneyState.plantUpgrades.grafted ? " · Grafting 1.1x" : ""}`;
  const nextMutation = plantMutations.find(
    (mutation) => moneyState.plantLevel < mutation.level,
  );
  const mutationBonusText = mutations.map((mutation) => {
    const xpBonus = Math.round((mutation.xpMultiplier - 1) * 100);
    return `${mutation.label} (+${xpBonus}% XP)`;
  });
  plantMutationSummary.textContent = mutations.length
    ? `${mutationBonusText.join(", ")} unlocked.` +
      (nextMutation ? ` Next: ${nextMutation.label} at level ${formatNumber(nextMutation.level)}.` : " All mutations unlocked.")
    : `Next mutation: ${nextMutation.label} at level ${formatNumber(nextMutation.level)}.`;
  if (
    Date.now() < moneyState.plantUpgrades.fertilizerBoostUntil
  ) {
    plantMutationSummary.textContent += " Super Bloom is doubling XP.";
  }
  plantArt.setAttribute("aria-label", `A ${stage.label.toLowerCase()} plant growing in a terracotta pot`);
  plantGrowthStages.forEach((growthStage) => {
    plantScene.classList.toggle(
      `growth-stage-${growthStage.id}`,
      growthStage.id === stage.id,
    );
  });
  plantMutations.forEach((mutation) => {
    plantScene.classList.toggle(
      `mutation-${mutation.id}`,
      moneyState.plantLevel >= mutation.level,
    );
  });
  updatePlantLevelLeaves();
};

const awardPlantLevelReward = (level) => {
  if (level % 10 === 0) {
    if (level <= moneyState.lastRewardedPlantMilestone) {
      return;
    }

    const rewardType = ((level / 10) - 1) % 3;
    if (rewardType === 0) {
      moneyState.tokens += 2;
    } else if (rewardType === 2) {
      const boostStartedAt = Date.now();
      moneyState.plantUpgrades.fertilizerBoostStartedAt = boostStartedAt;
      moneyState.plantUpgrades.fertilizerBoostUntil =
        boostStartedAt + 60 * 60 * 1000;
    }
    moneyState.lastRewardedPlantMilestone = level;
  } else if (level % 5 === 0) {
    moneyState.inventory.slowReleasePellets += 1;
  }
};

const awardPlantExperience = (
  experience,
  source = "deposit",
  includeTimedBoost = true,
) => {
  const adjustedExperience = source === "unmodified"
    ? experience
    : Math.round(
        experience *
        plantExperienceMultiplier(source, Date.now(), includeTimedBoost),
      );
  let remainingExperience = adjustedExperience;
  let leveledUp = false;

  while (remainingExperience > 0) {
    const levelMaximum = levelMaximumFor(moneyState.plantLevel);
    const experienceToNextLevel = levelMaximum - moneyState.plantExperience;

    if (remainingExperience < experienceToNextLevel) {
      moneyState.plantExperience += remainingExperience;
      remainingExperience = 0;
    } else {
      remainingExperience -= experienceToNextLevel;
      moneyState.plantLevel += 1;
      moneyState.plantExperience = 0;
      awardPlantLevelReward(moneyState.plantLevel);
      leveledUp = true;
    }
  }
  if (leveledUp) {
    updateMoneyBalance();
    renderPlantInventory();
  }
  return adjustedExperience;
};

const awardCreditsForDeposit = (amount) => {
  accruePassivePlantExperience();
  const accumulatedDollars =
    Math.round((moneyState.creditRemainder + amount) * 100) / 100;
  const earnedCredits = Math.floor(accumulatedDollars);

  moneyState.creditRemainder =
    Math.round((accumulatedDollars - earnedCredits) * 100) / 100;
  moneyState.credits =
    Math.round((moneyState.credits + amount) * 100) / 100;
  awardPlantExperience(earnedCredits, "unmodified");
};

const plantCareOptions = {
  water: {
    cost: 20,
    experience: 20,
    experienceSource: "watering",
    duration: 3000,
    countKey: "wateringUsesToday",
    effectClass: "is-watering",
    usesLabel: wateringUsesLabel,
    verb: "water the plant",
    useName: "watering",
  },
  fertilize: {
    cost: 50,
    experience: 50,
    experienceSource: "fertilizer",
    duration: 4000,
    countKey: "fertilizerUsesToday",
    effectClass: "is-fertilizing",
    usesLabel: fertilizerUsesLabel,
    verb: "buy fertilizer",
    useName: "fertilizer",
  },
};
let plantActionRunning = false;

const updatePlantActionCounters = () => {
  Object.values(plantCareOptions).forEach((action) => {
    const usesLeft = Math.max(0, 5 - moneyState[action.countKey]);
    action.usesLabel.textContent =
      `${formatNumber(usesLeft)} of ${formatNumber(5)} ${action.useName} uses left today`;
  });
};

const showPlantActionNotice = (message, isError = false) => {
  plantActionNotice.textContent = message;
  plantActionNotice.hidden = false;
  plantActionNotice.classList.toggle("is-error", isError);
};

const startPlantCareAction = (actionName) => {
  accruePassivePlantExperience();
  const action = plantCareOptions[actionName];
  if (!action) {
    throw new Error(`Unknown plant care action: ${actionName}`);
  }
  if (plantActionRunning) {
    return;
  }

  resetDailySpendingIfNeeded();
  if (moneyState[action.countKey] >= 5) {
    showPlantActionNotice(
      `You've reached today's limit of 5 ${action.useName} uses.`,
      true,
    );
    return;
  }

  if (moneyState.credits < action.cost) {
    const shortfall = action.cost - moneyState.credits;
    showPlantActionNotice(
      `You need ${formatNumber(shortfall)} more credit${shortfall === 1 ? "" : "s"} to ${action.verb}.`,
      true,
    );
    return;
  }

  moneyState.credits -= action.cost;
  moneyState[action.countKey] += 1;
  plantActionRunning = true;
  plantActionNotice.hidden = true;
  plantScene.classList.add(action.effectClass);
  plantActionButtons.forEach((button) => {
    button.disabled = true;
  });
  saveMoneyState();
  updateMoneyBalance();
  updatePlantActionCounters();
  if (actionName === "water") {
    recordDashboardActivity("Watered your plant.");
    completeDailyMission("water");
  } else {
    recordDashboardActivity("Fertilized your plant.");
  }

  window.setTimeout(() => {
    plantScene.classList.remove(action.effectClass);
    const experienceAwarded = awardPlantExperience(
      action.experience,
      action.experienceSource,
    );
    plantActionRunning = false;
    saveMoneyState();
    updatePlantProgress();
    plantActionButtons.forEach((button) => {
      button.disabled = false;
    });
    showPlantActionNotice(`Done! Your plant gained ${formatNumber(experienceAwarded)} XP.`);
  }, action.duration);
};

const showPlantShopStatus = (message, isError = false) => {
  plantShopStatus.textContent = message;
  plantShopStatus.hidden = message === "";
  plantShopStatus.classList.toggle("is-error", isError);
};

const setPlantInventoryStatus = (message, isError = false) => {
  plantInventoryStatus.textContent = message;
  plantInventoryStatus.hidden = message === "";
  plantInventoryStatus.classList.toggle("is-error", isError);
};

const renderPlantInventory = () => {
  const totalItems = plantInventoryItems.reduce(
    (total, item) => total + item.getCount(),
    0,
  );
  plantInventoryCount.textContent =
    `${formatNumber(totalItems)} item${totalItems === 1 ? "" : "s"}`;
  plantInventoryEmpty.hidden = totalItems > 0;
  plantInventoryList.hidden = totalItems === 0;
  if (totalItems === 0) {
    setPlantInventoryStatus("");
  }

  const rows = plantInventoryItems.filter((item) => item.getCount() > 0).map((item) => {
    const count = item.getCount();
    const row = document.createElement("li");
    row.className = "plant-inventory-item";
    const details = document.createElement("div");
    details.className = "plant-inventory-details";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const description = document.createElement("span");
    description.textContent = item.description;
    const quantity = document.createElement("span");
    quantity.className = "plant-inventory-quantity";
    quantity.textContent = `Quantity: ${formatNumber(count)}`;
    details.append(name, description, quantity);

    const useButton = document.createElement("button");
    useButton.className = "plant-inventory-use-button";
    useButton.type = "button";
    useButton.dataset.inventoryItem = item.id;
    useButton.textContent = "Use";
    useButton.disabled = count === 0 || Boolean(item.canUse && !item.canUse());
    useButton.setAttribute("aria-label", `Use ${item.name}`);
    setTooltipDescription(useButton, `Use ${item.name} to apply its effect to your plant.`);
    row.append(details, useButton);
    return row;
  });
  plantInventoryList.replaceChildren(...rows);
};

const usePlantInventoryItem = (itemId) => {
  const item = plantInventoryItems.find((inventoryItem) => inventoryItem.id === itemId);
  if (!item) {
    throw new Error(`Unknown plant inventory item: ${itemId}`);
  }
  if (item.getCount() < 1) {
    setPlantInventoryStatus(`You don't have any ${item.name} to use.`, true);
    return;
  }
  if (item.canUse && !item.canUse()) {
    setPlantInventoryStatus(
      `${item.name} can only be used after the previous upgrade is active.`,
      true,
    );
    return;
  }

  accruePassivePlantExperience();
  item.consume();
  let useMessage;
  if (item.activate) {
    useMessage = `${item.name} activated. ${item.activate()}`;
  } else {
    const now = Date.now();
    const experience = awardPlantExperience(
      item.experience,
      item.source,
      !item.startsTimedBoost,
    );
    if (item.startsTimedBoost) {
      moneyState.plantUpgrades.fertilizerBoostStartedAt = now;
      moneyState.plantUpgrades.fertilizerBoostUntil = now + 60 * 60 * 1000;
    }
    useMessage = item.startsTimedBoost
      ? `${item.name} used. Your plant gained ${formatNumber(experience)} XP and double XP is active for 1 hour.`
      : `${item.name} used. Your plant gained ${formatNumber(experience)} XP.`;
  }

  saveMoneyState();
  updateMoneyBalance();
  updatePlantProgress();
  renderPlantShopCatalog();
  renderPlantInventory();
  setPlantInventoryStatus(useMessage);
  recordDashboardActivity(`Used ${item.name} for your plant.`);
};

const highestAvailablePlantUpgradeTier = (upgradeKey) => {
  let tier = moneyState.plantUpgrades[upgradeKey];
  while (true) {
    const nextProduct = plantShopProducts.find(
      (product) => product.upgrade === upgradeKey && product.tier === tier + 1,
    );
    if (!nextProduct || moneyState.inventory[nextProduct.inventoryKey] < 1) {
      return tier;
    }
    tier += 1;
  }
};

const plantShopProductState = (product) => {
  if (product.category === "Fertilisers" && moneyState.plantLevel < 3) {
    return "level-locked";
  }
  if (product.category === "XP multipliers" && moneyState.plantLevel < 7) {
    return "level-locked";
  }
  if (
    product.fertilizerTier &&
    product.fertilizerTier > moneyState.plantUpgrades.fertilizerTier + 1
  ) {
    return "locked";
  }
  if (product.upgrade) {
    const currentTier = moneyState.plantUpgrades[product.upgrade];
    if (
      currentTier >= product.tier ||
      moneyState.inventory[product.inventoryKey] > 0
    ) {
      return "owned";
    }
    return product.tier > highestAvailablePlantUpgradeTier(product.upgrade) + 1
      ? "locked"
      : "available";
  }
  if (
    (product.kind === "mycorrhizae" &&
      (moneyState.plantUpgrades.mycorrhizae ||
        moneyState.inventory[product.inventoryKey] > 0)) ||
    (product.kind === "grafting" &&
      (moneyState.plantUpgrades.grafted ||
        moneyState.inventory[product.inventoryKey] > 0))
  ) {
    return "owned";
  }
  return "available";
};

const renderPlantShopCatalog = () => {
  const categories = [...new Set(plantShopProducts.map((product) => product.category))];
  const sections = categories.map((category) => {
    const section = document.createElement("section");
    section.className = "plant-shop-group";
    const heading = document.createElement("h3");
    heading.textContent = category;
    const productGrid = document.createElement("div");
    productGrid.className = "plant-shop-products";

    plantShopProducts
      .filter((product) => product.category === category)
      .forEach((product) => {
        const card = document.createElement("article");
        card.className = "plant-upgrade-card";
        const name = document.createElement("h4");
        name.textContent = product.name;
        const description = document.createElement("p");
        description.textContent = product.description;
        const price = document.createElement("p");
        price.className = "plant-upgrade-price";
        price.textContent = `Price: ${formatNumber(product.price)} credits`;
        const state = plantShopProductState(product);
        const stateLabel = document.createElement("p");
        stateLabel.className = "plant-upgrade-state";
        const button = document.createElement("button");
        button.className = "shop-buy-button";
        button.type = "button";

        if (state === "owned") {
          const stored = moneyState.inventory[product.inventoryKey] > 0;
          stateLabel.textContent = stored ? "In your inventory" : "Already active";
          button.textContent = stored ? "In inventory" : "Already active";
          button.disabled = true;
        } else if (state === "level-locked") {
          const requiredLevel = product.category === "Fertilisers" ? 3 : 7;
          stateLabel.textContent = `Unlock this at plant level ${formatNumber(requiredLevel)}.`;
          button.textContent = `Locked until level ${formatNumber(requiredLevel)}`;
          button.disabled = true;
        } else if (state === "locked") {
          const previousFertilizer = product.fertilizerTier
            ? plantShopProducts.find(
                (item) => item.fertilizerTier === product.fertilizerTier - 1,
              )
            : null;
          stateLabel.textContent = previousFertilizer
            ? `Buy ${previousFertilizer.name} first.`
            : "Buy the previous upgrade first.";
          button.textContent = "Locked";
          button.disabled = true;
        } else if (moneyState.credits < product.price) {
          stateLabel.textContent =
            `Need ${formatNumber(product.price - moneyState.credits)} more credits.`;
          button.textContent = `Buy for ${formatNumber(product.price)} credits`;
          button.disabled = true;
        } else {
          stateLabel.textContent = "Ready to buy";
          button.textContent = `Buy for ${formatNumber(product.price)} credits`;
          button.addEventListener("click", () => purchasePlantShopProduct(product.id));
        }

        setTooltipDescription(
          button,
          button.disabled
            ? stateLabel.textContent
            : `Buy ${product.name} for ${formatNumber(product.price)} credits and add it to your plant inventory.`,
        );
        card.replaceChildren(name, description, price, stateLabel, button);
        productGrid.append(card);
      });

    section.replaceChildren(heading, productGrid);
    return section;
  });
  plantShopCatalog.replaceChildren(...sections);
};

const purchasePlantShopProduct = (productId) => {
  const product = plantShopProducts.find((item) => item.id === productId);
  if (!product) {
    throw new Error(`Unknown plant shop product: ${productId}`);
  }

  accruePassivePlantExperience();
  const state = plantShopProductState(product);
  if (state === "owned") {
    showPlantShopStatus(`${product.name} has already been purchased.`, true);
    return;
  }
  if (state === "level-locked") {
    const requiredLevel = product.category === "Fertilisers" ? 3 : 7;
    showPlantShopStatus(
      `${product.category} unlock when your plant reaches level ${formatNumber(requiredLevel)}.`,
      true,
    );
    return;
  }
  if (state === "locked") {
    const previousFertilizer = product.fertilizerTier
      ? plantShopProducts.find(
          (item) => item.fertilizerTier === product.fertilizerTier - 1,
        )
      : null;
    showPlantShopStatus(
      previousFertilizer
        ? `Buy ${previousFertilizer.name} first to unlock ${product.name}.`
        : "Buy the previous upgrade in that row first.",
      true,
    );
    return;
  }
  if (moneyState.credits < product.price) {
    showPlantShopStatus(
      `You need ${formatNumber(product.price - moneyState.credits)} more credits to buy ${product.name}.`,
      true,
    );
    renderPlantShopCatalog();
    return;
  }

  if (!product.inventoryKey) {
    throw new Error(`Plant shop product cannot be stored: ${product.id}`);
  }

  moneyState.credits -= product.price;
  moneyState.inventory[product.inventoryKey] += 1;
  const purchaseMessage = `${product.name} added to your inventory. Use it when you're ready.`;

  if (product.fertilizerTier) {
    moneyState.plantUpgrades.fertilizerTier = Math.max(
      moneyState.plantUpgrades.fertilizerTier,
      product.fertilizerTier,
    );
  }

  saveMoneyState();
  updateMoneyBalance();
  updatePlantProgress();
  renderPlantInventory();
  showPlantShopStatus(purchaseMessage);
  recordDashboardActivity(`Purchased ${product.name}.`);
};

const accruePassivePlantExperience = (now = Date.now()) => {
  const upgrades = moneyState.plantUpgrades;
  const sunlightInterval = 60 * 1000;
  const maxOfflineTime = 7 * 24 * 60 * 60 * 1000;
  const elapsed = now - upgrades.sunlightUpdatedAt;
  if (elapsed < 0) {
    upgrades.sunlightUpdatedAt = now;
    saveMoneyState();
    return 0;
  }
  if (elapsed === 0) {
    return 0;
  }

  const processedTime = Math.min(elapsed, maxOfflineTime);
  const elapsedMinutes = Math.floor(processedTime / sunlightInterval);
  if (elapsedMinutes === 0) {
    if (elapsed > maxOfflineTime) {
      upgrades.sunlightUpdatedAt = now;
      saveMoneyState();
    }
    return 0;
  }

  const elapsedMs = elapsedMinutes * sunlightInterval;
  const accrualEnd = upgrades.sunlightUpdatedAt + elapsedMs;
  const boostStart = Math.max(upgrades.sunlightUpdatedAt, upgrades.fertilizerBoostStartedAt);
  const boostEnd = Math.min(accrualEnd, upgrades.fertilizerBoostUntil);
  const boostedMs = Math.max(0, boostEnd - boostStart);
  const baseRate =
    sunlightBaseRates[upgrades.soilTier] *
    plantExperienceMultiplier("sunlight", now, false);
  const experience = Math.floor(((elapsedMs + boostedMs) / sunlightInterval) * baseRate);

  if (elapsed > maxOfflineTime) {
    upgrades.sunlightUpdatedAt = now;
  } else {
    upgrades.sunlightUpdatedAt += elapsedMs;
  }
  if (experience > 0) {
    awardPlantExperience(experience, "unmodified");
    updatePlantProgress();
  }
  saveMoneyState();
  return experience;
};

const updateDailySpending = () => {
  const allowance = moneyState.allowance;
  const spent = moneyState.dailySpent;
  const percentage = (spent / allowance) * 100;
  const remaining = Math.max(0, allowance - spent);
  const displayedPercentage = Math.min(percentage, 100);

  dailySpendingSummary.textContent =
    `Spent today: ${formatMoney(spent)} of ${formatMoney(allowance)}`;
  dailySpendingMeter.setAttribute("aria-valuenow", String(displayedPercentage));
  dailySpendingMeter.setAttribute(
    "aria-valuetext",
    `${formatMoney(spent)} spent of ${formatMoney(allowance)}`,
  );
  dailySpendingProgress.style.width = `${displayedPercentage}%`;
  dailySpendingProgress.classList.toggle("is-near-limit", percentage >= 75 && percentage < 100);
  dailySpendingProgress.classList.toggle("is-over-limit", percentage >= 100);

  if (percentage >= 100) {
    dailyWarning.textContent = spent === allowance
      ? "You've reached your daily allowance."
      : `You've exceeded your daily allowance by ${formatMoney(spent - allowance)}.`;
    dailyWarning.hidden = false;
  } else if (percentage >= 75) {
    dailyWarning.textContent =
      `You've used ${formatNumber(Math.floor(percentage))}% of your daily allowance. ${formatMoney(remaining)} left today.`;
    dailyWarning.hidden = false;
  } else {
    dailyWarning.textContent = "";
    dailyWarning.hidden = true;
  }
};

const resetDailySpendingIfNeeded = () => {
  const today = todayDateKey();
  const missionsNeedReset = moneyState.dailyMissions.date !== today;
  const spendingNeedsReset = moneyState.date !== today;
  if (!missionsNeedReset && !spendingNeedsReset) {
    return;
  }

  if (spendingNeedsReset) {
    moneyState.dailySpent = 0;
    moneyState.wateringUsesToday = 0;
    moneyState.fertilizerUsesToday = 0;
    moneyState.date = today;
  }
  if (missionsNeedReset) {
    moneyState.dailyMissions = { date: today, completed: [] };
  }
  saveMoneyState();
  updateDailySpending();
  updatePlantActionCounters();
  renderDailyMissions();
};

const scheduleDailyReset = () => {
  const now = new Date();
  const { hour, minute, second } = singaporeDateParts(now);
  const millisecondsUntilMidnight =
    ((24 * 60 - hour * 60 - minute) * 60 - second) * 1000 -
    now.getMilliseconds();
  window.setTimeout(() => {
    resetDailySpendingIfNeeded();
    scheduleDailyReset();
  }, millisecondsUntilMidnight);
};

const setShopPurchaseStatus = (message, isError = false) => {
  shopPurchaseStatus.textContent = message;
  shopPurchaseStatus.hidden = message === "";
  shopPurchaseStatus.classList.toggle("is-error", isError);
};

buySpinTokenPackButton.addEventListener("click", () => {
  if (moneyState.credits < spinTokenPackCost) {
    const shortfall = spinTokenPackCost - moneyState.credits;
    setShopPurchaseStatus(
      `You need ${formatBudgetMoney(shortfall)} more credits to buy one spin token.`,
      true,
    );
    return;
  }

  moneyState.credits -= spinTokenPackCost;
  moneyState.tokens += spinTokenPackSize;
  saveMoneyState();
  updateMoneyBalance();
  setShopPurchaseStatus("You bought 1 spin token. Happy spinning!");
  recordDashboardActivity("Purchased 1 spin token.");
});

let wheelSpinInProgress = false;
let wheelRotationDegrees = 0;
const updateWheelSpinButtonState = () => {
  wheelSpinButton.disabled =
    wheelSpinInProgress || moneyState.tokens < tokensPerWheelSpin;
};
const setWheelStatus = (message, isError = false) => {
  wheelStatus.textContent = message;
  wheelStatus.classList.toggle("is-error", isError);
};

const startWheelSpin = () => {
  if (wheelSpinInProgress) {
    return;
  }

  if (moneyState.tokens < tokensPerWheelSpin) {
    setWheelStatus("You need 1 token to spin. Buy a spin token in the shop first.", true);
    return;
  }

  accruePassivePlantExperience();
  const prize = chooseWheelPrize(Math.floor(Math.random() * wheelRollRange));
  moneyState.tokens -= tokensPerWheelSpin;
  let prizeMessage;

  switch (prize.id) {
    case "growth-tonic":
      moneyState.inventory.growthTonic += 1;
      prizeMessage = "You won a Growth Tonic! It was added to your inventory for 1,000 XP.";
      break;
    case "credits-400":
      moneyState.credits += 400;
      prizeMessage = "You won 400 credits!";
      break;
    case "tokens-20":
      moneyState.tokens += 20;
      prizeMessage = "You won 20 spin tokens!";
      break;
    case "bio-active-soil":
      moneyState.inventory.bioActiveSoil += 1;
      prizeMessage = "You won Bio-Active Soil! It was added to your inventory.";
      break;
    case "loam-soil":
      moneyState.betterSoilBags += 1;
      prizeMessage = "You won a Loam Soil bag! Use it in the plant tab for 200 XP.";
      break;
    case "credits-20":
      moneyState.credits += 20;
      prizeMessage = "You won 20 credits!";
      break;
    case "credits-5":
      moneyState.credits += 5;
      prizeMessage = "You won 5 credits!";
      break;
    case "tokens-1":
      moneyState.tokens += 1;
      prizeMessage = "You won 1 spin token!";
      break;
    default:
      throw new Error(`Unknown wheel prize: ${prize.id}`);
  }

  updatePlantProgress();
  saveMoneyState();
  updateMoneyBalance();
  renderPlantInventory();
  recordDashboardActivity(`Won a prize: ${prizeMessage}`);
  wheelSpinInProgress = true;
  updateWheelSpinButtonState();
  setWheelStatus("The wheel is spinning...");

  const currentAngle = wheelRotationDegrees % 360;
  const extraTurn = (prize.targetRotation - currentAngle + 360) % 360;
  wheelRotationDegrees += 360 * 6 + extraTurn;
  prizeWheel.style.transform = `rotate(${wheelRotationDegrees}deg)`;

  window.setTimeout(() => {
    wheelSpinInProgress = false;
    updateWheelSpinButtonState();
    setWheelStatus(prizeMessage);
  }, 3300);
};

wheelSpinButton.addEventListener("click", startWheelSpin);

marketModeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    setMarketMode(button.dataset.marketMode);
  });
});

marketStockList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const button = target.closest("[data-market-action]");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }

  const card = button.closest("[data-market-asset]");
  const asset = marketAssets.find(
    (marketAsset) => marketAsset.id === card?.getAttribute("data-market-asset"),
  );
  const quantityInput = card?.querySelector("[data-market-quantity]");
  if (!asset || !(quantityInput instanceof HTMLInputElement)) {
    throw new Error("The selected market company is unavailable.");
  }
  if (!quantityInput.checkValidity()) {
    quantityInput.reportValidity();
    return;
  }

  const shares = quantityInput.valueAsNumber;
  if (!Number.isSafeInteger(shares) || shares < 1) {
    setMarketStatus("Enter a whole number of shares greater than zero.", true);
    return;
  }

  const total = Math.round(moneyState.marketPrices[asset.id] * shares * 100) / 100;
  if (button.dataset.marketAction === "buy") {
    if (total > moneyState.marketCash) {
      setMarketStatus("You don't have enough pretend cash for that purchase.", true);
      return;
    }
    moneyState.marketCash =
      Math.round((moneyState.marketCash - total) * 100) / 100;
    const previousShares = moneyState.marketHoldings[asset.id];
    const nextShares = previousShares + shares;
    moneyState.marketAverageBuyPrices[asset.id] =
      (previousShares * moneyState.marketAverageBuyPrices[asset.id] + total) /
      nextShares;
    moneyState.marketHoldings[asset.id] = nextShares;
    const purchaseMessage =
      `Bought ${formatNumber(shares)} share${shares === 1 ? "" : "s"} of ${asset.name} for ${formatMoney(total)}.`;
    const scenarioMessage = applyRandomMarketScenario(asset);
    setMarketStatus(
      scenarioMessage
        ? `${purchaseMessage} ${scenarioMessage}`
        : purchaseMessage,
    );
  } else if (button.dataset.marketAction === "sell") {
    if (shares > moneyState.marketHoldings[asset.id]) {
      setMarketStatus("You don't own enough shares to sell that many.", true);
      return;
    }
    moneyState.marketCash =
      Math.round((moneyState.marketCash + total) * 100) / 100;
    moneyState.marketHoldings[asset.id] -= shares;
    if (moneyState.marketHoldings[asset.id] === 0) {
      moneyState.marketAverageBuyPrices[asset.id] = 0;
    }
    setMarketStatus(
      `Sold ${formatNumber(shares)} share${shares === 1 ? "" : "s"} of ${asset.name} for ${formatMoney(total)}.`,
    );
  } else {
    throw new Error(`Unknown market action: ${button.dataset.marketAction}`);
  }

  saveMoneyState();
  renderMarket();
  recordDashboardActivity(
    `${button.dataset.marketAction === "buy" ? "Bought" : "Sold"} ${formatNumber(shares)} share${shares === 1 ? "" : "s"} of ${asset.name}.`,
  );
});

settingsBackgroundColorInput.addEventListener("change", () => {
  appSettings.backgroundColor = settingsBackgroundColorInput.value;
  appSettings.backgroundImage = "";
  applyAppSettings();
  saveAppSettings();
});

musicTrackInput.addEventListener("change", () => {
  if (activeAudio) {
    stopMusic();
  }
  appSettings.musicTrack = musicTrackInput.value;
  saveAppSettings();
});

musicVolumeInput.addEventListener("input", () => {
  appSettings.musicVolume = musicVolumeInput.valueAsNumber;
  if (activeAudio) {
    activeAudio.masterGain.gain.setTargetAtTime(
      appSettings.musicVolume,
      activeAudio.context.currentTime,
      0.04,
    );
  }
});

musicVolumeInput.addEventListener("change", saveAppSettings);
playMusicButton.addEventListener("click", playSelectedMusic);
stopMusicButton.addEventListener("click", stopMusic);

dailyAllowanceInput.addEventListener("change", () => {
  if (!dailyAllowanceInput.checkValidity()) {
    dailyAllowanceInput.reportValidity();
    return;
  }

  moneyState.allowance = dailyAllowanceInput.valueAsNumber;
  dailyAllowanceInput.value = moneyState.allowance.toFixed(2);
  saveMoneyState();
  updateDailySpending();
});

balanceAmountInputs.forEach((input) => {
  input.addEventListener("input", () => input.setCustomValidity(""));
});

balanceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    resetDailySpendingIfNeeded();
    const action = button.closest(".balance-action");
    const amountInput = action.querySelector(".balance-amount");

    if (!amountInput.checkValidity() || !dailyAllowanceInput.checkValidity()) {
      amountInput.reportValidity();
      dailyAllowanceInput.reportValidity();
      return;
    }

    const change = Number(button.getAttribute("data-balance-change"));
    const amount = amountInput.valueAsNumber;
    if (!Number.isFinite(amount) || amount <= 0) {
      amountInput.setCustomValidity("Enter an amount greater than zero.");
      amountInput.reportValidity();
      return;
    }

    if (
      change < 0 &&
      Math.round(amount * 100) > Math.round(moneyState.balance * 100)
    ) {
      amountInput.setCustomValidity("The amount can't be more than your current balance.");
      amountInput.reportValidity();
      return;
    }

    if (change > 0) {
      moneyState.balance = Math.round((moneyState.balance + amount) * 100) / 100;
      awardCreditsForDeposit(amount);
    } else {
      const previousOverage = Math.max(0, moneyState.dailySpent - moneyState.allowance);
      moneyState.balance = Math.max(0, Math.round((moneyState.balance - amount) * 100) / 100);
      moneyState.dailySpent = Math.round((moneyState.dailySpent + amount) * 100) / 100;
      const newOverage = Math.max(0, moneyState.dailySpent - moneyState.allowance);
      const additionalPenalty = Math.round((newOverage - previousOverage) * 200) / 100;
      moneyState.credits = Math.round((moneyState.credits - additionalPenalty) * 100) / 100;
    }

    saveMoneyState();
    updateMoneyBalance();
    updatePlantProgress();
    updateDailySpending();
    if (change > 0) {
      recordDashboardActivity(`Added ${formatMoney(amount)} to your balance.`);
      completeDailyMission("deposit");
    } else {
      recordDashboardActivity(`Spent ${formatMoney(amount)} from your balance.`);
    }
  });
});

plantActionButtons.forEach((button) => {
  button.addEventListener("click", () => {
    startPlantCareAction(button.getAttribute("data-plant-care"));
  });
});

plantInventoryToggle.addEventListener("click", () => {
  const isExpanded = plantInventoryToggle.getAttribute("aria-expanded") === "true";
  plantInventoryToggle.setAttribute("aria-expanded", String(!isExpanded));
  plantInventoryPanel.hidden = isExpanded;
});

plantInventoryList.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof Element)) {
    return;
  }
  const button = target.closest("[data-inventory-item]");
  if (!(button instanceof HTMLButtonElement)) {
    return;
  }
  usePlantInventoryItem(button.dataset.inventoryItem);
});

accruePassivePlantExperience();
saveMoneyState();
updateMoneyBalance();
renderBudgetItems();
updatePlantProgress();
renderPlantInventory();
applyAppSettings();
setMarketMode("investing");
renderMarket();
updateDailySpending();
updatePlantActionCounters();
renderDailyMissions();
renderDashboardActivities();
scheduleDailyReset();
window.setInterval(accruePassivePlantExperience, 60 * 1000);
window.setInterval(updateMarketPrices, 60 * 1000);
window.setInterval(payMarketDividends, 30 * 1000);
document.addEventListener("visibilitychange", () => {
  resetDailySpendingIfNeeded();
  if (document.visibilityState === "visible") {
    accruePassivePlantExperience();
  }
});
