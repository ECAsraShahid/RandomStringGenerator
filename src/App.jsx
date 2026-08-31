import { useState, useEffect, useCallback } from "react";

function App() {

  // Checkbox states
  const [uppercase, setUppercase] = useState(false);
  const [lowercase, setLowercase] = useState(true);
  const [numbers, setNumbers] = useState(false);
  const [symbols, setSymbols] = useState(false);

  // User-entered password length
  const [inputLength, setInputLength] = useState("");

  // Resulting generated password
  const [generatedPassword, setGeneratedPassword] = useState("");


  // Auto-generate password when options change
  useEffect(() => {
    setGeneratedPassword(randomString(inputLength));
  }, [uppercase, lowercase, numbers, symbols]);


  // Prevent all checkboxes from becoming unchecked
  useEffect(() => {
    const count = [uppercase, lowercase, numbers, symbols].filter(Boolean).length;

    if (count === 0) {
      alert("At least one checkbox must be selected");
      setLowercase(true);
    }
  }, [uppercase, lowercase, numbers, symbols]);


  // ---------------------------------------------------
  // FUNCTION: Generate random password based on settings
  // ---------------------------------------------------
const randomString = useCallback((length) => {
  let result = "";
  let pool = "";
  const UPPERCASE = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const LOWERCASE = "abcdefghijklmnopqrstuvwxyz";
  const NUMBERS = "0123456789";
  const SYMBOLS = "!@#$%^&*()_+=-{}[]<>?/|~";

  if (uppercase) pool += UPPERCASE;
  if (lowercase) pool += LOWERCASE;
  if (numbers) pool += NUMBERS;
  if (symbols) pool += SYMBOLS;

  for (let i = 0; i < length; i++) {
    let index = Math.floor(Math.random() * pool.length);
    result += pool[index];
  }

  return result;
}, [uppercase, lowercase, numbers, symbols]);
  // ---------------------------------------------------
  // When user clicks "Generate" button
  // ---------------------------------------------------
  function handleChange() {
    setGeneratedPassword(randomString(inputLength));
  }


  function handleCheckboxChange(name, checked) {

    switch (name) {
      case "uppercase": setUppercase(checked); break;
      case "lowercase": setLowercase(checked); break;
      case "numbers": setNumbers(checked); break;
      case "symbols": setSymbols(checked); break;
    }

  }

  // Input change for length field
  function handleLegth(event) {
    setInputLength(event.target.value);
  }

  // Validate length when input loses focus
  function handleBlur() {

    if (inputLength === "") return; // allow empty

    if (inputLength < 0) {
      setInputLength("");
      alert("Enter positive number in valid range");
    }

    // If value is 0 or in invalid range
    if (inputLength >= 0 && (inputLength < 5 || inputLength > 20)) {
      setInputLength(5); // auto correct
      alert("Enter the number between 5 and 20");
    }

  }

  return (
    <>
      <div className="min-h-screen bg-black flex flex-col justify-center items-center gap-6">

        <h1 className="text-neutral-600 text-lg font-semibold">Password Generator</h1>

        {/* Display generated password */}
        <div className="h-14 w-96 bg-neutral-900 text-gray-300 flex items-center justify-center">
          {generatedPassword}
        </div>

        {/* Options box */}
        <div className="h-80 w-96 bg-neutral-900 text-gray-300 p-8 flex flex-col gap-12">

          {/* Input for password length */}
          <div>
            <label className="flex gap-12 font-medium">
              Character's Length
              <input
                type="number"
                min="5"
                max="20"
                value={inputLength}
                className="border-solid border border-white focus:outline-none"
                onChange={handleLegth}
                onBlur={handleBlur}
              />
            </label>
          </div>

          {/* Checkbox options */}
          <div>
            <div className="accent-[#98FB98]">

              <label className="flex gap-4">
                <input type="checkbox" checked={uppercase}
                  onChange={(e) => handleCheckboxChange("uppercase", e.target.checked)} />
                Include Uppercase Letters
              </label>

              <label className="flex gap-4">
                <input type="checkbox" checked={lowercase}
                  onChange={(e) => handleCheckboxChange("lowercase", e.target.checked)} />
                Include Lowercase Letters
              </label>

              <label className="flex gap-4">
                <input type="checkbox" checked={numbers}
                  onChange={(e) => handleCheckboxChange("numbers", e.target.checked)} />
                Include Numbers
              </label>

              <label className="flex gap-4">
                <input type="checkbox" checked={symbols}
                  onChange={(e) => handleCheckboxChange("symbols", e.target.checked)} />
                Include Symbols
              </label>

            </div>
          </div>

          {/* Generate Button */}
          <button
            className="text-black w-full bg-[#98FB98] h-10 mt-auto"
            onClick={handleChange}
          >
            Generate →
          </button>

        </div>
      </div>
    </>
  );
}

export default App;
