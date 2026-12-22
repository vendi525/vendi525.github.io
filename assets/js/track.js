// Counts the clicks that matter in PostHog (_includes/posthog.html). No cookies.
(function () {
  function track(name, props) {
    try { if (window.posthog) window.posthog.capture(name, props); } catch (e) {}
  }

  document.addEventListener("click", function (event) {
    var target = event.target.closest && event.target.closest("a[href], .yt-lite");
    if (!target) return;
    if (target.matches(".yt-lite, .tv-small[data-id]")) return track("video_play", { label: target.dataset.id });

    var url;
    try { url = new URL(target.href, location.href); } catch (e) { return; }
    if (url.protocol === "mailto:") return track("email_click");
    if (/^https?:$/.test(url.protocol) && url.origin !== location.origin) {
      track("outbound_click", { label: url.hostname.replace(/^www\./, "") + url.pathname });
    }
  }, true);
})();
