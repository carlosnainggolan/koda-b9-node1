import moment from "moment"

export const dateConversion = async (rl) => {

  try {
    const input = await rl.question("Masukkan data waktu (Format data waktu: (DD-MM-YYYY) : ")
    
    if (moment(input, ['DD-MM-YYYY'], true).isValid()) {
      const newDate = moment(input, ["DD-MM-YYYY"])
      const result = moment(newDate).format('DD/MM/YYYY')
      console.log(result)
    } else {
      throw new Error ("Tanggal invalid")
    }
  } catch (error) {
    console.log(error.message)
  } finally {
    rl.close()
  }
} 