/* ============================================================
   MAJORQUE — script.js
   Pas besoin de tout comprendre : chaque bloc est commenté.
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ----------------------------------------------------------
     1. NAVIGATION — fond qui apparaît au scroll + menu mobile
  ---------------------------------------------------------- */
  const nav = document.getElementById("nav");
  const burger = document.getElementById("navBurger");
  const navLinks = document.getElementById("navLinks");

  const onScrollNav = () => {
    if (window.scrollY > 60) {
      nav.classList.add("is-scrolled");
    } else {
      nav.classList.remove("is-scrolled");
    }
  };
  onScrollNav();
  window.addEventListener("scroll", onScrollNav, { passive: true });

  if (burger) {
    burger.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      burger.classList.toggle("is-open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    // Ferme le menu mobile quand on clique un lien
    navLinks.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  /* ----------------------------------------------------------
     2. APPARITIONS AU SCROLL (fade-in + léger mouvement)
     Toutes les éléments avec la classe "reveal" apparaissent
     doucement quand ils entrent dans l'écran.
  ---------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // petit décalage progressif pour les groupes d'éléments (ex: la galerie)
            const delay = (entry.target.dataset.revealIndex || 0) * 70;
            setTimeout(() => entry.target.classList.add("is-visible"), delay);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" },
    );

    // décalage progressif pour les éléments d'un même conteneur (galerie, etc.)
    let sectionEls = {};
    revealEls.forEach((el) => {
      const section = el.closest("section");
      const key = section ? section.id || "default" : "default";
      sectionEls[key] = sectionEls[key] || 0;
      el.dataset.revealIndex = sectionEls[key];
      sectionEls[key] += 1;
      revealObserver.observe(el);
    });
  } else {
    // Secours si IntersectionObserver n'est pas supporté : tout afficher directement
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ----------------------------------------------------------
     3. BOUTON "REGARDER LE FILM" — descend vers la vidéo
  ---------------------------------------------------------- */
  const watchBtn = document.getElementById("watchBtn");
  // Présent seulement si vous utilisez l'alternative <video> locale (voir index.html)
  const filmVideo = document.getElementById("filmVideo");

  if (watchBtn) {
    watchBtn.addEventListener("click", (e) => {
      e.preventDefault();
      document.getElementById("film").scrollIntoView({ behavior: "smooth" });
      // si une vidéo locale est utilisée, on prépare son chargement complet
      if (filmVideo) {
        setTimeout(() => {
          filmVideo.setAttribute("preload", "auto");
        }, 400);
      }
    });
  }

  /* ----------------------------------------------------------
     4. MUSIQUE D'AMBIANCE — jamais automatique, toujours au clic
  ---------------------------------------------------------- */
  const musicToggle = document.getElementById("musicToggle");
  const bgMusic = document.getElementById("bgMusic");

  if (musicToggle && bgMusic) {
    musicToggle.addEventListener("click", () => {
      if (bgMusic.paused) {
        bgMusic.play().catch(() => {
          // Pas de fichier musique.mp3 ajouté pour le moment : on ignore silencieusement.
        });
        musicToggle.classList.add("is-playing");
        musicToggle.setAttribute("aria-pressed", "true");
        musicToggle.querySelector(".music-toggle__label").textContent = "Pause";
      } else {
        bgMusic.pause();
        musicToggle.classList.remove("is-playing");
        musicToggle.setAttribute("aria-pressed", "false");
        musicToggle.querySelector(".music-toggle__label").textContent =
          "Musique";
      }
    });
  }

  /* ----------------------------------------------------------
     5. LIVRE D'OR — envoi du petit mot sans recharger la page
     Le formulaire est géré par "Netlify Forms" (voir LISEZ-MOI.md).
     Ce code envoie simplement les données en AJAX pour afficher
     un message de confirmation sans quitter le site.
  ---------------------------------------------------------- */
  const guestbookForm = document.getElementById("guestbookForm");
  const guestbookStatus = document.getElementById("guestbookStatus");

  const encodeFormData = (data) =>
    Object.keys(data)
      .map(
        (key) => encodeURIComponent(key) + "=" + encodeURIComponent(data[key]),
      )
      .join("&");

  if (guestbookForm) {
    guestbookForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const formData = new FormData(guestbookForm);
      const prenom = (formData.get("prenom") || "").toString().trim();
      const message = (formData.get("message") || "").toString().trim();

      if (!prenom || !message) return;

      const payload = {};
      formData.forEach((value, key) => {
        payload[key] = value;
      });

      guestbookStatus.textContent = "Envoi en cours...";
      guestbookStatus.classList.remove("is-error", "is-success");

      fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeFormData(payload),
      })
        .then(() => {
          guestbookForm.classList.add("is-sent");
          guestbookStatus.classList.add("is-success");
          // MODIFIER ICI : le message affiché après l'envoi du mot
          guestbookStatus.textContent = `Merci ${prenom}, votre mot a bien été reçu. ☀️`;
        })
        .catch(() => {
          guestbookStatus.classList.add("is-error");
          guestbookStatus.textContent =
            "Le message n'a pas pu être envoyé. Réessayez, ou vérifiez votre connexion.";
        });
    });
  }

  /* ----------------------------------------------------------
     6. GÉNÉRIQUE DE FIN — se déclenche seulement quand on
     arrive dessus, pour ne pas rater le début du défilement
  ---------------------------------------------------------- */
  const creditsCrawl = document.getElementById("creditsCrawl");
  if (creditsCrawl && "IntersectionObserver" in window) {
    const creditsObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            creditsCrawl.classList.add("is-rolling");
            observer.disconnect();
          }
        });
      },
      { threshold: 0.4 },
    );
    creditsObserver.observe(creditsCrawl);
  } else if (creditsCrawl) {
    creditsCrawl.classList.add("is-rolling");
  }
});
