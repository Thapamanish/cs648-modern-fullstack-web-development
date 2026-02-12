"use strict";

/* -----------------------------
   Step 1
   Create a string array (5 fav movies). Display 2nd movie.
-------------------------------- */
console.log("Step 1");
const favMovies1 = [
  "Interstellar",
  "Spirited Away",
  "The Dark Knight",
  "Arrival",
  "Parasite",
];
console.log("Second movie:", favMovies1[1]);
console.log("");

/* -----------------------------
   Step 2
   Declare movies using function constructor with length 5.
   Assign movies to indices 0-4. Display 1st movie.
-------------------------------- */
console.log("Step 2");
const movies2 = new Array(5);
movies2[0] = "Interstellar";
movies2[1] = "Spirited Away";
movies2[2] = "The Dark Knight";
movies2[3] = "Arrival";
movies2[4] = "Parasite";
console.log("First movie:", movies2[0]);
console.log("");

/* -----------------------------
   Step 3
   Copy step 2. Add a new movie into 3rd position.
   Display length (should be 6).
   3rd position = index 2.
-------------------------------- */
console.log("Step 3");
const movies3 = new Array(5);
movies3[0] = "Interstellar";
movies3[1] = "Spirited Away";
movies3[2] = "The Dark Knight";
movies3[3] = "Arrival";
movies3[4] = "Parasite";

movies3.splice(2, 0, "Inception"); // insert at index 2
console.log("Length:", movies3.length);
console.log("");

/* -----------------------------
   Step 4
   Literal notation, 5 movies.
   Use delete to remove the first movie.
   Display contents (note delete leaves a hole).
-------------------------------- */
console.log("Step 4");
const movies4 = [
  "Interstellar",
  "Spirited Away",
  "The Dark Knight",
  "Arrival",
  "Parasite",
];
delete movies4[0];
console.log(movies4);
console.log("");

/* -----------------------------
   Step 5
   Literal notation, 7 movies.
   Use for/in to iterate and display each movie.
-------------------------------- */
console.log("Step 5");
const movies5 = [
  "Interstellar",
  "Spirited Away",
  "The Dark Knight",
  "Arrival",
  "Parasite",
  "Inception",
  "The Matrix",
];

for (const idx in movies5) {
  console.log(movies5[idx]);
}
console.log("");

/* -----------------------------
   Step 6
   Copy step 5. Use for/of to iterate and display.
-------------------------------- */
console.log("Step 6");
for (const movie of movies5) {
  console.log(movie);
}
console.log("");

/* -----------------------------
   Step 7
   Copy step 5. Using for/of, display in sorted view.
-------------------------------- */
console.log("Step 7");
const sortedMovies7 = [...movies5].sort();
for (const movie of sortedMovies7) {
  console.log(movie);
}
console.log("");

/* -----------------------------
   Step 8
   Copy step 5. Create leastFavMovies (3).
   Display both arrays formatted exactly with spacing.
-------------------------------- */
console.log("Step 8");
const leastFavMovies = ["Movie 43", "Cats (2019)", "The Last Airbender"];

console.log("Movies I like:\n");
for (const movie of movies5) {
  console.log(movie);
}
console.log("\nMovies I regret watching:\n");
for (const movie of leastFavMovies) {
  console.log(movie);
}
console.log("");

/* -----------------------------
   Step 9
   Copy step 8. concat() into movies.
   Display list in reverse sorted.
-------------------------------- */
console.log("Step 9");
const movies9 = movies5.concat(leastFavMovies);
const reverseSorted9 = [...movies9].sort().reverse();
for (const movie of reverseSorted9) {
  console.log(movie);
}
console.log("");

/* -----------------------------
   Step 10
   Copy step 9. Return just last item and display.
   Use an array function (slice).
-------------------------------- */
console.log("Step 10");
const lastItem10 = movies9.slice(-1)[0];
console.log("Last item:", lastItem10);
console.log("");

/* -----------------------------
   Step 11
   Copy step 10. Remove previous method.
   Use a method to return first item and display (shift).
   (Use a copy so we don't mutate original movies9.)
-------------------------------- */
console.log("Step 11");
const movies11 = [...movies9];
const firstItem11 = movies11.shift();
console.log("First item:", firstItem11);
console.log("");

/* -----------------------------
   Step 12
   Programmatically retrieve movies you do not like and return indices.
   Then using those indices, programmatically add movies you do like.
-------------------------------- */
console.log("Step 12");
let movies12 = [...movies5, ...leastFavMovies];

// find indices of disliked movies (anything in leastFavMovies)
const dislikedIndices = movies12
  .map((m, i) => (leastFavMovies.includes(m) ? i : -1))
  .filter((i) => i !== -1);

console.log("Disliked indices:", dislikedIndices);

// replace those indices with movies you like
const replacements = [
  "Blade Runner 2049",
  "Whiplash",
  "Spider-Man: Into the Spider-Verse",
];
dislikedIndices.forEach((idx, j) => {
  movies12[idx] = replacements[j] ?? "A Movie I Actually Like";
});

console.log("Updated movies:", movies12);
console.log("");

/* -----------------------------
   Step 13
   Multi-dimensional array: [movieName, ranking]
   Use filter() to filter out only the movie names by primitive data type.
   Then display only the names.
-------------------------------- */
console.log("Step 13");
const movies13 = [
  ["Interstellar", 1],
  ["Spirited Away", 2],
  ["The Dark Knight", 3],
  ["Arrival", 4],
  ["Parasite", 5],
];

// flatten then filter strings by primitive type, then print
const movieNames13 = movies13.flat().filter((v) => typeof v === "string");
console.log(movieNames13);
console.log("");

/* -----------------------------
   Step 14
   employees array. Anonymous function showEmployee(param).
   Display exactly:
   Employees:
   ZAK
   JESSICA
   ...
-------------------------------- */
console.log("Step 14");
const employees = ["Zak", "Jessica", "Mark", "Fred", "Sally"];

const showEmployee = function (arr) {
  console.log("Employees:\n");
  for (const name of arr) {
    console.log(String(name).toUpperCase());
  }
};

showEmployee(employees);
console.log("");

/* -----------------------------
   Step 15
   Filter false, null, 0, and blank values from an array.
-------------------------------- */
console.log("Step 15");
function filterValues(arr) {
  return arr.filter((v) => v !== false && v !== null && v !== 0 && v !== "");
}

console.log(filterValues([58, "", "abcd", true, null, false, 0]));
console.log("");

/* -----------------------------
   Step 16
   Get a random item from an array.
-------------------------------- */
console.log("Step 16");
function getRandomItem(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  const idx = Math.floor(Math.random() * arr.length);
  return arr[idx];
}

const nums16 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
console.log("Random item:", getRandomItem(nums16));
console.log("");

/* -----------------------------
   Step 17
   Get the largest number from a numeric array.
-------------------------------- */
console.log("Step 17");
function getLargestNumber(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return undefined;
  // keep only finite numbers
  const nums = arr.filter((n) => typeof n === "number" && Number.isFinite(n));
  if (nums.length === 0) return undefined;
  return Math.max(...nums);
}

console.log("Largest:", getLargestNumber([10, 4, 99, 2, 100, 50]));
console.log("");
