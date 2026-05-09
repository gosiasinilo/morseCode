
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

  // Support two formats:
  // 1. Space between letters, " / " for word break: "... --- ... / ... --- ..."
  // 2. Slash between letters, "//" for word break: ".../---/...//.../---/..."
  const words = morse.trim().split(/ \/ |\/\//);

  return words.map(word => {
    return word.split(/[\s\/]+/).filter(Boolean).map(code => {
      return reverseLetters[code] || '?';
    }).join('');
  }).join(' ');
}

export { dataLetters, recognise, textToMorse, morseToText, translate };
