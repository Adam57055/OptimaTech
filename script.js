const workflowSteps = [
    {
      title: "Discover",
      description:
        "We map the repetitive work, the bottlenecks, and the human decisions that make your business distinct.",
      output: "Process map + opportunity score"
    },
    {
      title: "Prototype",
      description:
        "We build a small, testable automation first—so value is visible before you commit to a full system.",
      output: "Working beta in 10 days"
    },
    {
      title: "Integrate",
      description:
        "We connect your existing tools, add human checkpoints, and document every action the system takes.",
      output: "Secure, observable workflow"
    },
    {
      title: "Optimize",
      description:
        "We measure the results, improve edge cases, and keep your automations useful as your business changes.",
      output: "Monthly performance review"
    }
  ];
  
  /* Mobile navigation */
  
  const menuButton = document.querySelector(".menu-button");
  const mobileNav = document.querySelector(".mobile-nav");
  const mobileLinks = document.querySelectorAll(".mobile-nav a");
  
  function closeMobileMenu() {
    menuButton.classList.remove("active");
    mobileNav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
  
  menuButton.addEventListener("click", () => {
    const willOpen = !mobileNav.classList.contains("open");
  
    menuButton.classList.toggle("active", willOpen);
    mobileNav.classList.toggle("open", willOpen);
    menuButton.setAttribute("aria-expanded", String(willOpen));
    document.body.classList.toggle("menu-open", willOpen);
  });
  
  mobileLinks.forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
  
  /* Interactive workflow tabs */
  
  const workflowTabs = document.querySelectorAll(".workflow-tab");
  const phaseNumber = document.querySelector("#phase-number");
  const phaseTitle = document.querySelector("#phase-title");
  const phaseDescription = document.querySelector("#phase-description");
  const phaseOutput = document.querySelector("#phase-output");
  
  workflowTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const selectedIndex = Number(tab.dataset.step);
      const step = workflowSteps[selectedIndex];
  
      workflowTabs.forEach((currentTab) => {
        const isActive = currentTab === tab;
  
        currentTab.classList.toggle("active", isActive);
        currentTab.setAttribute("aria-selected", String(isActive));
      });
  
      phaseNumber.textContent =
        `${String(selectedIndex + 1).padStart(2, "0")} / 04`;
  
      phaseTitle.textContent = step.title;
      phaseDescription.textContent = step.description;
      phaseOutput.textContent = step.output;
    });
  });
  
  /* Quote form confirmation */
  
  const quoteForm = document.querySelector("#quote-form");
  const successMessage = document.querySelector("#success-message");
  const resetFormButton = document.querySelector("#reset-form");
  
  quoteForm.addEventListener("submit", (event) => {
    event.preventDefault();
  
    if (!quoteForm.checkValidity()) {
      quoteForm.reportValidity();
      return;
    }
  
    quoteForm.hidden = true;
    successMessage.hidden = false;
    successMessage.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
  
  resetFormButton.addEventListener("click", () => {
    quoteForm.reset();
    quoteForm.hidden = false;
    successMessage.hidden = true;
  
    quoteForm.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
  
  /* Highlight the active navigation tab while scrolling */
  
  const desktopLinks = document.querySelectorAll(".desktop-nav a");
  const trackedSections = [
    document.querySelector("#home"),
    document.querySelector("#workflow"),
    document.querySelector("#contact")
  ];
  
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visibleEntry = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  
      if (!visibleEntry) {
        return;
      }
  
      desktopLinks.forEach((link) => {
        const sectionId = link.getAttribute("href").slice(1);
        link.classList.toggle(
          "active",
          sectionId === visibleEntry.target.id
        );
      });
    },
    {
      rootMargin: "-25% 0px -60% 0px",
      threshold: [0, 0.1, 0.25]
    }
  );
  
  trackedSections.forEach((section) => {
    if (section) {
      sectionObserver.observe(section);
    }
  });
  
  /* Close the mobile menu if the viewport becomes desktop-sized */
  
  window.addEventListener("resize", () => {
    if (window.innerWidth > 800) {
      closeMobileMenu();
    }
  });