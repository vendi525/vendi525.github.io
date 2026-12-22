// Counts the clicks that matter in PostHog (_includes/posthog.html). No cookies.
(function () {
  function track(name, props) {
    try { if (window.posthog) window.posthog.capture(name, props); } catch (e) {}
  }

  // Every button and link sends "button_click" with a fixed name. PostHog conversions are built
  // on these names: if you rename one here, change it there too.
  function buttonName(el) {
    if (el.matches(".yt-lite, .tv-small[data-id]")) return "Play video";
    if (!el.href) return "Other button";
    var url;
    try { url = new URL(el.href, location.href); } catch (e) { return "Other link"; }
    var host = url.hostname.replace(/^www\./, "");
    if (url.protocol === "mailto:" || /email-protection/.test(url.pathname)) return "Email";
    if (host === "slavicpaganworld.com") return "Slavic Pagan World";
    if (/(^|\.)etsy\.com$/.test(host)) return "Etsy";
    if (host === "dontfold-web.pages.dev") return "Try Dontfold";
    if (host === "linkedin.com") return "LinkedIn";
    if (host === "youtube.com") return "YouTube";
    if (host === "pinterest.com") return /^\/pin\//.test(url.pathname) ? "Pinterest pin" : "Pinterest profile";
    if (url.origin !== location.origin) return "Other website";
    if (el.closest("header nav")) return "Menu: " + ({ "#slavic": "Product", "#ai": "AI building", "#content": "Content", "#cv": "CV" }[url.hash] || "Other");
    if (el.matches(".skip-link")) return "Skip to content";
    if (url.hash === "#slavic") return "See what I build";
    if (url.pathname === "/" && !url.hash) return "Logo";
    return "Other link";
  }

  document.addEventListener("click", function (event) {
    var target = event.target.closest && event.target.closest("a[href], button, .yt-lite");
    if (!target) return;
    track("button_click", {
      button: buttonName(target),
      area: target.closest("header") ? "top menu" : target.closest("footer") ? "footer" : "page",
      page: location.pathname
    });
    if (target.matches(".yt-lite, .tv-small[data-id]")) return track("video_play", { label: target.dataset.id });

    var url;
    try { url = new URL(target.href, location.href); } catch (e) { return; }
    if (url.protocol === "mailto:") return track("email_click");
    if (/^https?:$/.test(url.protocol) && url.origin !== location.origin) {
      track("outbound_click", { label: url.hostname.replace(/^www\./, "") + url.pathname });
    }
  }, true);
})();
