// Game state
let points = 0;
let points_per_sec = 0;
let points_per_click = 1;
let gen1Cost = 10;
let gen1Owned = 0;

// Format numbers: switches to 1.23e6 at 1,000,000
function formatNumber(num) {
  if (!isFinite(num)) return "Infinity";
  if (num >= 1e6) {
    return num.toExponential(2).replace("+", "");
  }
  return Math.floor(num);
}

// Main click button
clickBtn.onclick = function() {
  points += points_per_click;
  document.getElementById("scoreCtn").innerText = formatNumber(points);
  clickBtn.blur();
};

// Game loop: 20 ticks per second
setInterval(function() {
  points += points_per_sec / 20;
  document.getElementById("scoreCtn").innerText = formatNumber(points);
}, 50);

// Points Generator 1
gen1Btn.onclick = function() {
  if (points >= gen1Cost) {
    points -= gen1Cost;
    gen1Owned += 1;

    if (points_per_sec === 0) {
      points_per_sec = 2;
    } else {
      points_per_sec **= 1.10;
    }

    gen1Cost = Math.ceil(gen1Cost * 1.05);

    document.getElementById("scoreCtn").innerText = formatNumber(points);
    document.getElementById("gen1Cost").innerText = formatNumber(gen1Cost);
    document.getElementById("gen1Owned").innerText = gen1Owned;
  }
};