import { createInterface } from "node:readline/promises"
import { dateConversion } from "./src/minitask1.js";
import { dateConversionManual } from "./src/minitask2.js";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout
});

const main = async (rl) => {
  console.log(`1. Moment
2. Manual
`)
  const choiceMenu = await rl.question('Pilihan menu : ')
  if (choiceMenu == 1) {
    await dateConversion(rl)
  } else if (choiceMenu == 2) {
    await dateConversionManual(rl)
  } else {
    console.log("Input invalid")
    await main(rl)
  }
} 

main(rl)

//Penggunaan Eslint

/**
 * 1. @stylistic/keyword-spacing": "warn"
 * Kegunaan : memastikan spasi-spasi yang ada di sekitar "if, else, catch atau finally" konsisten
 * Contoh benar: 
 * if (moment(input, ['DD-MM-YYYY'], true).isValid()) 
 * Contoh salah:
 * if(moment(input, ['DD-MM-YYYY'], true).isValid()) 
 * 
 * 2. "no-var": "error"
 * Kegunaan : agar tidak ada penggunaan var pada kode
 * Contoh benar:
 * const choiceMenu = await rl.question('Pilihan menu : ');
 * Contoh salah:
 * var choiceMenu = await rl.question('Pilihan menu : ');
 * 
 * 3. "no-cond-assign": "error"
 * Kegunaan : mencegah adanya assign sesuatu dalam pengkondisian if
 * Contoh benar:
 * if (choiceMenu = 1)
 * Contoh salah:
 * if (choiceMenu === 1)
 * 
 * 4. "no-const-assign": "error"
 * Kegunaan : agar tidak terjadi perubahan nilai pada variabel const yang sudah di declare
 * Contoh benar:
 * 
 * Contoh salah:
 * const day = new Date(date).getDate();
 * if (day < 10) {
 * day = `0${day}`; // ERROR! const tidak boleh diisi ulang
 * }
 * Contoh benar:
 * let day = new Date(date).getDate();
 * if (day < 10) {
 * day = `0${day}`; // ERROR! const tidak boleh diisi ulang
 * }
 * 
 * 5. "indent": ["error", 2]
 * Kegunaan : mengatur spasi indent menjadi 2 spasi
 * Contoh benar:
 * const main = async (rl) => {
 * console.log(`1. Manual...`);
 * const choiceMenu = await rl.question('Pilihan menu : ');
 * if (choiceMenu == 1) {
 *   dateConversion(rl); // Tepat 2 spasi dari batas 'if'
 * }};
 * Contoh salah:
 * const main = async (rl) => {
 * console.log(`1. Manual...`)
 * const choiceMenu = await rl.question('Pilihan menu : ')
 * if (choiceMenu == 1) {
 *     dateConversion(rl) // Menggunakan inden acak / tidak konsisten 2 spasi
 * 
 * 6. "no-useless-catch": "warn"
 * Kegunaan : peringatan jika blok catch tidak menangkap error
 * Contoh salah:
 * 
 * Contoh benar:
 *  try {
 *    const input = await rl.question("Masukkan input tanggal : ")

      if (input.indexOf('-') === -1) {
      throw new Error ('Format salah')
 * } catch (error) {
 *    console.log(error.message)
 * Contoh salah:
 * try {
 *    const input = await rl.question("Masukkan input tanggal : ")

      if (input.indexOf('-') === -1) {
      throw new Error ('Format salah')
 * } catch (error) {
 * }
 */