"use strict";

var coinFlip;

do {
  coinFlip = Math.floor(Math.random() * 2); // 0 or 1

  if (coinFlip === 0) {
    document.write("Heads<br>");
  } else {
    document.write("Tails<br>");
  }
} while (coinFlip !== 1);
