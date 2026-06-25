const prompt = require("prompt-sync")();

let nomor = Number(prompt("Masukkan nomor bulan 1-12: "));

if (nomor == 1) {
    console.log("Januari");
} else if (nomor == 2) {
    console.log("Februari");
} else if (nomor == 3) {
    console.log("Maret");
} else if (nomor == 4) {
    console.log("April");
} else if (nomor == 5) {
    console.log("Mei");
} else if (nomor == 6) {
    console.log("Juni");
} else if (nomor == 7) {
    console.log("Juli");
} else if (nomor == 8) {
    console.log("Agustus");
} else if (nomor == 9) {
    console.log("September");
} else if (nomor == 10) {
    console.log("Oktober");
} else if (nomor == 11) {
    console.log("November");
} else if (nomor == 12) {
    console.log("Desember");
} else {
    console.log("Nomor bulan tidak valid");
}