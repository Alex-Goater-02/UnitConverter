const inputEl = document.getElementById("input")
const convertBtn = document.getElementById("convert-btn")
const lengthEl = document.getElementById("length-el")
const volumeEl = document.getElementById("volume-el")
const massEl = document.getElementById("mass-el")
const distanceEl = document.getElementById("distance-el")

const meterToFeet = 3.281
const literToGallon = 0.264
const kiloToPound = 2.204
const kmToMiles = 0.621

convertBtn.addEventListener("click", function () {
   const baseValue = parseFloat(inputEl.value)

   lengthEl.textContent = `${baseValue} meters = ${(baseValue * meterToFeet).toFixed(3)} feet |  ${baseValue} feet = ${(baseValue / meterToFeet).toFixed(3)} meters`
   volumeEl.textContent = `${baseValue} liters = ${(baseValue * literToGallon).toFixed(3)} gallons | ${baseValue} gallons = ${(baseValue / literToGallon).toFixed(3)} liters`
   massEl.textContent = `${baseValue} kilos = ${(baseValue * kiloToPound).toFixed(3)} pounds | ${baseValue} pounds = ${(baseValue / kiloToPound).toFixed(3)} kilos`
   distanceEl.textContent = `${baseValue} kilometers = ${(baseValue * kmToMiles).toFixed(3)} miles | ${baseValue} miles = ${(baseValue / kmToMiles).toFixed(3)} kilometers`;
})