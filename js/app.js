(function () {
  "use strict";

  const config = window.SITE_CONFIG || {};
  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];
  const THEME_STORAGE_KEY = "pv_portfolio_theme";

  let activeTopologyId = config.topologies && config.topologies[0] ? config.topologies[0].id : "";
  let activeNodeIndex = 0;
  let activeFilter = "all";
  let redrawCanvasTheme = null;

  function qs(selector, root = document) {
    return root.querySelector(selector);
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === "string") el.textContent = text;
    return el;
  }

  function bindConfigValues() {
    const brandWordmark = qs("#brand-wordmark");
    if (brandWordmark && config.brandName) {
      brandWordmark.textContent = config.brandName;
    }

    const desktopNavList = qs("#desktop-nav-list");
    const mobileNavList = qs("#mobile-nav-list");
    if (Array.isArray(config.navLinks)) {
      if (desktopNavList) desktopNavList.replaceChildren();
      if (mobileNavList) mobileNavList.replaceChildren();

      config.navLinks.forEach((item) => {
        if (desktopNavList) {
          const li = createEl("li");
          const a = createEl("a", "nav-link", item.label);
          a.href = item.href;
          li.appendChild(a);
          desktopNavList.appendChild(li);
        }
        if (mobileNavList) {
          const li = createEl("li");
          const a = createEl("a", "mobile-nav-link", item.label);
          a.href = item.href;
          a.setAttribute("data-close-drawer", "");
          li.appendChild(a);
          mobileNavList.appendChild(li);
        }
      });
    }

    if (config.hero) {
      const heroTitle = qs("#hero-title");
      const heroSubtitle = qs("#hero-subtitle");
      const heroCta = qs("#hero-primary-cta");
      if (heroTitle && config.hero.headline) heroTitle.textContent = config.hero.headline;
      if (heroSubtitle && config.hero.subheadline) heroSubtitle.textContent = config.hero.subheadline;
      if (heroCta) {
        if (config.hero.primaryCtaLabel) heroCta.textContent = config.hero.primaryCtaLabel;
        if (config.hero.primaryCtaHref) heroCta.href = config.hero.primaryCtaHref;
      }
    }

    const availability = qs("#availability-text");
    if (availability && config.availabilityBadge) {
      availability.textContent = config.availabilityBadge;
    }

    const contactEmailLink = qs("#contact-email-link");
    const footerEmail = qs("#footer-email");
    if (config.contactEmail) {
      if (contactEmailLink) {
        contactEmailLink.textContent = config.contactEmail;
        contactEmailLink.href = `mailto:${config.contactEmail}`;
      }
      if (footerEmail) {
        footerEmail.href = `mailto:${config.contactEmail}`;
      }
    }

    const contactGithubLink = qs("#contact-github-link");
    const footerGithub = qs("#footer-github");
    if (config.githubUrl) {
      if (contactGithubLink) {
        contactGithubLink.href = config.githubUrl;
        contactGithubLink.textContent = config.githubUrl.replace(/^https?:\/\//, "");
      }
      if (footerGithub) {
        footerGithub.href = config.githubUrl;
      }
    }

    const linkedinRow = qs("#contact-linkedin-row");
    const linkedinLink = qs("#contact-linkedin-link");
    if (linkedinRow && linkedinLink && config.linkedinUrl) {
      linkedinRow.hidden = false;
      linkedinLink.href = config.linkedinUrl;
    }

    const contactLocation = qs("#contact-location");
    if (contactLocation && config.location) {
      contactLocation.textContent = config.location;
    }

    const footerBrand = qs("#footer-brand");
    if (footerBrand && config.brandName && config.brandTagline) {
      footerBrand.textContent = `${config.brandName} · ${config.brandTagline}`;
    }
  }

  function applyTheme(themeId) {
    const validThemes = Array.isArray(config.themes) ? config.themes.map((t) => t.id) : ["viridian"];
    const target = validThemes.includes(themeId) ? themeId : (config.defaultTheme || "viridian");
    document.documentElement.setAttribute("data-theme", target);

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, target);
    } catch (_) {
      /* Ignore storage restrictions in private browsing */
    }

    const swatchButtons = document.querySelectorAll(".theme-swatch-btn");
    swatchButtons.forEach((btn) => {
      btn.setAttribute("aria-checked", String(btn.dataset.themeId === target));
    });

    const themeMeta = (config.themes || []).find((t) => t.id === target);
    const metaTag = qs('meta[name="theme-color"]');
    if (metaTag && themeMeta) {
      metaTag.setAttribute("content", themeMeta.swatch);
    }

    if (typeof redrawCanvasTheme === "function") {
      window.requestAnimationFrame(redrawCanvasTheme);
    }
  }

  function initThemeDock() {
    const dock = qs("#theme-dock");
    const container = qs("#theme-swatches");
    if (!dock || !container) return;

    let initialTheme = config.defaultTheme || "viridian";
    try {
      const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
      if (saved) initialTheme = saved;
    } catch (_) {
      /* Ignore storage restrictions */
    }

    if (!config.showThemePreviewer || !Array.isArray(config.themes)) {
      applyTheme(initialTheme);
      dock.hidden = true;
      return;
    }

    container.replaceChildren();
    config.themes.forEach((theme) => {
      const btn = createEl("button", "theme-swatch-btn");
      btn.type = "button";
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-label", `Switch to ${theme.label} theme`);
      btn.title = theme.label;
      btn.dataset.themeId = theme.id;
      btn.style.background = `linear-gradient(135deg, ${theme.bg} 45%, ${theme.swatch} 45%)`;
      btn.addEventListener("click", () => applyTheme(theme.id));
      container.appendChild(btn);
    });

    dock.hidden = false;
    applyTheme(initialTheme);
  }

  function initHeaderAndDrawer() {
    const header = qs("#site-header");
    const toggle = qs("#mobile-menu-toggle");
    const drawer = qs("#mobile-drawer");

    function updateScrollState() {
      if (!header) return;
      header.classList.toggle("is-scrolled", window.scrollY > 18);
    }

    window.addEventListener("scroll", updateScrollState, { passive: true });
    updateScrollState();

    if (!toggle || !drawer) return;

    function setDrawerOpen(isOpen) {
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
      drawer.hidden = !isOpen;
    }

    toggle.addEventListener("click", () => {
      const isOpen = toggle.getAttribute("aria-expanded") === "true";
      setDrawerOpen(!isOpen);
    });

    drawer.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-drawer]")) {
        setDrawerOpen(false);
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setDrawerOpen(false);
        toggle.focus();
      }
    });
  }

  function initHeroField() {
    const hero = qs(".hero");
    const canvas = qs("#hero-canvas");
    if (!hero || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = null;

    const pointer = {
      targetX: 0.5,
      targetY: 0.32,
      currentX: 0.5,
      currentY: 0.32,
      active: false
    };

    function resize() {
      const rect = hero.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawFrame();
    }

    function drawFrame() {
      ctx.clearRect(0, 0, width, height);

      const styles = window.getComputedStyle(document.documentElement);
      const accentColor = styles.getPropertyValue("--accent").trim() || "#0F6B52";
      const borderColor = styles.getPropertyValue("--border-strong").trim() || "rgba(15,31,24,0.2)";

      const spacing = width < 640 ? 48 : 56;
      const px = pointer.currentX * width;
      const py = pointer.currentY * height;
      const radius = Math.min(width, 960) * 0.34;

      ctx.lineWidth = 1.15;

      for (let x = spacing * 0.5; x < width; x += spacing) {
        for (let y = spacing * 0.5; y < height; y += spacing) {
          const dx = px - x;
          const dy = py - y;
          const dist = Math.hypot(dx, dy);
          const influence = pointer.active && !reducedMotionQuery.matches
            ? Math.max(0, 1 - dist / radius)
            : 0;

          const angle = Math.atan2(dy, dx);
          const halfLen = 4 + influence * 6;
          const cos = Math.cos(angle) * halfLen;
          const sin = Math.sin(angle) * halfLen;

          ctx.beginPath();
          ctx.strokeStyle = influence > 0.12 ? accentColor : borderColor;
          ctx.globalAlpha = 0.22 + influence * 0.55;
          ctx.moveTo(x - cos, y - sin);
          ctx.lineTo(x + cos, y + sin);
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
    }

    function tick() {
      rafId = null;
      if (document.hidden || reducedMotionQuery.matches) {
        drawFrame();
        return;
      }

      const dx = pointer.targetX - pointer.currentX;
      const dy = pointer.targetY - pointer.currentY;
      pointer.currentX += dx * 0.14;
      pointer.currentY += dy * 0.14;

      hero.style.setProperty("--mx", `${(pointer.currentX * 100).toFixed(2)}%`);
      hero.style.setProperty("--my", `${(pointer.currentY * 100).toFixed(2)}%`);
      drawFrame();

      if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    function scheduleTick() {
      if (rafId === null && !reducedMotionQuery.matches) {
        rafId = window.requestAnimationFrame(tick);
      }
    }

    hero.addEventListener("pointermove", (event) => {
      if (reducedMotionQuery.matches) return;
      const rect = hero.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.targetX = (event.clientX - rect.left) / rect.width;
      pointer.targetY = (event.clientY - rect.top) / rect.height;
      pointer.active = true;
      hero.style.setProperty("--spotlight-active", "1");
      scheduleTick();
    }, { passive: true });

    hero.addEventListener("pointerleave", () => {
      pointer.active = false;
      pointer.targetX = 0.5;
      pointer.targetY = 0.32;
      hero.style.setProperty("--spotlight-active", "0");
      scheduleTick();
    });

    window.addEventListener("resize", resize, { passive: true });
    reducedMotionQuery.addEventListener("change", drawFrame);
    redrawCanvasTheme = drawFrame;
    resize();
  }

  function renderTopologyExplorer() {
    const topologies = Array.isArray(config.topologies) ? config.topologies : [];
    const switcher = qs("#topology-switcher");
    const nodesContainer = qs("#topology-nodes");
    const summaryEl = qs("#topology-summary");
    const layerEl = qs("#inspector-layer");
    const titleEl = qs("#inspector-title");
    const detailEl = qs("#inspector-detail");
    const specsEl = qs("#inspector-specs");
    const repoLinkEl = qs("#topology-repo-link");

    if (!topologies.length || !switcher || !nodesContainer) return;

    const currentTopology = topologies.find((t) => t.id === activeTopologyId) || topologies[0];
    const nodes = currentTopology.nodes || [];
    if (activeNodeIndex >= nodes.length) activeNodeIndex = 0;

    switcher.replaceChildren();
    topologies.forEach((topology) => {
      const btn = createEl("button", "segment-item", topology.name);
      btn.type = "button";
      btn.setAttribute("role", "tab");
      const isSelected = topology.id === currentTopology.id;
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) btn.classList.add("is-active");

      btn.addEventListener("click", () => {
        activeTopologyId = topology.id;
        activeNodeIndex = 0;
        renderTopologyExplorer();
      });
      switcher.appendChild(btn);
    });

    if (summaryEl) summaryEl.textContent = currentTopology.summary;

    nodesContainer.replaceChildren();
    nodes.forEach((node, idx) => {
      const btn = createEl("button", "flow-node");
      btn.type = "button";
      btn.setAttribute("role", "tab");
      const isSelected = idx === activeNodeIndex;
      btn.setAttribute("aria-selected", String(isSelected));
      if (isSelected) btn.classList.add("is-selected");

      btn.appendChild(createEl("span", "flow-node-layer", node.layer));
      btn.appendChild(createEl("span", "flow-node-title", node.title));

      btn.addEventListener("click", () => {
        activeNodeIndex = idx;
        renderTopologyExplorer();
      });

      nodesContainer.appendChild(btn);
    });

    const selectedNode = nodes[activeNodeIndex];
    if (selectedNode) {
      if (layerEl) layerEl.textContent = `${selectedNode.layer} layer`;
      if (titleEl) titleEl.textContent = selectedNode.title;
      if (detailEl) detailEl.textContent = selectedNode.detail;
      if (specsEl) specsEl.textContent = (selectedNode.specs || []).join(" · ");
    }

    if (repoLinkEl && currentTopology.repoUrl) {
      repoLinkEl.href = currentTopology.repoUrl;
    }
  }

  function renderProjects() {
    const grid = qs("#projects-grid");
    if (!grid) return;

    const visible = activeFilter === "all"
      ? projects
      : projects.filter((project) => project.category === activeFilter);

    grid.replaceChildren();
    visible.forEach((project) => {
      const article = createEl("article", "project-entry");

      const media = createEl("div", "project-media");
      const img = document.createElement("img");
      img.src = project.image;
      img.alt = project.imageAlt || project.title;
      img.loading = "lazy";
      img.width = 1280;
      img.height = 720;
      media.appendChild(img);
      article.appendChild(media);

      const body = createEl("div", "project-body");
      const metaLine = createEl("div", "project-meta-line");
      metaLine.appendChild(createEl("span", "", project.categoryLabel));
      metaLine.appendChild(createEl("span", "", project.year));
      body.appendChild(metaLine);

      body.appendChild(createEl("h3", "project-title", project.title));
      body.appendChild(createEl("p", "project-summary", project.summary));
      body.appendChild(createEl("p", "project-impact", project.impact));

      const footerLine = createEl("div", "project-footer-line");
      footerLine.appendChild(createEl("span", "project-stack", (project.stack || []).join(" · ")));

      if (project.repoUrl) {
        const link = createEl("a", "text-link", "GitHub repository");
        link.href = project.repoUrl;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        footerLine.appendChild(link);
      }

      body.appendChild(footerLine);
      article.appendChild(body);
      grid.appendChild(article);
    });
  }

  function initProjectFilters() {
    const filterGroup = qs("#project-filters");
    if (!filterGroup) return;

    const buttons = filterGroup.querySelectorAll("[data-filter]");
    buttons.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeFilter = btn.dataset.filter || "all";
        buttons.forEach((other) => {
          const isActive = other === btn;
          other.classList.toggle("is-active", isActive);
          other.setAttribute("aria-checked", String(isActive));
        });
        renderProjects();
      });
    });
  }

  function renderCapabilitiesAndExperience() {
    const capGrid = qs("#capabilities-grid");
    if (capGrid && Array.isArray(config.capabilities)) {
      capGrid.replaceChildren();
      config.capabilities.forEach((cap) => {
        const col = createEl("div", "capability-col");
        col.appendChild(createEl("h3", "capability-title", cap.title));
        col.appendChild(createEl("p", "capability-desc", cap.description));

        const list = createEl("ul", "capability-list");
        (cap.items || []).forEach((item) => {
          list.appendChild(createEl("li", "", item));
        });
        col.appendChild(list);
        capGrid.appendChild(col);
      });
    }

    const expList = qs("#experience-list");
    if (expList && Array.isArray(config.experience)) {
      expList.replaceChildren();
      config.experience.forEach((entry) => {
        const row = createEl("article", "timeline-item");

        const side = createEl("div", "timeline-meta");
        side.appendChild(createEl("div", "timeline-period", entry.period));
        side.appendChild(createEl("div", "timeline-location", entry.location));
        row.appendChild(side);

        const content = createEl("div", "timeline-content");
        content.appendChild(createEl("h4", "timeline-role", entry.role));
        content.appendChild(createEl("div", "timeline-org", entry.organization));
        content.appendChild(createEl("p", "timeline-summary", entry.summary));
        row.appendChild(content);

        expList.appendChild(row);
      });
    }

    const certList = qs("#certifications-list");
    if (certList && Array.isArray(config.certifications)) {
      certList.replaceChildren();
      config.certifications.forEach((cert) => {
        const item = createEl("article", "certification-item");
        item.appendChild(createEl("h4", "certification-title", cert.title));
        item.appendChild(createEl("p", "certification-meta", `${cert.issuer} · ${cert.period}`));
        certList.appendChild(item);
      });
    }
  }

  function initContactForm() {
    const form = qs("#contact-form");
    const statusEl = qs("#form-status");
    const submitBtn = qs("#contact-submit");
    if (!form || !statusEl || !submitBtn) return;

    form.addEventListener("submit", async (event) => {
      event.preventDefault();

      const nameInput = qs("#sender-name");
      const emailInput = qs("#sender-email");
      const messageInput = qs("#sender-message");

      const name = nameInput ? nameInput.value.trim() : "";
      const email = emailInput ? emailInput.value.trim() : "";
      const message = messageInput ? messageInput.value.trim() : "";

      if (!name || !email || !message) {
        statusEl.textContent = "Please fill in your name, email address, and message.";
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        statusEl.textContent = "Please enter a valid email address.";
        return;
      }

      if (config.formEndpoint) {
        submitBtn.disabled = true;
        statusEl.textContent = "Sending your message...";
        try {
          const response = await fetch(config.formEndpoint, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "Accept": "application/json"
            },
            body: JSON.stringify({ name, email, message })
          });

          if (!response.ok) {
            throw new Error(`HTTP ${response.status}`);
          }

          form.reset();
          statusEl.textContent = "Message sent. Pragya will respond shortly.";
        } catch (_) {
          statusEl.textContent = `Could not reach form service. Email ${config.contactEmail} directly.`;
        } finally {
          submitBtn.disabled = false;
        }
        return;
      }

      const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
      const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
      window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${body}`;
      statusEl.textContent = `Opening your email client addressed to ${config.contactEmail}.`;
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    bindConfigValues();
    initThemeDock();
    initHeaderAndDrawer();
    initHeroField();
    renderTopologyExplorer();
    initProjectFilters();
    renderProjects();
    renderCapabilitiesAndExperience();
    initContactForm();
  });
})();
