const prompt = require("prompt-sync")();

let tahun = Number(prompt("Masukkan tahun: "));

let kabisat = (tahun % 4 == 0 && tahun % 100 != 0) || tahun % 400 == 0;

if (kabisat) {
    console.log(tahun + " adalah tahun kabisat");
} else {
    console.log(tahun + " bukan tahun kabisat");
}