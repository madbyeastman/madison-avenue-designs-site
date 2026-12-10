const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");

if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.dataset.open !== "true";
    nav.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      nav.dataset.open = "false";
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "Menu";
    }
  });
}

const form = document.querySelector("[data-intro-form]");
const status = document.querySelector("[data-form-status]");

if (form && status) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const interests = data.getAll("interest").join("; ") || "Not specified";
    const body = [
      "Introductory conversation request",
      "",
      `Name: ${data.get("name")}`,
      `Title / Role: ${data.get("role")}`,
      `Organization: ${data.get("organization")}`,
      `Work Email: ${data.get("email")}`,
      `Organization type: ${data.get("organization_type")}`,
      `Team size: ${data.get("team_size")}`,
      `Population served: ${data.get("population")}`,
      `What brings them here: ${interests}`,
      "",
      "Workflow creating the most friction:",
      data.get("friction")
    ].join("\n");

    const topic = new URLSearchParams(window.location.search).get("topic");
    const subjectPrefix = topic === "civiclink" ? "Introductory conversation about CivicLink" : "Introductory conversation";
    const subject = `${subjectPrefix}: ${data.get("organization")}`;
    const mailto = `mailto:ejohnson@madbyeastman.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    status.hidden = false;
    status.innerHTML = 'Your email application should open with the introductory information prepared. Review it, then send when ready. If it does not open, email <a href="mailto:ejohnson@madbyeastman.com">ejohnson@madbyeastman.com</a>.';
    window.location.href = mailto;
  });
  form.hidden = false;
}
