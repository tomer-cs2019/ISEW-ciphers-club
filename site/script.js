// The range of shifts the form accepts
var MIN_SHIFT = 1;
var MAX_SHIFT = 25;

// The title of the home page, startHome reads it from the page
var titleText = "";

// ---- Cipher functions: text in, text out. They never touch the page ----

// Moves every letter of the text by shift places in the alphabet, a negative shift moves back
// The case of a letter is kept, and anything that is not a letter is copied as it is
function caesarShift(text, shift) {
    var lower = "abcdefghijklmnopqrstuvwxyz";
    var upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var result = "";
    // 26 places are a full circle, so any shift is the same as one from 0 to 25
    var places = shift % 26;
    if (places < 0) {
        places += 26;
    }
    for (var i = 0; i < text.length; i++) {
        var letter = text.charAt(i);
        // % 26 goes from Z back to A
        if (lower.indexOf(letter) != -1) {
            result += lower.charAt((lower.indexOf(letter) + places) % 26);
        }
        else if (upper.indexOf(letter) != -1) {
            result += upper.charAt((upper.indexOf(letter) + places) % 26);
        }
        else {
            result += letter;
        }
    }
    return result;
}

// ---- Generic functions: they pick the cipher function by its name ----

// Encrypts the text with the chosen cipher
function encode(cipher, text, key) {
    if (cipher == "caesar") {
        return caesarShift(text, key);
    }
    console.log("encode: unknown cipher " + cipher);
    return text;
}

// Decrypts the text with the chosen cipher
function decode(cipher, text, key) {
    if (cipher == "caesar") {
        return caesarShift(text, -key);
    }
    console.log("decode: unknown cipher " + cipher);
    return text;
}

// ---- Page functions, Home ----

// Returns the shift in the field as a number, or -1 when it is not a whole number in the range
function readShift() {
    var shiftText = document.getElementById("shift").value;
    if (shiftText == "") {
        return -1;
    }
    // parseInt would turn 2.5 into 2, so anything that is not a digit is refused first
    for (var i = 0; i < shiftText.length; i++) {
        if ("0123456789".indexOf(shiftText.charAt(i)) == -1) {
            return -1;
        }
    }
    var shift = parseInt(shiftText);
    if (shift < MIN_SHIFT || shift > MAX_SHIFT) {
        return -1;
    }
    return shift;
}

// Writes the shifted alphabet into the bottom row of the strip, for the shift that is now in the field
function showAlphabet() {
    var shift = readShift();
    // for a wrong shift, or an empty field while typing, the row stays as it was
    if (shift != -1) {
        var alphabet = encode("caesar", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", shift);
        var cells = document.getElementById("cipher-row").children;
        for (var i = 0; i < alphabet.length; i++) {
            // + 1 because the first cell of the row is its label
            cells[i + 1].innerText = alphabet.charAt(i);
        }
    }
}

// Checks the two fields, then writes the result or an error under the form
// direction is "encrypt" or "decrypt". The class of the result line decides how it looks
function showResult(direction) {
    var message = document.getElementById("message").value;
    var shift = readShift();
    var result = document.getElementById("result");
    if (message.trim() == "") {
        result.className = "error";
        result.innerText = "Write a message first.";
    }
    else if (shift == -1) {
        result.className = "error";
        result.innerText = "The shift must be a number from 1 to 25.";
    }
    else if (direction == "encrypt") {
        result.className = "encrypted";
        result.innerText = encode("caesar", message, shift);
    }
    else {
        result.className = "plain";
        result.innerText = decode("caesar", message, shift);
    }
}

// The Encrypt button
function encryptMessage() {
    showResult("encrypt");
}

// The Decrypt button
function decryptMessage() {
    showResult("decrypt");
}

// Runs when the home page opens: draws the alphabet, encrypts the title and starts its animation
function startHome() {
    var title = document.getElementById("title-line");
    showAlphabet();
    titleText = title.innerText;
    title.innerText = encode("caesar", titleText, 3);
    // setTimeout runs a function once, after the given number of milliseconds
    setTimeout(decryptTitle, 500);
}

// One step of the title animation: shifts the title back by one place, until it is the kept text again
function decryptTitle() {
    var title = document.getElementById("title-line");
    title.innerText = decode("caesar", title.innerText, 1);
    if (title.innerText != titleText) {
        setTimeout(decryptTitle, 120);
    }
}

// ---- Page function, About ----

// Decrypts the two contact details and turns them into links that work
function decodeDetails() {
    var shift = parseInt(document.getElementById("details-shift").innerText);
    var email = document.getElementById("email");
    var github = document.getElementById("github");
    var button = document.getElementById("decode-button");
    email.innerText = decode("caesar", email.innerText, shift);
    email.href = "mailto:" + email.innerText;
    email.className = "plain";
    github.innerText = decode("caesar", github.innerText, shift);
    github.href = github.innerText;
    github.className = "plain";
    // a second press would shift the details again
    button.value = "Decoded";
    button.disabled = true;
}
