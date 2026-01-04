import { dataLetters, translate, recognise } from "./translator.js";

document.addEventListener("DOMContentLoaded", async () => {
  const response = await fetch("./assets/letters.json");
  const data = await response.json();
 dataLetters(data);


const $input = document.getElementById('inputText');
const $output = document.getElementById('outputText');
const $translate = document.getElementById('translateButton');
const $status = document.getElementById('status');

$translate.addEventListener('click', () => {
const result = translate($input.value);

  if (recognise($input.value) === "morse") {
    $status.textContent = "from morse code to text";
  } else if (recognise($input.value) === "text") {
    $status.textContent = "from text to morse code";
  }
        $output.value = result;
        $input.value = '';
    
});
  document.addEventListener("keydown", (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      $translate.click();
    }
  });
});
