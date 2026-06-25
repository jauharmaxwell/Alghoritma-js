const prompt = require("prompt-sync")();

let nomor = Number(prompt("Masukkan angka: "));

if (nomor == 1) {
    console.log("satu");
} else if (nomor == 2) {
    console.log("dua");
} else if (nomor == 3) {
    console.log("tiga");
} else if (nomor == 4) {
    console.log("empat");
} else {
    console.log("Input tidak valid");
}