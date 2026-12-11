"use strict";

document.getElementById("copy-citation").addEventListener("click", async () => {
  const citation = document.getElementById("citation-text");
  const status = document.getElementById("copy-status");
  try {
    if (!navigator.clipboard || !window.isSecureContext) throw new Error("Clipboard unavailable");
    await navigator.clipboard.writeText(citation.textContent);
    status.textContent = "BibTeX copied.";
  } catch {
    const selection = window.getSelection();
    const range = document.createRange(); range.selectNodeContents(citation);
    selection.removeAllRanges(); selection.addRange(range);
    status.textContent = "Citation selected. Copy it, or use Download BibTeX below.";
  }
});
if ("IntersectionObserver" in window) {
  const links = Array.from(document.querySelectorAll(".site-header nav a"));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      links.forEach(link => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
  links.forEach(link => { const section = document.querySelector(link.hash); if (section) observer.observe(section); });
}
