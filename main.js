/* INZOVU AFRICA — interactions */
(function () {
  "use strict";

  /* Header shadow on scroll */
  var header = document.querySelector(".site-header");
  function onScroll() {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 10);
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* Mobile nav toggle */
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.classList.toggle("open", open);
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.style.overflow = open ? "hidden" : "";
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () {
        if (menu.classList.contains("open") && !a.parentElement.classList.contains("dropdown")) {
          menu.classList.remove("open");
          toggle.classList.remove("open");
          document.body.classList.remove("nav-open");
          document.body.style.overflow = "";
        }
      });
    });
  }

  /* Barre de progression de lecture */
  (function () {
    var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    var bar = document.createElement("div");
    bar.className = "scroll-progress";
    document.body.appendChild(bar);
    function update() {
      var h = document.documentElement;
      var max = (h.scrollHeight - h.clientHeight) || 1;
      var p = Math.min(Math.max(h.scrollTop / max, 0), 1);
      bar.style.transform = "scaleX(" + p + ")";
    }
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    update();
  })();

  /* Scroll reveal — avec cascade par index (--i) */
  var revealEls = document.querySelectorAll(".reveal");
  revealEls.forEach(function (el) {
    var parent = el.parentElement;
    if (!parent) return;
    var group = Array.prototype.filter.call(parent.children, function (c) {
      return c.classList && c.classList.contains("reveal");
    });
    if (group.length > 1) {
      el.style.setProperty("--i", Math.min(group.indexOf(el), 6));
    }
  });
  if ("IntersectionObserver" in window && revealEls.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("in"); });
  }


  /* Vœux de fin d'année : affichés du 15 décembre au 6 janvier, fermables, puis retirés d'eux-mêmes */
  (function () {
    var g = document.getElementById("greet"); if (!g) return;
    var now = new Date(), m = now.getMonth(), d = now.getDate();
    var inSeason = (m === 11 && d >= 15) || (m === 0 && d <= 6);
    var closed = false; try { closed = sessionStorage.getItem("greet_closed") === "1"; } catch (e) {}
    if (!inSeason || closed) return;
    g.hidden = false; document.documentElement.classList.add("season");
    var note = document.querySelector(".hero-note[data-greet]");
    if (note) { note.innerHTML = '<span aria-hidden="true">✦</span> ' + note.getAttribute("data-greet"); }
    g.querySelector(".greet-close").addEventListener("click", function () {
      g.hidden = true; try { sessionStorage.setItem("greet_closed", "1"); } catch (e) {}
    });
  })();

  /* Animated counters — valeur finale garantie même si l'animation saccade */
  function animate(el) {
    if (el.dataset.done) return;
    var target = parseFloat(el.getAttribute("data-count"));
    var suffix = el.getAttribute("data-suffix") || "";
    var dur = 1600, start = null, done = false;
    function finish() { if (done) return; done = true; el.dataset.done = "1"; el.textContent = target + suffix; }
    function step(ts) {
      if (done) return;
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (p < 1) requestAnimationFrame(step); else finish();
    }
    requestAnimationFrame(step);
    // Filet de sécurité : impose la valeur finale même si rAF est gelé/throttlé
    setTimeout(finish, dur + 600);
  }
  var counters = document.querySelectorAll("[data-count]");
  if ("IntersectionObserver" in window && counters.length) {
    var co = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { animate(e.target); co.unobserve(e.target); }
      });
    }, { threshold: 0.25 });
    counters.forEach(function (el) { co.observe(el); });
    // Si déjà visibles au chargement (ou observer capricieux), garantir l'animation
    setTimeout(function () {
      counters.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.top < (window.innerHeight || 0) && r.bottom > 0) animate(el);
      });
    }, 1200);
  } else {
    counters.forEach(function (el) { el.textContent = el.getAttribute("data-count") + (el.getAttribute("data-suffix") || ""); });
  }

  /* Current year */
  var y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  /* Contact form — envoi vers notre Worker Cloudflare (/api/contact), sans tiers */
  var form = document.getElementById("contact-form");
  if (form) {
    var tf = form.querySelector('input[name="_t"]'); if (tf) tf.value = String(Date.now());
    // Sujet présélectionné depuis l'URL (ex. contact.html?sujet=Demande%20de%20d%C3%A9mo)
    var wanted = new URLSearchParams(location.search).get("sujet"), sel = form.querySelector("#sujet");
    if (wanted && sel) { for (var i = 0; i < sel.options.length; i++) { if (sel.options[i].value === wanted) { sel.selectedIndex = i; break; } } }
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var note = form.querySelector(".form-status");
      var btn = form.querySelector('button[type="submit"]');
      var setNote = function (msg, color) {
        if (note) { note.textContent = msg; note.style.color = color; }
      };
      setNote("Envoi en cours…", "var(--grey-700)");
      if (btn) { btn.disabled = true; btn.style.opacity = "0.7"; }

      fetch("/api/contact", {
        method: "POST",
        headers: { "Accept": "application/json" },
        body: new FormData(form)
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (res) {
          if (res.ok) {
            setNote("Merci ! Votre message a bien été envoyé. Notre équipe vous répondra sous 24h ouvrées.", "var(--accent-dark)");
            form.reset();
          } else if (res.d && res.d.error === "consent") {
            setNote("Merci de cocher la case de consentement pour que nous puissions traiter votre demande.", "#b00020");
          } else if (res.d && res.d.error === "invalid") {
            setNote("Veuillez vérifier les champs requis (nom, e-mail valide, sujet, message).", "#b00020");
          } else {
            setNote("Une erreur est survenue. Réessayez ou écrivez-nous à servicecommercial@inzovuafrica.com.", "#b00020");
          }
        })
        .catch(function () {
          setNote("Connexion impossible. Réessayez ou écrivez-nous à servicecommercial@inzovuafrica.com.", "#b00020");
        })
        .then(function () {
          if (btn) { btn.disabled = false; btn.style.opacity = "1"; }
        });
    });
  }

  /* ===== WhatsApp — bouton flottant + envoi du formulaire ===== */
  (function () {
    var WA_NUMBER = "2250708021992"; // +225 07 08 02 19 92
    var waBase = "https://wa.me/" + WA_NUMBER;

    // Bouton flottant (toutes les pages)
    var fab = document.createElement("a");
    fab.className = "wa-fab";
    fab.href = waBase + "?text=" + encodeURIComponent("Bonjour INZOVU AFRICA, je vous écris depuis votre site web.");
    fab.target = "_blank";
    fab.rel = "noopener";
    fab.setAttribute("aria-label", "Nous écrire sur WhatsApp");
    fab.innerHTML =
      '<svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.6 1.4 5.6 1.4h.2c6.6 0 12-5.4 12-12S22.6 3 16 3zm0 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-4.9 1 1-4.7-.3-.4c-1-1.6-1.5-3.4-1.5-5.3C4.9 9.9 9.9 4.9 16 4.9S27.1 9.9 27.1 15 22.1 24.8 16 24.8zm6-7.4c-.3-.2-1.9-1-2.2-1.1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.4-.5-2.6-1.6-1-.9-1.6-1.9-1.8-2.3-.2-.3 0-.5.1-.7.1-.1.3-.4.5-.6.1-.2.2-.3.3-.5.1-.2 0-.4 0-.6-.1-.2-.7-1.7-1-2.3-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.3 5.1 4.6.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.9-.8 2.1-1.5.3-.7.3-1.4.2-1.5-.1-.2-.3-.2-.6-.4z"/></svg>' +
      '<span class="wa-label">Écrivez-nous sur WhatsApp</span>';
    document.body.appendChild(fab);

    // Formulaire de contact → WhatsApp
    var cform = document.getElementById("contact-form");
    if (cform) {
      var submitBtn = cform.querySelector('button[type="submit"]');
      var val = function (name) {
        var el = cform.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : "";
      };
      var or = document.createElement("p");
      or.className = "form-or";
      or.textContent = "— ou —";
      var waBtn = document.createElement("button");
      waBtn.type = "button";
      waBtn.className = "btn btn--wa";
      waBtn.style.width = "100%";
      waBtn.style.justifyContent = "center";
      waBtn.innerHTML = 'Envoyer sur WhatsApp <svg viewBox="0 0 32 32" fill="currentColor" aria-hidden="true"><path d="M16 3C9.4 3 4 8.4 4 15c0 2.1.6 4.2 1.6 6L4 29l8.2-1.6c1.7.9 3.6 1.4 5.6 1.4h.2c6.6 0 12-5.4 12-12S22.6 3 16 3z"/></svg>';
      waBtn.addEventListener("click", function () {
        if (typeof cform.reportValidity === "function" && !cform.checkValidity()) {
          cform.reportValidity();
          return;
        }
        var lines = [
          "Bonjour INZOVU AFRICA, demande depuis le site :",
          "",
          "Nom : " + val("nom"),
          val("entreprise") ? "Organisation : " + val("entreprise") : "",
          "Email : " + val("email"),
          val("tel") ? "Téléphone : " + val("tel") : "",
          "Sujet : " + val("sujet"),
          "",
          "Message :",
          val("message")
        ].filter(function (l) { return l !== ""; });
        window.open(waBase + "?text=" + encodeURIComponent(lines.join("\n")), "_blank", "noopener");
      });
      if (submitBtn) {
        submitBtn.insertAdjacentElement("afterend", waBtn);
        waBtn.insertAdjacentElement("beforebegin", or);
      }
    }
  })();

  /* ===== Assistant IA INZOVU (widget de chat) ===== */
  (function () {
    var history = [];
    var open = false;
    var busy = false;

    var launcher = document.createElement("button");
    launcher.className = "ai-launcher";
    launcher.setAttribute("aria-label", "Ouvrir l'assistant INZOVU");
    launcher.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.6-.8L3 21l1.9-5.7A8.38 8.38 0 0 1 4 11.5 8.5 8.5 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5z"/></svg>';

    var panel = document.createElement("div");
    panel.className = "ai-panel";
    panel.innerHTML =
      '<div class="ai-head">' +
        '<div class="ai-head-id"><span class="ai-dot"></span><div><b>Assistant INZOVU</b><span>Réponses sur nos produits</span></div></div>' +
        '<button class="ai-close" aria-label="Fermer">&times;</button>' +
      '</div>' +
      '<div class="ai-msgs" id="ai-msgs"></div>' +
      '<form class="ai-input"><textarea rows="1" placeholder="Posez votre question…" aria-label="Votre message"></textarea>' +
      '<button type="submit" aria-label="Envoyer"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2 11 13M22 2l-7 20-4-9-9-4 20-7z"/></svg></button></form>';

    document.body.appendChild(launcher);
    document.body.appendChild(panel);

    var msgs = panel.querySelector(".ai-msgs");
    var ta = panel.querySelector("textarea");
    var form = panel.querySelector(".ai-input");

    function addMsg(role, text) {
      var d = document.createElement("div");
      d.className = "ai-msg ai-" + role;
      d.textContent = text;
      msgs.appendChild(d);
      msgs.scrollTop = msgs.scrollHeight;
      return d;
    }

    function toggle(state) {
      open = (typeof state === "boolean") ? state : !open;
      panel.classList.toggle("open", open);
      launcher.classList.toggle("hidden", open);
      if (open && !msgs.childElementCount) {
        addMsg("assistant", "Bonjour 👋 Je suis l'assistant INZOVU. Posez-moi vos questions sur SIGEFIP, IMIRIMO, IMARIPRO ou nos services.");
      }
      if (open) setTimeout(function () { ta.focus(); }, 100);
    }

    launcher.addEventListener("click", function () { toggle(true); });
    panel.querySelector(".ai-close").addEventListener("click", function () { toggle(false); });

    ta.addEventListener("keydown", function (e) {
      if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); form.requestSubmit(); }
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var text = ta.value.trim();
      if (!text || busy) return;
      busy = true;
      ta.value = "";
      addMsg("user", text);
      history.push({ role: "user", content: text });
      var typing = addMsg("assistant", "…");
      typing.classList.add("ai-typing");

      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history })
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          var reply = (data && data.reply) || "Désolé, une erreur est survenue.";
          typing.classList.remove("ai-typing");
          typing.textContent = reply;
          history.push({ role: "assistant", content: reply });
          msgs.scrollTop = msgs.scrollHeight;
        })
        .catch(function () {
          typing.classList.remove("ai-typing");
          typing.textContent = "Connexion impossible. Réessayez, ou écrivez-nous à servicecommercial@inzovuafrica.com.";
        })
        .then(function () { busy = false; });
    });
  })();
})();
