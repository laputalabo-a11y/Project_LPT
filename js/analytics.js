/* Project LPT - Google Analytics 4 */
(function () {
  var measurementId = "G-QKZWBCWJC7";
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId);

  var script = document.createElement("script");
  script.async = true;
  script.src = "https://www.googletagmanager.com/gtag/js?id=" + measurementId;
  document.head.appendChild(script);

  // HOMEに表示するGA4ページ別閲覧数（JSONP）
  var viewElement = document.getElementById("page-views");
  if (viewElement) {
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
      encodeURIComponent("/home.html") +
      "&callback=" + encodeURIComponent(callbackName) +
      "&_=" + Date.now();

    document.head.appendChild(requestScript);
  }
})();
