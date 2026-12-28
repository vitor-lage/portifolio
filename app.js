/**
 * LÓGICA DE RENDERIZAÇÃO E INTERATIVIDADE
 * Vanilla JS puro — sem dependências de build ou fetch().
 */

document.addEventListener("DOMContentLoaded", () => {
  let activeCategory = "Todos";

  const els = {
    heroBadge: document.getElementById("hero-badge"),
    heroName: document.getElementById("hero-name"),
    heroFullname: document.getElementById("hero-fullname"),
    heroHeadline: document.getElementById("hero-headline"),
    heroGithub: document.getElementById("hero-github-link"),
    heroLinkedin: document.getElementById("hero-linkedin-link"),
    aboutBio: document.getElementById("about-bio"),
    stackContainer: document.getElementById("stack-container"),
    projectFilters: document.getElementById("project-filters"),
    projectsGrid: document.getElementById("projects-grid"),
    educationList: document.getElementById("education-list"),
    certificatesList: document.getElementById("certificates-list"),
    contactGithub: document.getElementById("contact-github"),
    contactLinkedin: document.getElementById("contact-linkedin"),
    contactEmailDisplay: document.getElementById("contact-email-display"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    copyEmailText: document.getElementById("copy-email-text"),
    themeToggle: document.getElementById("theme-toggle"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileMenu: document.getElementById("mobile-menu"),
    currentYear: document.getElementById("current-year"),
    modal: document.getElementById("project-modal"),
    modalCloseBtn: document.getElementById("modal-close-btn"),
    modalBadges: document.getElementById("modal-badges"),
    modalTitle: document.getElementById("modal-title"),
    modalSummary: document.getElementById("modal-summary"),
    modalProblem: document.getElementById("modal-problem"),
    modalArchitectureTitle: document.getElementById("modal-architecture-title"),
    modalArchitecture: document.getElementById("modal-architecture"),
    modalResultsSection: document.getElementById("modal-results-section"),
    modalResults: document.getElementById("modal-results"),
    modalTags: document.getElementById("modal-tags"),
    modalGithubBtn: document.getElementById("modal-github-btn"),
  };

  function renderProfile() {
    const { profile } = PORTFOLIO_DATA;
    els.heroBadge.textContent = profile.badge;
    els.heroName.textContent = profile.name;
    els.heroFullname.textContent = profile.fullName;
    els.heroHeadline.textContent = profile.headline;
    els.heroGithub.href = profile.github;
    els.heroLinkedin.href = profile.linkedin;
    els.contactGithub.href = profile.github;
    els.contactLinkedin.href = profile.linkedin;
    els.contactEmailDisplay.textContent = profile.email;
    els.currentYear.textContent = new Date().getFullYear();

    els.aboutBio.innerHTML = profile.aboutParagraphs
      .map((p) => `<p>${p}</p>`)
      .join("");
  }

  function renderStack() {
    els.stackContainer.innerHTML = PORTFOLIO_DATA.stack
      .map(
        (group) => `
        <div class="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
          <div class="flex items-center gap-2.5 mb-3.5">
            <div class="p-1.5 rounded-lg bg-sky-500/10 text-sky-600 dark:text-sky-400">
              <i data-lucide="${group.icon}" class="w-4 h-4"></i>
            </div>
            <h3 class="font-semibold text-sm text-zinc-900 dark:text-zinc-100">${group.category}</h3>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${group.items
              .map(
                (item) => `
                <span class="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800/80 text-zinc-700 dark:text-zinc-300 border border-zinc-200/70 dark:border-zinc-700/60">
                  ${item}
                </span>`
              )
              .join("")}
          </div>
        </div>`
      )
      .join("");
  }

  function renderFilters() {
    els.projectFilters.innerHTML = PORTFOLIO_DATA.projectCategories
      .map((cat) => {
        const isActive = cat === activeCategory;
        const activeClasses = isActive
          ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-950 border-zinc-900 dark:border-zinc-100"
          : "bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-700";

        return `
          <button
            type="button"
            data-category="${cat}"
            role="tab"
            aria-selected="${isActive}"
            class="filter-btn px-3.5 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${activeClasses}"
          >
            ${cat}
          </button>`;
      })
      .join("");

    document.querySelectorAll(".filter-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeCategory = btn.dataset.category;
        renderFilters();
        renderProjects();
      });
    });
  }

  function getStatusBadge(status) {
    const isDone = status.toLowerCase().includes("conclu");
    if (isDone) {
      return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20">
        <span class="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>${status}
      </span>`;
    }
    return `<span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20">
      <span class="w-1.5 h-1.5 rounded-full bg-amber-500"></span>${status}
    </span>`;
  }

  function renderProjects() {
    const filtered = PORTFOLIO_DATA.projects.filter((project) => {
      if (activeCategory === "Todos") return true;
      return (
        project.category === activeCategory ||
        (Array.isArray(project.categories) && project.categories.includes(activeCategory))
      );
    });

    if (filtered.length === 0) {
      els.projectsGrid.innerHTML = `
        <div class="col-span-full p-8 text-center rounded-xl border border-dashed border-zinc-300 dark:border-zinc-800 text-sm text-zinc-500">
          Nenhum projeto encontrado nesta categoria ainda.
        </div>`;
      return;
    }

    els.projectsGrid.innerHTML = filtered
      .map(
        (project) => `
        <article class="card-animate group flex flex-col justify-between p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 hover:border-sky-500/50 dark:hover:border-sky-400/50 transition-all">
          <div>
            <div class="flex items-center justify-between gap-2 mb-4">
              <span class="text-xs font-mono text-sky-600 dark:text-sky-400">${project.category}</span>
              ${getStatusBadge(project.status)}
            </div>

            <h3 class="text-lg font-bold text-zinc-900 dark:text-zinc-100 group-hover:text-sky-600 dark:group-hover:text-sky-400 transition-colors">
              ${project.title}
            </h3>

            <p class="mt-2.5 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
              ${project.summary}
            </p>

            <div class="mt-4 flex flex-wrap gap-1.5">
              ${project.tags
                .map(
                  (tag) => `
                  <span class="px-2 py-0.5 rounded text-[11px] font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300">
                    ${tag}
                  </span>`
                )
                .join("")}
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex items-center gap-3">
            ${
              project.githubUrl
                ? `<a
                    href="${project.githubUrl}"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium border border-zinc-300 dark:border-zinc-700 text-zinc-700 dark:text-zinc-200 hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
                  >
                    <i data-lucide="github" class="w-3.5 h-3.5"></i>
                    GitHub
                  </a>`
                : ""
            }
            <button
              type="button"
              data-project-id="${project.id}"
              class="open-modal-btn inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-sky-500/10 text-sky-700 dark:text-sky-300 hover:bg-sky-500/20 transition-colors cursor-pointer"
            >
              <i data-lucide="layers" class="w-3.5 h-3.5"></i>
              Detalhes / Arquitetura
            </button>
          </div>
        </article>`
      )
      .join("");

    refreshIcons();
    document.querySelectorAll(".open-modal-btn").forEach((btn) => {
      btn.addEventListener("click", () => openProjectModal(btn.dataset.projectId));
    });
  }

  function openProjectModal(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    els.modalBadges.innerHTML = `
      <span class="text-xs font-mono text-sky-600 dark:text-sky-400">${project.category}</span>
      ${getStatusBadge(project.status)}
    `;
    els.modalTitle.textContent = project.title;
    els.modalSummary.textContent = project.summary;
    els.modalProblem.textContent = project.problem;
    els.modalArchitectureTitle.textContent = project.architectureTitle || "Arquitetura & Fluxo";
    els.modalArchitecture.innerHTML = project.architecture
      .map((step) => `<li>${step}</li>`)
      .join("");
    if (Array.isArray(project.results) && project.results.length > 0) {
      els.modalResults.innerHTML = project.results
        .map((item) => `<li>${item}</li>`)
        .join("");
      els.modalResultsSection.classList.remove("hidden");
    } else {
      els.modalResults.innerHTML = "";
      els.modalResultsSection.classList.add("hidden");
    }
    els.modalTags.innerHTML = project.tags
      .map(
        (tag) =>
          `<span class="px-2.5 py-1 rounded-md text-xs font-mono bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300">${tag}</span>`
      )
      .join("");
    if (project.githubUrl) {
      els.modalGithubBtn.href = project.githubUrl;
      els.modalGithubBtn.classList.remove("hidden");
      els.modalGithubBtn.classList.add("inline-flex");
    } else {
      els.modalGithubBtn.classList.add("hidden");
      els.modalGithubBtn.classList.remove("inline-flex");
    }

    els.modal.classList.remove("hidden");
    els.modal.classList.add("flex");
    document.body.style.overflow = "hidden";
    refreshIcons();
  }

  function closeProjectModal() {
    els.modal.classList.add("hidden");
    els.modal.classList.remove("flex");
    document.body.style.overflow = "";
  }

  els.modalCloseBtn.addEventListener("click", closeProjectModal);
  els.modal.addEventListener("click", (e) => {
    if (e.target === els.modal) closeProjectModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !els.modal.classList.contains("hidden")) {
      closeProjectModal();
    }
  });

  function renderCredentials() {
    els.educationList.innerHTML = PORTFOLIO_DATA.education
      .map(
        (edu) => `
        <div class="relative">
          <span class="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-sky-500 ring-4 ring-zinc-50 dark:ring-zinc-950"></span>
          <span class="text-xs font-mono text-sky-600 dark:text-sky-400">${edu.period}</span>
          <h4 class="mt-1 font-semibold text-zinc-900 dark:text-zinc-100">${edu.degree}</h4>
          <p class="text-sm font-medium text-zinc-600 dark:text-zinc-400">${edu.institution}</p>
          <p class="mt-2 text-sm text-zinc-500 dark:text-zinc-400 leading-relaxed">${edu.description}</p>
        </div>`
      )
      .join("");

    els.certificatesList.innerHTML = PORTFOLIO_DATA.certificates
      .map(
        (cert) => `
        <div class="p-5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 flex flex-col justify-between hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors">
          <div>
            <span class="text-[11px] font-mono text-zinc-500 dark:text-zinc-400">${cert.date}</span>
            <h4 class="mt-1 font-semibold text-sm text-zinc-900 dark:text-zinc-100">${cert.name}</h4>
            <p class="mt-1 text-xs text-zinc-600 dark:text-zinc-400">${cert.institution}</p>
            ${
              cert.credentialCode
                ? `<p class="mt-2 text-[10px] font-mono text-zinc-400 dark:text-zinc-500 break-all">ID: ${cert.credentialCode}</p>`
                : ""
            }
          </div>
          ${
            cert.credentialUrl
              ? `<a href="${cert.credentialUrl}" target="_blank" rel="noopener noreferrer" class="mt-4 inline-flex items-center gap-1 text-xs font-medium text-sky-600 dark:text-sky-400 hover:underline">
                  Ver credencial <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
                </a>`
              : `<span class="mt-4 inline-flex items-center gap-1 text-[11px] font-mono text-zinc-400 dark:text-zinc-500">
                  Credencial verificável
                </span>`
          }
        </div>`
      )
      .join("");
  }

  els.themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    const isDark = html.classList.toggle("dark");
    localStorage.setItem("portfolio-theme", isDark ? "dark" : "light");
  });

  els.mobileMenuBtn.addEventListener("click", () => {
    const isHidden = els.mobileMenu.classList.toggle("hidden");
    els.mobileMenuBtn.setAttribute("aria-expanded", String(!isHidden));
  });

  document.querySelectorAll(".mobile-nav-link").forEach((link) => {
    link.addEventListener("click", () => {
      els.mobileMenu.classList.add("hidden");
      els.mobileMenuBtn.setAttribute("aria-expanded", "false");
    });
  });

  els.copyEmailBtn.addEventListener("click", async () => {
    const email = PORTFOLIO_DATA.profile.email;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement("textarea");
        tempInput.value = email;
        tempInput.style.position = "fixed";
        tempInput.style.opacity = "0";
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      els.copyEmailText.textContent = "Copiado!";
      els.copyEmailBtn.classList.add("ring-2", "ring-emerald-500");

      setTimeout(() => {
        els.copyEmailText.textContent = "Copiar e-mail";
        els.copyEmailBtn.classList.remove("ring-2", "ring-emerald-500");
      }, 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });

  function refreshIcons() {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  }

  renderProfile();
  renderStack();
  renderFilters();
  renderProjects();
  renderCredentials();
  refreshIcons();
});
