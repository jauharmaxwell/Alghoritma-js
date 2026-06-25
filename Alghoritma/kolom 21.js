const prompt = require("prompt-sync")();

let h = Number(prompt("Masukkan jam: "));
let m = Number(prompt("Masukkan menit: "));
let s = Number(prompt("Masukkan detik: "));

s = s + 1;

if (s == 60) {
    s = 0;
    m = m + 1;
}

if (m == 60) {
    m = 0;
    h = h + 1;
}

if (h == 24) {
    h = 0;
}

console.log("Waktu setelah 1 detik:");
console.log(h + ":" + m + ":" + s);