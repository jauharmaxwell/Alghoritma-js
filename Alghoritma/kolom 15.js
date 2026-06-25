const prompt = require("prompt-sync")();

let angka = Number(prompt("Masukkan bilangan: "));

if (angka > 0) {
    console.log("Bilangan positif");
} else if (angka < 0) {
    console.log("Bilangan negatif");
} else if (angka === 0) {
    console.log("Bilangan nol");
} else {
    console.log("Input tidak valid");
}