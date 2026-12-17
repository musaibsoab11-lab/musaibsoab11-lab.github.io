(() => {
  const box = document.createElement("section");

  box.innerHTML = `
    <div style="padding:25px;border-radius:18px;
    background:linear-gradient(135deg,#101d2b,#263e50);
    color:white;text-align:center;margin:25px 0;">

      <div style="font-size:12px;letter-spacing:3px;color:#d9b86c">
        ILMTEGAASH EXPLORER
      </div>

      <h2>Discover Something New</h2>

      <p id="discovery-text" style="font-size:17px;line-height:1.7">
        The universe is waiting to surprise you.
      </p>

      <button id="discover-btn" style="
      padding:12px 22px;border:0;border-radius:8px;
      background:#d9b86c;color:#101d2b;
      font-weight:bold;cursor:pointer">
        Discover
      </button>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    #discover-btn:active {transform:scale(.95)}
  `;
  document.head.appendChild(style);

  const target = document.querySelector("main") ||
                 document.querySelector("body");

  target.prepend(box);

  const facts = [
    "A day on Venus is longer than its year.",
    "Octopuses have three hearts.",
    "Light from the Sun takes about 8 minutes to reach Earth.",
    "The Earth's inner core is extremely hot, despite being solid.",
    "Neutron stars are among the densest objects in the universe.",
    "The human brain contains billions of neurons.",
    "Antarctica is the largest desert on Earth.",
    "Some fungi can connect plant roots through underground networks.",
    "Saturn's average density is lower than that of water.",
    "DNA stores biological information using four chemical bases."
  ];

  let previous = -1;

  document.getElementById("discover-btn").onclick = () => {
    let next;

    do {
      next = Math.floor(Math.random() * facts.length);
    } while (next === previous);

    previous = next;

    const text = document.getElementById("discovery-text");
    text.style.opacity = "0";

    setTimeout(() => {
      text.textContent = facts[next];
      text.style.opacity = "1";
    }, 200);
  };

  document.getElementById("discovery-text").style.transition =
    "opacity .2s";
})();
