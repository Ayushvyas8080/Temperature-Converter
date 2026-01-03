const form = document.getElementById('box');
const numberInput = document.getElementById('number');
const toFahrenheit = document.getElementById('toFahrenheit');
const toCelsius = document.getElementById('toCelsius');
const result = document.getElementById('result');

form.addEventListener('submit', function (event) {
  event.preventDefault();

  const value = Number(numberInput.value);

  if (numberInput.value === '') {
    result.textContent = 'Enter a temperature';
    return;
  }

  if (toFahrenheit.checked) {
    const temp = value * (9 / 5) + 32;
    result.textContent = temp.toFixed(1) + ' °F';
  } else if (toCelsius.checked) {
    const temp = (value - 32) * (5 / 9);
    result.textContent = temp.toFixed(1) + ' °C';
  } else {
    result.textContent = 'Select a conversion type';
  }
});
