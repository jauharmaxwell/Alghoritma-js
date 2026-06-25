const prompt = require("prompt-sync")();

let dtk = Number(prompt("Masukkan detik: "));

let mnt = dtk / 60;
let jm = mnt / 60;
let hr = jm / 24;

console.log("===== HASIL =====");
console.log("Detik :", dtk);
console.log("Menit :", mnt.toFixed(2));
console.log("Jam   :", jm.toFixed(2));
console.log("Hari  :", hr.toFixed(2));