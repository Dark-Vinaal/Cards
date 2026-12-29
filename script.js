document.addEventListener("DOMContentLoaded", () => {
  const billingSwitch = document.getElementById("billingSwitch");
  const monthlyLabel = document.getElementById("monthlyLabel");
  const yearlyLabel = document.getElementById("yearlyLabel");
  const prices = document.querySelectorAll(".price");
  const billingNotes = document.querySelectorAll(".billing-note");
  const planButtons = document.querySelectorAll(".btn[data-plan]");
  const toast = document.getElementById("toast");
  const faqTriggers = document.querySelectorAll(".faq-trigger");

  let isYearly = false;
  let toastTimer = null;

  const showToast = (message) => {
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  };

  const updatePricing = () => {
    billingSwitch.setAttribute("aria-checked", String(isYearly));
    monthlyLabel.classList.toggle("active", !isYearly);
    yearlyLabel.classList.toggle("active", isYearly);

    prices.forEach((priceEl) => {
      const targetPrice = isYearly
        ? priceEl.dataset.yearly
        : priceEl.dataset.monthly;

      priceEl.classList.add("is-changing");
      setTimeout(() => {
        priceEl.textContent = targetPrice;
        priceEl.classList.remove("is-changing");
      }, 150);
    });

    billingNotes.forEach((note) => {
      note.textContent = isYearly
        ? "Billed annually (save 20%)"
        : "Billed monthly";
    });
  };

  billingSwitch.addEventListener("click", () => {
    isYearly = !isYearly;
    updatePricing();
  });

  planButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const plan = button.dataset.plan;
      const cycle = isYearly ? "Yearly" : "Monthly";
      showToast(`Selected the ${plan} plan (${cycle}).`);
    });
  });

  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const item = trigger.closest(".faq-item");
      const isOpen = item.getAttribute("data-open") === "true";

      item.setAttribute("data-open", String(!isOpen));
      trigger.setAttribute("aria-expanded", String(!isOpen));
    });
  });
});
