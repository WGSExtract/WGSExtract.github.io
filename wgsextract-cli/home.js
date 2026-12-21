(function () {
  var dialog = document.querySelector(".image-dialog");
  var links = document.querySelectorAll("[data-full-size]");
  var newTab = document.getElementById("image-new-tab");
  var image = dialog.querySelector("img");
  var scheme = window.matchMedia("(prefers-color-scheme: dark)");
  function updateImage() {
    var src = "img/new-ui-" + (scheme.matches ? "dark" : "light") + ".png";
    links.forEach(function (link) { link.href = src; });
    newTab.href = src;
    if (dialog.open) image.src = src;
  }
  updateImage();
  scheme.addEventListener("change", updateImage);
  links.forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (!dialog.showModal || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      dialog.showModal();
    });
  });
  dialog.querySelector(".image-close").addEventListener("click", function () { dialog.close(); });
  dialog.addEventListener("click", function (event) {
    var bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
})();
