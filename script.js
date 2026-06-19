(function () {
  "use strict";

  const cowboy = document.getElementById("cowboy");
  const speech = document.getElementById("speech");

  const MIN_ES = 2;
  const MAX_ES = 30;

  // Random integer in [min, max] inclusive.
  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  // "neigh" with a random number of e's (between MIN_ES and MAX_ES).
  function neighText() {
    const count = randInt(MIN_ES, MAX_ES);
    return "n" + "e".repeat(count) + "igh";
  }

  // The Web3 Summit "about" page, retold in short horse speak.
  const PHRASES = [
    "*neighs* this ain't no conference, foal.",
    "it's a stable fer buildin' the next internet.",
    "gallop to berlin, june 18-19, 2026.",
    "we trot at the funkhaus, friend.",
    "privacy 'n freedom — toss the bridle.",
    "the net oughta share the hay, not hoard it.",
    "no need to fit a stall 'round here.",
    "builders 'n curious colts all welcome.",
    "them big platforms been munchin' yer hay.",
    "throw the reins off yer own systems.",
    "decentralize it — no rider in the saddle.",
    "berlin's got grit: hackers 'n wild manes.",
    "*snorts* we buck agin surveillance.",
    "yer agency is yourn — don't corral it.",
    "part o' berlin blockchain week, *whinny*.",
    "let's gallop toward a better internet.",
  ];

  // Roughly 1 in 4 hollers is a plain "neigh".
  const NEIGH_CHANCE = 0.25;

  let lastLine = "";

  // Pick the next thing to say: usually a cowboy-speak phrase, but every now
  // and then a random "howdy hoo". Avoids repeating the same line twice running.
  function nextLine() {
    if (Math.random() < NEIGH_CHANCE) return neighText();
    let phrase;
    do {
      phrase = PHRASES[randInt(0, PHRASES.length - 1)];
    } while (phrase === lastLine && PHRASES.length > 1);
    lastLine = phrase;
    return phrase;
  }

  // Build a cowsay-style speech bubble whose border hugs the text, with a
  // tail pointing down toward the cowboy below it.
  function buildBubble(text) {
    const bar = text.length + 2;
    const top = " " + "_".repeat(bar);
    const mid = "< " + text + " >";
    const bot = " " + "-".repeat(bar);
    const tail = "      \\\n       \\";
    return top + "\n" + mid + "\n" + bot + "\n" + tail;
  }

  // Move the cowboy to a random spot, keeping it fully on screen. Because the
  // element is centered with translate(-50%, -50%), left/top refer to its center.
  function moveCowboy() {
    const rect = cowboy.getBoundingClientRect();
    const halfW = rect.width / 2 + 12;
    const halfH = rect.height / 2 + 12;
    const minX = halfW;
    const minY = halfH;
    const maxX = Math.max(minX, window.innerWidth - halfW);
    const maxY = Math.max(minY, window.innerHeight - halfH);

    const x = minX + Math.random() * (maxX - minX);
    const y = minY + Math.random() * (maxY - minY);

    cowboy.style.left = x + "px";
    cowboy.style.top = y + "px";
  }

  function greet() {
    speech.textContent = buildBubble(nextLine());
    speech.classList.add("show");
    moveCowboy();
  }

  cowboy.addEventListener("click", greet);

  // Keyboard support since the cowboy is a button.
  cowboy.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      greet();
    }
  });

  // Keep the cowboy on screen if the window is resized after it has roamed.
  window.addEventListener("resize", function () {
    if (cowboy.style.left) moveCowboy();
  });

  // On startup the horse whinnies his opening line:
  // "tickle me" in proper horse speak.
  speech.textContent = buildBubble("*neighs* c'mon an' tickle me, foal!");
  speech.classList.add("show");
})();
