const prompt = require("prompt-sync")();

let x = Number(prompt("Nilai x: "));
let y = Number(prompt("Nilai y: "));
let z = Number(prompt("Nilai z: "));

let bantu = x;
x = y;
y = z;
z = bantu;

console.log("Setelah pertukaran:");
console.log("x =", x);
console.log("y =", y);
console.log("z =", z);