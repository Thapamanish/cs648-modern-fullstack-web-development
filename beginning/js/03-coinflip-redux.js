"use strict";

var coinFlip;

for (var i = 0; i < 10; i++) {
  coinFlip = Math.floor(Math.random() * 2); // 0 or 1

  if (coinFlip === 0) {
    document.write("Heads<br>");
  } else {
    document.write("Tails<br>");
  }
}
