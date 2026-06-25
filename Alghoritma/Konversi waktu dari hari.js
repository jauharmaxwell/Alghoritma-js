const prompt = require("prompt-sync")();

let jumlahHari = Number(prompt("Masukkan jumlah hari: "));

let jumlahMinggu = jumlahHari / 7;
let jumlahBulan = jumlahHari / 30;
let jumlahTahun = jumlahHari / 365;

console.log("===== HASIL KONVERSI =====");
console.log("Minggu :", jumlahMinggu.toFixed(2));
console.log("Bulan  :", jumlahBulan.toFixed(2));
console.log("Tahun  :", jumlahTahun.toFixed(2));