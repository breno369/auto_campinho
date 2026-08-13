// ==UserScript==
// @name         Automação do Campinho
// @namespace    http://tampermonkey.net/
// @version      1.2.0
// @description  Automation tasks for Stoned Idle
// @author       MagoHomossexual
// @match        https://stonedidlecampinho.codato.dev/jogar
// @run-at       document-idle
// @grant        none
// ==/UserScript==

(function () {
  "use strict";

  const emoji_meat = "🍖";
  const emoji_energy_drink = "🥫";
  const code_meat = emoji_meat.codePointAt(0);
  const code_energy_drink = emoji_energy_drink.codePointAt(0);
  let verboseMode = false;
  let autoFeedActive = false;

  const cleanValue = (el) => {
    if (!el) return 0;
    const val = parseInt(el.textContent.replace(/\D/g, ""), 10);
    return isNaN(val) ? 0 : val;
  };

  const find_button = (code) => {
    const container_rows = document.querySelector(
      ".mini-chat-quick-actions-foods",
    );
    if (!container_rows) return null;

    const button_items = container_rows.querySelectorAll("button");

    return Array.from(button_items).find((button) => {
      const parts = button.innerHTML.trim().split(" ");
      const emoji = parts[1] || parts[0];
      return emoji && emoji.codePointAt(0) === code;
    });
  };

  const use_item = (code) => {
    const button = find_button(code);
    if (button) {
      button.click();
    } else {
      console.warn(`Button with code ${code} not found.`);
    }
  };

  // Função que busca os elementos atualizados na tela e faz a checagem
  const checkStats = () => {
    if (!autoFeedActive) return;

    const container = document.querySelector(".stats");
    if (!container) return; // Se a página ainda não carregou o container, aguarda a próxima checagem

    const labels = container.querySelectorAll("span");
    if (labels.length <= 12) return; // Aguarda até que as labels corretas existam

    const starvation = labels[11];
    const stamina = labels[12];

    // Checagem de Fome
    if (starvation) {
      const starvation_value = cleanValue(starvation);
      showConsole(`Starvation value: ${starvation_value}`);

      if (starvation_value > 60) {
        console.log("Starvation higher than 60%. Eating meat...");
        use_item(code_meat);
      }
    }

    // Checagem de Stamina
    if (stamina) {
      const stamina_value = cleanValue(stamina);
      showConsole(`Stamina value: ${stamina_value}`);

      if (stamina_value < 60) {
        console.log("Stamina lower than 60%. Drinking energy drink...");
        use_item(code_energy_drink);
      }
    }
  };

  const showConsole = (data) => {
    if (verboseMode) console.log(data);
  };

  window.campinho = {
    verbose: function () {
      verboseMode = true;
      console.log("%cCampinho verbose mode ENABLED", "color: #2e7d32; font-weight: bold;");
    },
    quiet: function () {
      verboseMode = false;
      console.log("%cCampinho quiet mode ENABLED", "color: #c62828; font-weight: bold;");
    },
    enable: function () {
      autoFeedActive = true;
      console.log("%cCampinho autoFeed ENABLED", "color: #2e7d32; font-weight: bold;");
    },
    disable: function () {
      autoFeedActive = false;
      console.log("%cCampinho autoFeed DISABLED", "color: #c62828; font-weight: bold;");
    },
    status: function () {
      console.log(
        "%c=== Campinho - Status ===",
        "color: #9c27b0; font-weight: bold; font-size: 13px;",
      );
      console.table({
        "AutoFeed": { Status: autoFeedActive ? "active" : "disabled" },
        "Verbose Mode": { Status: verboseMode ? "active" : "disabled" },
      });
    },
    help: function () {
      console.log(
        "%c=== Campinho - Available Commands ===",
        "color: #2196f3; font-weight: bold; font-size: 13px;",
      );
      console.table([
        { Command: "campinho.enable()", Description: "Enable auto-feed" },
        { Command: "campinho.disable()", Description: "Disable auto-feed" },
        { Command: "campinho.verbose()", Description: "Enable verbose logs" },
        { Command: "campinho.quiet()", Description: "Disable verbose logs" },
        { Command: "campinho.status()", Description: "Show status" },
        { Command: "campinho.help()", Description: "Show this list" },
      ]);
    },
  };

  setInterval(checkStats, 1500);

  console.log("Campinho automation initialized successfully! (Auto Feed)");
  console.log(
    "Type %ccampinho.help()%c in the console to see all commands.",
    "color: #2196f3; font-weight: bold;",
    "color: inherit;",
  );
})();
