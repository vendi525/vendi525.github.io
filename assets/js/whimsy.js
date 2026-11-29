// Small bits of whimsy. The page works fine without this script.
(function () {
  // 1. Split big section titles into letters so they can hop on hover.
  document.querySelectorAll(".section-title.wobble").forEach(function (title) {
    var text = title.textContent;
    title.setAttribute("aria-label", text);
    title.textContent = "";
    var i = 0;
    text.split(" ").forEach(function (word, w) {
      if (w) title.appendChild(document.createTextNode(" "));
      var wordEl = document.createElement("span");
      wordEl.className = "word"; // keeps words from breaking mid-letter
      wordEl.setAttribute("aria-hidden", "true");
      Array.from(word).forEach(function (ch) {
        var span = document.createElement("span");
        span.className = "char";
        span.style.setProperty("--i", i++);
        span.textContent = ch;
        wordEl.appendChild(span);
      });
      title.appendChild(wordEl);
    });
  });

  // 2. Fortune card: click to see the next quote.
  var fortune = document.querySelector(".fortune");
  if (fortune) {
    var quotes = [];
    try { quotes = JSON.parse(fortune.dataset.quotes || "[]"); } catch (e) {}
    var index = 0;
    var textEl = fortune.querySelector(".fortune-text");
    var byEl = fortune.querySelector(".fortune-by");

    fortune.addEventListener("click", function () {
      if (quotes.length < 2) return;
      index = (index + 1) % quotes.length;
      fortune.classList.add("is-changing");
      setTimeout(function () {
        var q = quotes[index];
        textEl.textContent = "";
        String(q.text).split("\n").forEach(function (line, i) {
          if (i) textEl.appendChild(document.createElement("br"));
          textEl.appendChild(document.createTextNode(i === 0 ? "'" + line : line));
        });
        textEl.lastChild.textContent += "'";
        byEl.textContent = "-" + q.by;
        fortune.classList.remove("is-changing");
      }, 250);
    });
  }

  // 3. YouTube: load the player only when someone presses play,
  //    and let the small TVs play inside the big one.
  var player = document.getElementById("yt-player");
  var titleEl = document.getElementById("yt-title");

  function play(id, title) {
    if (!player) return;
    var iframe = document.createElement("iframe");
    iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(id) + "?autoplay=1&rel=0";
    iframe.title = title || "YouTube video";
    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
    iframe.allowFullscreen = true;
    player.innerHTML = "";
    player.appendChild(iframe);
    if (title && titleEl) titleEl.textContent = title;
  }

  var lite = document.querySelector(".yt-lite");
  if (lite) {
    lite.addEventListener("click", function () {
      play(lite.dataset.id, titleEl && titleEl.textContent);
    });
  }

  document.querySelectorAll("a.tv-small[data-id]").forEach(function (tv) {
    tv.addEventListener("click", function (e) {
      if (!player || e.metaKey || e.ctrlKey) return; // let cmd/ctrl-click open YouTube
      e.preventDefault();
      play(tv.dataset.id, tv.dataset.title);
      player.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
})();
