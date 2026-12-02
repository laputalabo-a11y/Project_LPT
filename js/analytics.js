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

  // HOMEに表示するGA4ページ別閲覧数
  var viewElement = document.getElementById("page-views");
  if (viewElement) {
    var pagePath = "/home.html";
    var apiUrl = "https://script.google.com/macros/s/AKfycbz4vpozD0qT-v1mZS1_KqjLfj8aG2y-gdA2OEpz8pShRjj-qX39oZrXLZFuC-OU8L4d/exec?path=" + encodeURIComponent(pagePath);

    fetch(apiUrl, { method: "GET", cache: "no-store" })
      .then(function (response) {
        if (!response.ok) throw new Error("HTTP " + response.status);
        return response.json();
      })
      .then(function (data) {
        if (typeof data.views === "number") {
          viewElement.textContent = data.views.toLocaleString("ja-JP");
        } else {
          viewElement.textContent = "--";
        }
      })
      .catch(function (error) {
        console.error("Project LPT page views could not be loaded:", error);
        viewElement.textContent = "--";
      });
  }
})();
