(function () {
  "use strict";

  const cowboy = document.getElementById("cowboy");
  const speech = document.getElementById("speech");

  const MIN_OS = 2;
  const MAX_OS = 30;

  // Random integer in [min, max] inclusive.
  function randInt(min, max) {
    return min + Math.floor(Math.random() * (max - min + 1));
  }

  // "howdy hoo" with a random number of trailing o's (between MIN_OS and MAX_OS).
  function howdyText() {
    const count = randInt(MIN_OS, MAX_OS);
    return "howdy h" + "o".repeat(count);
  }

  // The Web3 Summit "about" page, retold in short cowboy speak.
  const PHRASES = [
    "this ain't no conference, pardner.",
    "it's a workshop fer the next internet.",
    "saddle up — berlin, june 18-19, 2026.",
    "we ride at the funkhaus, partner.",
    "privacy 'n freedom, not control.",
    "the net oughta serve folks, not fleece 'em.",
    "no need to fit a category 'round here.",
    "builders 'n curious varmints all welcome.",
    "them big platforms rustled yer attention.",
    "grab the reins on yer own systems.",
    "decentralize it — no boss in the saddle.",
    "berlin's got grit: hackers 'n free thinkin'.",
    "we ride agin surveillance, partner.",
    "yer agency is yourn — don't fence it in.",
    "part o' berlin blockchain week, y'all.",
    "let's wrangle up a better internet.",
  ];

  // Roughly 1 in 4 hollers is a plain "howdy hoo".
  const HOWDY_CHANCE = 0.25;

  let lastLine = "";

  // Pick the next thing to say: usually a cowboy-speak phrase, but every now
  // and then a random "howdy hoo". Avoids repeating the same line twice running.
  function nextLine() {
    if (Math.random() < HOWDY_CHANCE) return howdyText();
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

  // On startup the cowboy hollers his opening line in his finest drawl:
  // "tickle me" in proper cowboy speak.
  speech.textContent = buildBubble("c'mon an' tickle me, pardner!");
  speech.classList.add("show");
})();
