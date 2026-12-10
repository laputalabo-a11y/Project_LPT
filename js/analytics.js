/* Project LPT - Google Analytics 4 */
(function () {
  var measurementId = "G-QKZWBCWJC7";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  var currentPath = window.location.pathname || "/";
  var isSiteShell = currentPath === "/" || currentPath === "/index.html";
  window.gtag("config", measurementId, { send_page_view: !isSiteShell });

  var gaScript = document.createElement("script");
  gaScript.async = true;
  gaScript.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(gaScript);

  // DOM構築後に全ページ共通のVIEW表示を用意する
  function loadPageViews() {
    // The outer index page is only the site frame; count the HOME iframe once.
    if (isSiteShell) return;

    var viewElement = document.getElementById("page-views");

    // HOMEには既存のVIEW表示があるため、自動生成しない
    if (!viewElement && !/\/home\.html$/.test(window.location.pathname || "")) {
      var counter = document.createElement("p");
      counter.className = "page-view-count";
      counter.innerHTML = 'VIEW <span id="page-views">...</span>';
      document.body.appendChild(counter);
      viewElement = document.getElementById("page-views");
    }

    var pagePath = window.location.pathname || "/";
    // The public canonical URL is /, but the existing counter endpoint stores HOME under /home.html.
    // Keep this internal counter key so the existing HOME total remains available.
    var callbackName = "projectLptViewsCallback";
    var requestScript = document.createElement("script");
    var timeoutId = window.setTimeout(function () {
      cleanup();
      viewElement.textContent = "--";
    }, 15000);

    function cleanup() {
      window.clearTimeout(timeoutId);
      if (requestScript.parentNode) {
        requestScript.parentNode.removeChild(requestScript);
      }
      try {
        delete window[callbackName];
      } catch (e) {
        window[callbackName] = undefined;
      }
    }

    window[callbackName] = function (data) {
      cleanup();
      if (data && typeof data.views === "number") {
        viewElement.textContent = data.views.toLocaleString("ja-JP");
      } else {
        viewElement.textContent = "--";
      }
    };

    requestScript.onerror = function () {
      cleanup();
      viewElement.textContent = "--";
    };

    requestScript.src = "https://script.google.com/macros/s/AKfycbz4vpozD0qT-v1mZS1_KqjLfj8aG2y-gdA2OEpz8pShRjj-qX39oZrXLZFuC-OU8L4d/exec?path=" +
      encodeURIComponent(pagePath) +
      "&callback=" + encodeURIComponent(callbackName) +
      "&_=" + Date.now();

    document.head.appendChild(requestScript);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadPageViews);
  } else {
    loadPageViews();
  }
})();
