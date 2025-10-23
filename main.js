const grados = parseFloat(prompt("Ingresa la temperatura en grados celsius"));

const fahrenheitResult = document.getElementById("fahrenheit-result");
const kelvinResult = document.getElementById("kelvin-result");

let fahrenheit = (grados * 9) / 5 + 32;
let kelvin = grados + 273.15;

console.log(`Grados Fahrenheit: ${fahrenheit}`);
console.log(`Grados Kelvin: ${kelvin}`);

fahrenheitResult.innerHTML = `
  <p>Grados Fahrenheit: ${fahrenheit}</p>
`;

kelvinResult.innerHTML = `
  <p>Grados Kelvin: ${kelvin}</p>
`;
