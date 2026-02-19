(function () {
  const loadingScreen = document.getElementById("loading-screen");
  const siteHeader = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenuClose = document.getElementById("mobile-menu-close");
  const mobileMenu = document.getElementById("mobile-menu");
  const mobileLinks = mobileMenu ? mobileMenu.querySelectorAll("a") : [];
  const revealElements = document.querySelectorAll(".reveal");

  setTimeout(() => {
    if (loadingScreen) {
      loadingScreen.classList.add("hide");
      setTimeout(() => {
        loadingScreen.style.display = "none";
      }, 700);
    }
  }, 2200);

  function onScroll() {
    if (!siteHeader) return;
    if (window.scrollY > 50) siteHeader.classList.add("scrolled");
    else siteHeader.classList.remove("scrolled");
  }

  window.addEventListener("scroll", onScroll);
  onScroll();

  if (menuToggle && mobileMenu) {
    function setMenuState(isOpen) {
      mobileMenu.classList.toggle("open", isOpen);
      document.body.classList.toggle("menu-open", isOpen);
      menuToggle.textContent = isOpen ? "\u2715" : "\u2630";
      menuToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    }

    function closeMobileMenu() {
      setMenuState(false);
    }

    window.closeMobileMenu = closeMobileMenu;

    menuToggle.addEventListener("click", () => {
      const isOpen = !mobileMenu.classList.contains("open");
      setMenuState(isOpen);
    });

    if (mobileMenuClose) {
      mobileMenuClose.addEventListener("click", () => {
        closeMobileMenu();
      });
    }

    mobileMenu.addEventListener("click", (event) => {
      const target = event.target;
      if (target instanceof Element && target.closest("#mobile-menu-close")) {
        closeMobileMenu();
      }
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", () => {
        closeMobileMenu();
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && mobileMenu.classList.contains("open")) {
        closeMobileMenu();
      }
    });
  }

  function revealOnScroll() {
    revealElements.forEach((item) => {
      const rect = item.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.85) {
        item.classList.add("show");
      }
    });
  }

  window.addEventListener("scroll", revealOnScroll);
  revealOnScroll();

  const isHomePage = /(^|\/)(index\.html)?$/.test(window.location.pathname);
  if (isHomePage) {
    const homeImages = document.querySelectorAll("main img");

    homeImages.forEach((img) => {
      const parentLink = img.closest("a");
      if (parentLink) {
        const href = (parentLink.getAttribute("href") || "").trim();
        if (!href || href === "#") {
          parentLink.setAttribute("href", "services.html");
        }
        return;
      }

      img.style.cursor = "pointer";
      img.addEventListener("click", () => {
        window.location.href = "services.html";
      });
    });
  }
})();
