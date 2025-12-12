
let letters = {};
function dataLetters(data) {
  letters = data;
}
function recognise(text) {
   
  const morseCharacters = /^[.\-\/\s]+$/;
  const textCharacters = /^[A-Za-z\s]+$/;
  if (!text.trim()) return 'wrongInput';
  if (morseCharacters.test(text.trim())) return 'morse';
  if (textCharacters.test(text.trim())) return 'text';
  return 'wrongInput';
  } 

function translate(text) {
    const language = recognise(text);

  if (language === 'morse') {

    return morseToText(text);
  } else  if (language === 'text') {
    return textToMorse(text);
  }
    else { return 'Wrong input! Please enter valid text or Morse code';  }
}

function textToMorse(text) {
   
  return text.toUpperCase().split('').map(char => {
    if (char === ' ') {
      return '/';
    }
    return letters[char] || ' ';
  }).join(' '); 
}

function morseToText(morse) {
  const reverseLetters = Object.fromEntries(
    Object.entries(letters).map(([key, value]) => [value, key])
  );
 
  return morse.split(' ').map(code => {
    if (code === '/') {
      return ' ';
    }
    return reverseLetters[code] || ' ';
  }).join('');
}

export { dataLetters, recognise, textToMorse, morseToText, translate };
