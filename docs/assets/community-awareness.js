(() => {
  "use strict";

  const storageKey = "elarumi-community-reminder";
  const page = document.querySelector("[data-community-preferences]");
  if (!page) return;

  const prompt = page.querySelector("[data-community-prompt]");
  const status = page.querySelector("[data-community-status]");
  const choiceButtons = [...page.querySelectorAll("[data-community-choice]")];

  const messages = {
    main: [
      "🛡️ A reminder that online safety is about real people, not just websites, statistics or headlines.",
      "Behind every online-safety issue are people, families and communities who deserve to be treated with dignity.",
      "If upsetting online content has affected you, you deserve to be listened to, treated with kindness and supported. You do not have to explain your feelings to everyone, and you can step away from content that is distressing.",
      "If someone around you is struggling, check in privately, listen without judgement and encourage them to reach out to someone they trust.",
      "We're using independent research, publicly available evidence and responsible reporting to raise awareness about online safety and accountability.",
      "Let's make the internet safer through awareness, compassion and responsibility.",
      "💬 Leave a kind, supportive message for someone who might need it today. Please respect privacy: no doxxing, identifying people, speculation, harmful links or pressure to share personal experiences.",
      "Research should protect people, not put them at risk.",
      "— Elarumi Investigates | SS-2026-001"
    ].join("\n\n"),
    short: [
      "The internet affects real people. Online safety matters. ❤️",
      "Let's raise awareness, encourage responsible reporting and support those affected by harmful online environments.",
      "No harassment. No doxxing. No harmful links. No speculation.",
      "Just evidence, accountability, compassion and awareness.",
      "🛡️ Elarumi Investigates | SS-2026-001",
      "Protect. Preserve. Improve."
    ].join("\n\n"),
    supportive: [
      "A little reminder: you deserve kindness, patience and support. ❤️",
      "If something online has upset you, it's okay to take a break and speak to someone you trust.",
      "If you see someone hurting, be kind. You never know what someone may be dealing with privately.",
      "Please don't pressure anyone to explain, disclose or share personal experiences.",
      "Let's look after each other."
    ].join("\n\n"),
    hashtags: "#OnlineSafety #DigitalAwareness #InternetSafety #OnlineHarm #DigitalWellbeing #Elarumi #ElarumiInvestigates #OnlineAccountability"
  };

  const renderChoice = (value, announce = true) => {
    const optedIn = value === "on";
    if (prompt) prompt.hidden = !optedIn;
    choiceButtons.forEach((button) => {
      button.setAttribute("aria-pressed", String(button.dataset.communityChoice === value));
    });
    if (status && announce) {
      status.textContent = optedIn
        ? "Opted in on this device. The optional reminder is now visible. You can opt out at any time."
        : value === "off"
          ? "Opted out on this device. The optional reminder is hidden."
          : "No preference has been saved. The reminder is hidden by default.";
    }
  };

  let saved = null;
  try {
    const stored = localStorage.getItem(storageKey);
    if (stored === "on" || stored === "off") saved = stored;
  } catch (_) {
    if (status) status.textContent = "Browser storage is unavailable. Your choice will apply only until you leave this page.";
  }
  renderChoice(saved, !saved);

  choiceButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const value = button.dataset.communityChoice;
      if (value !== "on" && value !== "off") return;
      try {
        localStorage.setItem(storageKey, value);
      } catch (_) {
        if (status) status.textContent = "Your browser could not save this choice. It will apply only until you leave this page.";
      }
      renderChoice(value);
    });
  });

  const copyText = async (value) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(value);
      return true;
    }
    const field = document.createElement("textarea");
    field.value = value;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    const copied = document.execCommand("copy");
    field.remove();
    return copied;
  };

  document.querySelectorAll("[data-copy]").forEach((button) => {
    button.addEventListener("click", async () => {
      const key = button.dataset.copy;
      const value = messages[key];
      const output = document.querySelector('[data-copy-status="' + key + '"]');
      if (!value || !output) return;
      try {
        const copied = await copyText(value);
        output.textContent = copied ? "Copied. You can now paste and edit the message." : "Copy was unavailable. Please select and copy the text manually.";
      } catch (_) {
        output.textContent = "Copy was unavailable. Please select and copy the text manually.";
      }
    });
  });
})();
