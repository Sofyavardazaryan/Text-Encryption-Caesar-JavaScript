function caesar(text, shift) {
  const alphabet = "abcdefghijklmnopqrstuvwxyz";
  let result = "";

  for (let char of text) {
    let index = alphabet.indexOf(char);

    if (index !== -1) {
      let newIndex = (index + shift) % 26;
      if (newIndex < 0) {
        newIndex += 26;
      }
      result += alphabet[newIndex];
    } else {
      result += char;
    }
  }
  return result;
}

let text = "Sofya Vardazaryan";
let encrypted = caesar(text, 5);
console.log(encrypted);
let decrypted = caesar(encrypted, -5);
console.log(decrypted);
