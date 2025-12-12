const { dataLetters,
  recognise,
  textToMorse,
  morseToText,
  translate } = require("./translator.js");
const letters = require ("./assets/letters.json");

beforeAll(() => {
  dataLetters(letters);
});

test("dummy test", () => {
  expect(true).toBe(true);
});

describe("recognise()", () => {
  test("recognised as morse", () => {
    expect(recognise("... --- ...")).toBe("morse");
  });

  test("recognised as text", () => {
    expect(recognise("text")).toBe("text");
  });  
});

describe("textToMorse()", () => {
  test("translate text to morse code - 1 letter", () => {
    expect(textToMorse("S")).toBe("...");
  });
});

describe("morseToText()", () => {
  test("translate morse code to text - 1 letter", () => {
    expect(morseToText("---")).toBe("O");
  });
});

describe("translate()", () => {
  test("translate text to morse code - word", () => {
    expect(translate("SOS")).toBe("... --- ...");
  });

  test("translate morse code to text  - word", () => {
    expect(translate("... --- ...")).toBe("SOS");
  });
});

describe("translate()", () => {
  test("translate text to morse code - sentence", () => {
    expect(translate("hi tHerE")).toBe(".... .. / - .... . .-. .");
  });

  test("translate morse code to text  - sentence", () => {
    expect(translate("- .... .- -. -.- / -.-- --- ..-")).toBe("THANK YOU");
  });

  test("translate - uppercase", () => {
    expect(textToMorse("soS")).toBe("... --- ...");
  });

    test("if wrong input(any) return the error message", () => {
    expect(translate("123")).toBe(
      "Wrong input! Please enter valid text or Morse code");
    });
      
});

describe("invalid input", () => {
  test("reject numbers", () => {
    expect(recognise("0123")).toBe("wrongInput");
  });

  test("reject symbols", () => {
    expect(recognise("!@#$")).toBe("wrongInput");
  });

  test("empty or whitespace rejected", () => {
    expect(recognise("   ")).toBe("wrongInput");
  });

  test("translate() returns error message", () => {
    expect(translate("123")).toBe(
      "Wrong input! Please enter valid text or Morse code");
  });

});
