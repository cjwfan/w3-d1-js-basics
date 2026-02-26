"use strict";

const firstName = "Mia";

let score = 0;

const isActive = true;

const tags = ["js", "week3"];

const user = {
  id: 1,
  favoriteColor: "blue",
};

const key = "favorite-color";

user[key] = "red";

console.log(user["favorite-color"]);

function add(a, b) {
  return a + b;
}

console.log(add(2, 3));

