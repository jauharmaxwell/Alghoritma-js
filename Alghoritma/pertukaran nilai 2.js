const prompt = require("prompt-sync")();

let t1 = Number(prompt("Tanggal awal: "));
let b1 = Number(prompt("Bulan awal: "));
let y1 = Number(prompt("Tahun awal: "));

let t2 = Number(prompt("Tanggal akhir: "));
let b2 = Number(prompt("Bulan akhir: "));
let y2 = Number(prompt("Tahun akhir: "));

let jumlahHari1 = t1 + (b1 * 30) + (y1 * 365);
let jumlahHari2 = t2 + (b2 * 30) + (y2 * 365);

let beda;

if (jumlahHari1 > jumlahHari2) {
    beda = jumlahHari1 - jumlahHari2;
} else {
    beda = jumlahHari2 - jumlahHari1;
}

let th = Math.floor(beda / 365);
let sisa = beda % 365;

let bl = Math.floor(sisa / 30);
let hr = sisa % 30;

console.log("Selisih kedua tanggal:");
console.log("Tahun = " + th);
console.log("Bulan = " + bl);
console.log("Hari = " + hr);