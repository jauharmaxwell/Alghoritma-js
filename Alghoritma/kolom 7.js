const prompt = require("prompt-sync")();

let jumlahUang = Number(prompt("Masukkan uang: "));

let seribu = Math.floor(jumlahUang / 1000);
jumlahUang %= 1000;

let limaRatus = Math.floor(jumlahUang / 500);
jumlahUang %= 500;

let seratus = Math.floor(jumlahUang / 100);
jumlahUang %= 100;

let limaPuluh = Math.floor(jumlahUang / 50);
jumlahUang %= 50;

let duaLima = Math.floor(jumlahUang / 25);

console.log("Jumlah pecahan:");
console.log("1000 =", seribu);
console.log("500  =", limaRatus);
console.log("100  =", seratus);
console.log("50   =", limaPuluh);
console.log("25   =", duaLima);