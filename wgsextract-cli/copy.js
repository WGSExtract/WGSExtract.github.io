// Add a copy control to each command. The text stays selectable without it.
document.querySelectorAll("pre > code").forEach(function (code) {
  if (!navigator.clipboard) return;
  var pre = code.parentNode;
  if (/^usage:/.test(code.textContent)) return;
  var button = document.createElement("button");
  button.type = "button";
  button.className = "copy";
  button.textContent = "Copy command";
  button.addEventListener("click", function () {
    navigator.clipboard.writeText(code.textContent).then(function () {
      button.textContent = "Copied";
      setTimeout(function () { button.textContent = "Copy command"; }, 2000);
    });
  });
  pre.insertAdjacentElement("afterend", button);
});
