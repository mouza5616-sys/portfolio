/* Moaz Mohamed, portfolio
   Two small behaviours: reveal sections as they scroll into view,
   and copy the email / phone number. Nothing here is required to read the page. */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------------------------------------------- reveal on scroll -- */
  var revealTargets = document.querySelectorAll(
    ".section-title, .section-lede, .about-grid, .project-grid, .skill-grid, .contact-grid"
  );

  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    Array.prototype.forEach.call(revealTargets, function (el) {
      el.classList.add("reveal");
      revealObserver.observe(el);
    });

    /* Safety net: never leave content hidden if the observer misses. */
    window.setTimeout(function () {
      Array.prototype.forEach.call(revealTargets, function (el) {
        el.classList.add("is-visible");
      });
    }, 3000);
  }

  /* ------------------------------------------------ footer social links -- */
  /* The contact section holds the only copy of the social URLs. The footer
     reuses them, so changing a URL is a single edit in index.html. */
  var socialSlot = document.querySelector("[data-social-slot]");
  if (socialSlot) {
    var socialSources = document.querySelectorAll(".contact-links a[data-social]");
    Array.prototype.forEach.call(socialSources, function (link) {
      var copy = document.createElement("a");
      copy.setAttribute("href", link.getAttribute("href"));
      copy.setAttribute("target", "_blank");
      copy.setAttribute("rel", "noopener");
      copy.textContent = link.getAttribute("data-label") || link.textContent.trim();
      socialSlot.appendChild(copy);
    });
  }

  /* ---------------------------------------------------------- copy buttons -- */
  var status = document.querySelector(".copy-status");
  var copyButtons = document.querySelectorAll("[data-copy]");

  function announce(message) {
    if (status) status.textContent = message;
  }

  function fallbackCopy(text) {
    var field = document.createElement("textarea");
    field.value = text;
    field.setAttribute("readonly", "");
    field.style.position = "fixed";
    field.style.opacity = "0";
    document.body.appendChild(field);
    field.select();
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (error) {
      ok = false;
    }
    document.body.removeChild(field);
    return ok;
  }

  Array.prototype.forEach.call(copyButtons, function (button) {
    button.addEventListener("click", function () {
      var text = button.getAttribute("data-copy");
      var label = button.textContent;

      function done(ok) {
        button.textContent = ok ? "Copied" : "Press Ctrl+C";
        button.setAttribute("data-copied", ok ? "true" : "false");
        announce(ok ? "Copied " + text : "Couldn't copy automatically: " + text);
        window.setTimeout(function () {
          button.textContent = label;
          button.removeAttribute("data-copied");
        }, 2200);
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { done(true); },
          function () { done(fallbackCopy(text)); }
        );
      } else {
        done(fallbackCopy(text));
      }
    });
  });
})();
