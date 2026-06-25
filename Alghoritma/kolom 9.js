const prompt = require("prompt-sync")();

let panjang = Number(prompt("Masukkan panjang (meter): "));

let inci = panjang / 0.0254;
let kaki = panjang / 0.3048;
let yd = panjang / 0.9144;

console.log("Inci :", inci.toFixed(2));
console.log("Kaki :", kaki.toFixed(2));
console.log("Yard :", yd.toFixed(2));