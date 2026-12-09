const switcher = document.querySelector("[data-switcher]");
const screen = document.getElementById("preview-screen");
const fullImage = document.getElementById("preview-full");
const status = document.getElementById("preview-status");
const detail = document.getElementById("preview-detail");
const detailLabel = document.getElementById("preview-detail-label");
const detailValue = document.getElementById("preview-detail-value");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const previews = {
  inicio: {
    path: "./assets/app-inicio.png",
    description: "Tela inicial do TripMind com o botão Criar roteiro e cartões das próximas viagens.",
    label: "Início",
    detail: ["Próxima viagem", "Rio de Janeiro"],
  },
  roteiro: {
    path: "./assets/app-roteiro.png",
    description: "Roteiro do TripMind com abas por dia, custo estimado e atividades da viagem.",
    label: "Roteiro",
    detail: ["Custo estimado no dia", "R$ 30"],
  },
  orcamento: {
    path: "./assets/app-orcamento.webp",
    description: "Controle de Orçamento do TripMind com gastos registrados e limites para cada categoria.",
    label: "Orçamento",
    detail: ["Gasto registrado", "R$ 450"],
  },
};

function animate(element, frames, duration, delay = 0) {
  if (reducedMotion.matches || !element?.animate) return undefined;
  return element.animate(frames, {
    duration,
    delay,
    easing: "cubic-bezier(.23,.7,.3,1)",
    fill: "backwards",
  });
}

if (switcher && screen && fullImage && status && detailLabel && detailValue) {
  const buttons = [...switcher.querySelectorAll("button[data-preview]")];
  Object.values(previews).slice(1).forEach(({ path }) => {
    new Image().src = path;
  });
  let animation;
  let detailAnimation;
  switcher.hidden = false;

  const setPreview = (name) => {
    const button = buttons.find((option) => option.dataset.preview === name);
    if (!button || button.getAttribute("aria-pressed") === "true") return;

    const preview = previews[name];
    screen.src = preview.path;
    screen.alt = preview.description;
    fullImage.href = preview.path;
    [detailLabel.textContent, detailValue.textContent] = preview.detail;
    buttons.forEach((option) => option.setAttribute("aria-pressed", String(option === button)));
    status.textContent = `Prévia da tela ${preview.label}.`;
    animation?.cancel();
    detailAnimation?.cancel();
    animation = animate(screen, [
      { opacity: .25, translate: "0 7px", scale: ".985" },
      { opacity: 1, translate: "0 0", scale: "1" },
    ], 360);
    detailAnimation = animate(detail, [
      { opacity: .3, translate: "8px 0" },
      { opacity: 1, translate: "0 0" },
    ], 380, 35);
  };

  buttons.forEach((button) => {
    button.addEventListener("click", () => setPreview(button.dataset.preview));
  });
  document.querySelectorAll("[data-jump-preview]").forEach((link) => {
    link.addEventListener("click", () => setPreview(link.dataset.jumpPreview));
  });
}

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const reveal = new IntersectionObserver((entries) => {
    const visible = entries.filter((entry) => entry.isIntersecting);
    visible.forEach(({ target }, index) => {
      animate(target, [
        { opacity: 0, translate: "0 18px" },
        { opacity: 1, translate: "0 0" },
      ], 530, index * 65);
      reveal.unobserve(target);
    });
  }, { threshold: .16 });

  document.querySelectorAll("[data-reveal]").forEach((element) => reveal.observe(element));
}

const stage = document.querySelector("[data-stage]");
if (stage) {
  let frame = 0;
  const depths = { phone: 8, mark: -15, detail: 18, photo: -21 };
  const moveLayers = (x, y) => {
    Object.entries(depths).forEach(([name, depth]) => {
      stage.style.setProperty(`--${name}-x`, `${x * depth}px`);
      stage.style.setProperty(`--${name}-y`, `${y * depth}px`);
    });
  };
  const resetLayers = () => {
    cancelAnimationFrame(frame);
    moveLayers(0, 0);
  };

  stage.addEventListener("pointermove", (event) => {
    if (event.pointerType !== "mouse" || reducedMotion.matches) return;
    const bounds = stage.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => moveLayers(x, y));
  }, { passive: true });
  stage.addEventListener("pointerleave", resetLayers);
  reducedMotion.addEventListener?.("change", resetLayers);
}

const budget = document.querySelector("[data-budget]");
const budgetControl = document.querySelector("[data-budget-control]");
const budgetLimit = document.getElementById("budget-limit");
const budgetAmount = document.getElementById("budget-amount");
const budgetBalance = document.getElementById("budget-balance");
const budgetUsage = document.getElementById("budget-usage");

if (budget && budgetControl && budgetLimit && budgetAmount && budgetBalance && budgetUsage) {
  const currency = new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
    minimumFractionDigits: 0,
  });
  const spent = Number(budget.dataset.spent);
  const updateBudget = () => {
    const limit = budgetLimit.valueAsNumber;
    const used = spent / limit;
    budgetAmount.value = currency.format(limit);
    budgetBalance.value = currency.format(limit - spent);
    budgetLimit.setAttribute("aria-valuetext", currency.format(limit));
    budgetUsage.setAttribute("aria-valuenow", String(Math.round(used * 100)));
    budgetUsage.style.setProperty("--budget-used", String(used));
  };
  budgetLimit.addEventListener("input", updateBudget);
  updateBudget();
  budgetControl.hidden = false;
}

const progress = document.querySelector("[data-progress]");
if (progress) {
  let frame = 0;
  const updateProgress = () => {
    frame = 0;
    const limit = document.documentElement.scrollHeight - window.innerHeight;
    const read = limit > 0 ? Math.min(1, Math.max(0, window.scrollY / limit)) : 0;
    progress.style.setProperty("--progress", String(read));
  };
  const scheduleProgress = () => {
    if (!frame) frame = requestAnimationFrame(updateProgress);
  };
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);
  updateProgress();
}
