const inputEl = document.getElementById('input-el')
const cvrtBtn = document.getElementById('cvrt-btn')
let lengthEl = document.getElementById('length-el')
let volumeEl = document.getElementById('volume-el')
let massEl = document.getElementById('mass-el')


cvrtBtn.addEventListener('click', function(){
    length(inputEl.value)
    volume(inputEl.value)
    mass(inputEl.value)
})

function length(parameter){
    let feetValue = parameter*3.281
    let meterValue = parameter/3.281
    lengthEl.innerText = `${parameter} meter = ${feetValue.toFixed(3)} feet | ${parameter} feet = ${meterValue.toFixed(3)} meters`
}

function volume(parameter){
    let litreValue = parameter*3.78541
    let gallonValue = parameter/3.78541
    volumeEl.innerText = `${parameter} litre = ${gallonValue.toFixed(3)} gallons | ${parameter} gallons = ${litreValue.toFixed(3)} litre`
} 

function mass(parameter){
    let poundValue = parameter*2.20462
    let kiloValue = parameter/2.20462
    massEl.innerText = `${parameter} kilograms = ${poundValue.toFixed(3)} pounds | ${parameter} pounds = ${kiloValue.toFixed(3)} kilograms`
}
