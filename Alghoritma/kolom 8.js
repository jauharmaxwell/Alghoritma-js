const prompt = require("prompt-sync")();

let panjang = Number(prompt("Masukkan panjang (cm): "));

let kilometer = Math.floor(panjang / 100000);
panjang %= 100000;

let meter = Math.floor(panjang / 100);
panjang %= 100;

console.log("Hasil");
console.log("Kilometer :", kilometer);
console.log("Meter     :", meter);
console.log("Centimeter:", panjang);