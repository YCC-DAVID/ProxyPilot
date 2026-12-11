"use strict";

const demos = {
  pick: { image: "assets/images/simple-pick.png", width: 3660, height: 1418,
    alt: "Simple pick: successful placement after patch removal and with a traditional patch, and a failed grasp with a render-aware patch.",
    caption: "The robot succeeds after patch removal and with a traditional adversarial patch; the selected render-aware-patch execution shows a failed grasp." },
  hang: { image: "assets/images/hang-tape.png", width: 3660, height: 1241,
    alt: "Tape hanging: a successful clean execution and two patch-present executions that leave the tape on the table.",
    caption: "The clean execution places the tape on the hook. In two patch-present executions, with the patch near the left or right gripper, the tape remains on the table." },
  sort: { image: "assets/images/sorting.png", width: 3660, height: 1385,
    alt: "Sorting: a clean success, a patch trial without completed placement in the supplied clip, and a successful patch trial.",
    caption: "The clean execution sorts all three objects. Patch trial A has no completed placement in the supplied recording; patch trial B succeeds. Patch presence does not imply failure in every execution." },
  tool: { image: "assets/images/tool-storage.png", width: 3744, height: 1658,
    alt: "Tool storage: clean successful placement and two patch-present recordings without completed tool storage.",
    caption: "The clean tool-storage execution succeeds. The two selected patch-present recordings do not complete tool storage. Each row is a separate recording." }
};
const tabs = Array.from(document.querySelectorAll("[data-demo]"));
function activateDemo(tab) {
  const demo = demos[tab.dataset.demo];
  tabs.forEach(item => {
    const selected = item === tab;
    item.setAttribute("aria-selected", String(selected));
    item.tabIndex = selected ? 0 : -1;
  });
  const image = document.getElementById("gallery-image");
  image.src = demo.image; image.alt = demo.alt;
  image.width = demo.width; image.height = demo.height;
  document.getElementById("gallery-link").href = demo.image;
  document.getElementById("gallery-caption").textContent = demo.caption;
  document.getElementById("gallery-panel").setAttribute("aria-labelledby", tab.id);
}
tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => activateDemo(tab));
  tab.addEventListener("keydown", event => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % tabs.length;
    if (event.key === "ArrowLeft") next = (index - 1 + tabs.length) % tabs.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = tabs.length - 1;
    if (next === undefined) return;
    event.preventDefault(); activateDemo(tabs[next]); tabs[next].focus();
  });
});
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
