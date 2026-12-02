
/* GT08 — Interactive recipe functionality */

document.addEventListener("DOMContentLoaded", function () {

  /* Interactive recipe sections */

  document.querySelectorAll(".recipe-page").forEach(function (page) {

    const buttons = page.querySelectorAll(".recipe-action");
    const panels = page.querySelectorAll(".recipe-panel");

    buttons.forEach(function (button) {

      button.addEventListener("click", function () {

        const targetId = button.dataset.target;
        const targetPanel = document.getElementById(targetId);

        if (!targetPanel || !page.contains(targetPanel)) return;

        const wasOpen = !targetPanel.hidden;

        /* Close all sections */

        panels.forEach(function (panel) {
          panel.hidden = true;
        });

        buttons.forEach(function (item) {
          item.classList.remove("active");
          item.setAttribute("aria-expanded", "false");
        });

        /* Open the selected section */

        if (!wasOpen) {

          targetPanel.hidden = false;
          button.classList.add("active");
          button.setAttribute("aria-expanded", "true");

          targetPanel.scrollIntoView({
            behavior: window.matchMedia(
              "(prefers-reduced-motion: reduce)"
            ).matches ? "auto" : "smooth",
            block: "nearest"
          });

        }

      });

    });

  });

  /* Open glossary windows */

  document.querySelectorAll(".glossary-button").forEach(function (button) {

    button.addEventListener("click", function () {

      const dialog = document.getElementById(button.dataset.target);

      if (dialog && typeof dialog.showModal === "function" && !dialog.open) {
        dialog.showModal();
      }

    });

  });

  /* Close glossary windows */

  document.querySelectorAll(".glossary-close").forEach(function (button) {

    button.addEventListener("click", function () {

      const dialog = button.closest("dialog");

      if (dialog) {
        dialog.close();
      }

    });

  });

  /* Close when clicking outside a glossary */

  document.querySelectorAll(".glossary-dialog").forEach(function (dialog) {

    dialog.addEventListener("click", function (event) {

      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();

      const outside =
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom;

      if (outside) {
        dialog.close();
      }

    });

  });

  /* Make glossary tables scrollable on mobile */

  document.querySelectorAll(".glossary-dialog table").forEach(function (table) {

    if (table.closest(".glossary-table-wrapper")) return;

    const wrapper = document.createElement("div");

    wrapper.className = "glossary-table-wrapper";
    wrapper.tabIndex = 0;
    wrapper.setAttribute("aria-label", "Glossary table");

    table.parentNode.insertBefore(wrapper, table);
    wrapper.appendChild(table);

  });

});



/* GT08 — Generate interactive glossary windows */

document.addEventListener("DOMContentLoaded", function () {

  document.querySelectorAll(".glossary-content").forEach(function (content) {

    const glossaryId = content.id;
    const heading = content.querySelector("h3");

    const title = heading
      ? heading.textContent
      : "Glossario";

    const dialog = document.createElement("dialog");

    if (typeof dialog.showModal !== "function") return;

    dialog.className = "glossary-dialog";
    dialog.id = glossaryId + "-dialog";
    dialog.setAttribute("aria-label", title);

    /* Create the opening button */

    const openButton = document.createElement("button");

    openButton.type = "button";
    openButton.className = "glossary-button";
    openButton.textContent = "📚 " + title;
    openButton.setAttribute("aria-haspopup", "dialog");
    openButton.style.margin = "8px";

    /* Create the closing button */

    const closeButton = document.createElement("button");

    closeButton.type = "button";
    closeButton.className = "glossary-close";
    closeButton.textContent = "✕";
    closeButton.setAttribute("aria-label", "Chiudi");

    /* Position the glossary button */

    content.parentNode.insertBefore(openButton, content);

    /* Assemble the glossary window */

    dialog.appendChild(closeButton);
    dialog.appendChild(content);

    document.body.appendChild(dialog);

    /* Enable opening and closing */

    openButton.addEventListener("click", function () {
      dialog.showModal();
    });

    closeButton.addEventListener("click", function () {
      dialog.close();
    });

    dialog.addEventListener("click", function (event) {
      if (event.target !== dialog) return;

      const rect = dialog.getBoundingClientRect();

      if (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      ) {
        dialog.close();
      }
    });

    /* Enable horizontal scrolling on mobile */

    dialog.querySelectorAll("table").forEach(function (table) {

      const wrapper = document.createElement("div");

      wrapper.className = "glossary-table-wrapper";
      wrapper.tabIndex = 0;

      table.parentNode.insertBefore(wrapper, table);
      wrapper.appendChild(table);

    });

  });

});
