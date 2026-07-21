export const dateConversionManual = async (rl) => {
  try {
    const input = await rl.question("Masukkan input tanggal : ")

    if (input.indexOf('-') === -1) {
      throw new Error ('Format salah')
      
    } else {
      const date = input.split("-").reverse().join("-")

      let day = new Date(date).getDate()
      let month = new Date(date).getMonth() + 1
      let year = new Date(date).getFullYear()

      if (day < 10) {
        day = `0${day}`
      } 
      if (month < 10) {
        month = `0${month}`
      }
      let format = `${day}/${month}/${year}`
      console.log(`Hasil konversi: ${format}`)
    }
    return
  } catch (error) {
    console.log(error.message)
  } finally {
    rl.close()
  }
}