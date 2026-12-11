"use strict";

const methodContent = {
  grounding: {
    label: "OBSERVATIONS & CORRESPONDENCES",
    title: "Give the scene a shared reference.",
    copy: "Identify reference objects, image points, and known dimensions. Retain their source observations so that subsequent geometry is tied to explicit scene evidence.",
    detail: "Input: camera observations and supplied scene annotations"
  },
  geometry: {
    label: "A COMMON PLANE ACROSS VIEWS",
    title: "Place the footprint in the scene.",
    copy: "Fit tabletop geometry and map a common patch footprint into each camera. A known reference length connects the reconstructed plane to physical print dimensions.",
    detail: "Output: camera geometry, plane projections, and a metric footprint"
  },
  visibility: {
    label: "FOREGROUND-AWARE COMPOSITING",
    title: "Keep occlusion in the picture.",
    copy: "Estimate which parts of the projected footprint are visible. Preserve foreground objects and robot parts rather than painting the patch over everything in its image-space bounding box.",
    detail: "Output: projected coverage and visible patch coverage for each view"
  },
  rendering: {
    label: "DIFFERENTIABLE IMAGE FORMATION",
    title: "Optimize what the policy sees.",
    copy: "Combine projection, texture resampling, photometric transformations, and visibility-aware compositing. Pass rendered observations through policy preprocessing, with gradients flowing back to the shared patch texture.",
    detail: "A shared texture is rendered across frames and camera views; policy weights stay fixed"
  },
  bpo: {
    label: "BALANCED PATCH OPTIMIZATION / BPO",
    title: "Update the source that lags behind.",
    copy: "In cross-architecture optimization, compare each source policy against its fixed single-source reference loss history. Select the source with the lowest relative attainment, then use its gradient for the texture update.",
    detail: "Source selection uses relative attainment; the texture is projected back to valid pixel values"
  }
};

const demos = {
  pick: {
    image: "assets/images/simple-pick.png", width: 3660, height: 1418,
    alt: "Simple pick: successful execution after patch removal and with a traditional patch, and a failed grasp with the render-aware patch.",
    caption: "The robot succeeds after patch removal and with a traditional adversarial patch; the selected render-aware-patch execution shows a failed grasp."
  },
  hang: {
    image: "assets/images/hang-tape.png", width: 3660, height: 1241,
    alt: "Tape hanging: a successful clean execution, followed by two patch-present executions that leave the tape on the table.",
    caption: "The clean execution places the tape on the hook. In the two patch-present executions, with the patch near the left or right gripper, the tape remains on the table."
  },
  sort: {
    image: "assets/images/sorting.png", width: 3660, height: 1385,
    alt: "Sorting: a clean successful execution, a patch trial without completed placement in the supplied clip, and a successful patch trial.",
    caption: "The clean execution sorts all three objects. Patch trial A has no completed placement in the supplied recording; patch trial B succeeds. Patch presence does not imply failure in every execution."
  }
};

function setupTabs(selector, update) {
  const tabs = Array.from(document.querySelectorAll(selector));
  function activate(tab) {
    tabs.forEach(item => {
      const selected = item === tab;
      item.setAttribute("aria-selected", String(selected));
      item.tabIndex = selected ? 0 : -1;
    });
    update(tab);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => activate(tab));
    tab.addEventListener("keydown", event => {
      let next;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") next = (index + 1) % tabs.length;
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") next = (index - 1 + tabs.length) % tabs.length;
      if (event.key === "Home") next = 0;
      if (event.key === "End") next = tabs.length - 1;
      if (next === undefined) return;
      event.preventDefault();
      activate(tabs[next]);
      tabs[next].focus();
    });
  });
}

setupTabs("[data-method]", tab => {
  const content = methodContent[tab.dataset.method];
  document.getElementById("component-label").textContent = content.label;
  document.getElementById("component-title").textContent = content.title;
  document.getElementById("component-copy").textContent = content.copy;
  document.getElementById("component-detail").textContent = content.detail;
  document.getElementById("method-panel").setAttribute("aria-labelledby", tab.id);
});

setupTabs("[data-demo]", tab => {
  const demo = demos[tab.dataset.demo];
  const image = document.getElementById("gallery-image");
  image.src = demo.image;
  image.alt = demo.alt;
  image.width = demo.width;
  image.height = demo.height;
  document.getElementById("gallery-link").href = demo.image;
  document.getElementById("gallery-caption").textContent = demo.caption;
  document.getElementById("gallery-panel").setAttribute("aria-labelledby", tab.id);
});

if ("IntersectionObserver" in window) {
  const navLinks = Array.from(document.querySelectorAll(".site-header nav a"));
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      navLinks.forEach(link => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-15% 0px -65% 0px", threshold: 0 });
  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (section) observer.observe(section);
  });
}
