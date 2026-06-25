const prompt = require("prompt-sync")();

const tinggi = Number(prompt("Masukkan tinggi badan (cm): "));
const beratIdeal = (tinggi - 100) * 0.9;

console.log("Berat badan ideal =", beratIdeal.toFixed(1), "kg");