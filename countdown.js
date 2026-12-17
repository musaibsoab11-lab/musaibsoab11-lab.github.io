(function () {
  const screen = document.createElement("div");

  screen.innerHTML = `
    <div style="font-size:28px;letter-spacing:3px">
      ILMTEGAASH
    </div>
    <div id="launch-number" style="font-size:100px;margin:25px">
      3
    </div>
    <p>Where Knowledge Finds Light</p>
  `;

  Object.assign(screen.style, {
    position: "fixed",
    inset: "0",
    zIndex: "999999",
    background: "#101d2b",
    color: "#d9b86c",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial",
    transition: "opacity .5s"
  });

  document.body.appendChild(screen);

  let n = 3;

  const timer = setInterval(() => {
    n--;

    if (n > 0) {
      screen.querySelector("#launch-number").textContent = n;
    } else {
      clearInterval(timer);
      screen.style.opacity = "0";
      setTimeout(() => screen.remove(), 500);
    }
  }, 1000);
})();
