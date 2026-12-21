// Suggest the desktop download for this computer. Detection only shortcuts the
// page: the full table stays in the HTML, and where the processor is unknown
// the visitor chooses.
(function () {
  var holder = document.getElementById("primary-download");
  var hint = document.getElementById("download-hint");
  var table = document.getElementById("all-downloads");
  // Bookmarks from the old download pages can point inside a disclosure.
  if (location.hash === "#windows-smartscreen") {
    document.getElementById("windows-smartscreen").open = true;
  }
  var showDownloads = location.hash === "#downloads" || location.hash === "#all-downloads";
  var cliLink = '<a class="text-link" href="#cli">Install the command line</a>';
  var othersLink = '<a class="text-link" href="#all-downloads" data-open="all-downloads">Other desktop downloads</a>';

  function href(key) {
    var a = document.querySelector('[data-platform="' + key + '"]');
    return a ? a.href : null;
  }
  function mark(key) {
    return document.querySelector('[data-platform="' + key + '"]').closest("tr").querySelector(".platform-icon").outerHTML;
  }
  function primary(key, label, small) {
    return '<a class="button button-primary" href="' + href(key) + '"><span class="platform-label">' + mark(key) + label +
      '</span><small>' + small + '</small></a>';
  }
  function openOs(os) {
    document.querySelectorAll("details[data-os]").forEach(function (d) {
      if (d.getAttribute("data-os").split(" ").indexOf(os) !== -1) d.open = true;
    });
  }
  function show(html, os) {
    holder.innerHTML = html;
    table.open = showDownloads;
    openOs(os);
  }

  function decide(arch) {
    var ua = navigator.userAgent;
    var p = (navigator.userAgentData && navigator.userAgentData.platform) || navigator.platform || "";
    var touchMac = /Mac/i.test(p) && navigator.maxTouchPoints > 1; // iPad reporting as Mac
    if (/Android|iPhone|iPad|iPod/i.test(ua) || touchMac) return; // phone or tablet: keep the full page
    if (/Win/i.test(p)) {
      if (arch === "arm") {
        holder.innerHTML = othersLink;
        hint.textContent = "There is no Windows ARM64 installer yet, for the desktop app or the command line.";
        return;
      }
      show(primary("windows", "Download the desktop app for Windows", "x64 installer (.exe)") + othersLink + cliLink, "windows");
      return;
    }
    if (/Mac/i.test(p)) {
      if (arch === "arm") {
        show(primary("mac-arm", "Download the desktop app for Mac", "Apple silicon (.dmg)") + othersLink + cliLink, "mac");
      } else if (arch === "x86") {
        show(primary("mac-intel", "Download the desktop app for Mac", "Intel (.dmg)") + othersLink + cliLink, "mac");
      } else {
        holder.innerHTML =
          '<p class="choice-label platform-label">' + mark('mac-arm') + 'Download the desktop app for Mac</p>' +
          '<div class="download-options">' +
          '<a class="button button-secondary" aria-label="Download for Apple silicon Mac (.dmg)" href="' + href("mac-arm") + '">' + mark('mac-arm') + 'Apple silicon (.dmg)</a>' +
          '<a class="button button-secondary" aria-label="Download for Intel Mac (.dmg)" href="' + href("mac-intel") + '">' + mark('mac-intel') + 'Intel (.dmg)</a></div>' + cliLink;
        hint.textContent = "Not sure? Open the Apple menu and choose About This Mac. Look for Chip or Processor.";
        table.open = showDownloads;
        openOs("mac");
      }
      return;
    }
    if (/Linux/i.test(p)) {
      if (arch === "arm" || /aarch64|arm/i.test(ua + p)) {
        holder.innerHTML = '<a class="button button-primary" href="#cli">Install the command line</a>' + othersLink;
        hint.innerHTML = 'There is no desktop app for Linux ARM64 yet. The command line runs <a href="' +
          'docs/linux-arm64.html">supported tasks</a>.';
        table.open = showDownloads;
        openOs("linux");
        return;
      }
      show(primary("linux", "Download the desktop app for Linux", "x86-64 AppImage") + othersLink + cliLink, "linux");
    }
  }

  // Links that point at the download table open it in one step.
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-open]");
    if (a) document.getElementById(a.getAttribute("data-open")).open = true;
  });

  if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) {
    navigator.userAgentData.getHighEntropyValues(["architecture"]).then(
      function (v) { decide(v.architecture || null); },
      function () { decide(null); });
  } else {
    decide(null);
  }
})();
