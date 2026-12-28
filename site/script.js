// ---- Cipher functions: text in, text out. They never touch the page ----

// Moves every letter of the text by shift places in the alphabet, a negative shift moves back
// The case of a letter is kept, and anything that is not a letter is copied as it is
function caesarShift(text, shift) {
    var lower = "abcdefghijklmnopqrstuvwxyz";
    var upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var result = "";
    for (var i = 0; i < text.length; i++) {
        var letter = text.charAt(i);
        // + 26 keeps the position positive when the shift is negative, % 26 goes from Z back to A
        if (lower.indexOf(letter) != -1) {
            result += lower.charAt((lower.indexOf(letter) + shift + 26) % 26);
        }
        else if (upper.indexOf(letter) != -1) {
            result += upper.charAt((upper.indexOf(letter) + shift + 26) % 26);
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
    return text;
}

// Decrypts the text with the chosen cipher
function decode(cipher, text, key) {
    if (cipher == "caesar") {
        return caesarShift(text, -key);
    }
    return text;
}

// ---- Page functions, Home ----

// Returns the shift in the field as a number, or 0 when it is not a whole number from 1 to 25
function readShift() {
    var shiftText = document.getElementById("shift").value;
    var shift = parseInt(shiftText);
    // parseInt turns 2.5 into 2, so a number that changed was not a whole number
    if (shift == shiftText && shift >= 1 && shift <= 25) {
        return shift;
    }
    return 0;
}

// Prepares a text for innerHTML, which would read the signs < and & as HTML code
function toHtmlText(text) {
    var result = "";
    for (var i = 0; i < text.length; i++) {
        var letter = text.charAt(i);
        if (letter == "<") {
            result += "&lt;";
        }
        else if (letter == "&") {
            result += "&amp;";
        }
        else {
            result += letter;
        }
    }
    return result;
}

// Redraws the bottom row of the alphabet strip for the shift that is now in the field
function showAlphabet() {
    var shift = readShift();
    // for a wrong shift, or an empty field while typing, the row stays as it was
    if (shift != 0) {
        var alphabet = encode("caesar", "ABCDEFGHIJKLMNOPQRSTUVWXYZ", shift);
        var cells = "<th>cipher</th>";
        for (var i = 0; i < alphabet.length; i++) {
            cells += "<td>" + alphabet.charAt(i) + "</td>";
        }
        document.getElementById("cipher-row").innerHTML = cells;
    }
}

// Checks the two fields, then writes the result or an error under the form
// direction is "encrypt" or "decrypt"
function showResult(direction) {
    var message = document.getElementById("message").value;
    var shift = readShift();
    var result = document.getElementById("result");
    if (message.trim() == "") {
        result.style.color = "#ff8a70";
        result.innerHTML = "Write a message first.";
    }
    else if (shift == 0) {
        result.style.color = "#ff8a70";
        result.innerHTML = "The shift must be a number from 1 to 25.";
    }
    else if (direction == "encrypt") {
        result.style.color = "#5fe3a1";
        result.innerHTML = toHtmlText(encode("caesar", message, shift));
    }
    else {
        // decrypted text is plain text, so it gets the colour of plain text
        result.style.color = "#efe6cf";
        result.innerHTML = toHtmlText(decode("caesar", message, shift));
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

// One step of the title animation: shifts the title back by one place
// setTimeout runs the function again after 120 milliseconds, until the title can be read
function decryptTitle() {
    var title = document.getElementById("title-line");
    title.innerHTML = decode("caesar", title.innerHTML, 1);
    if (title.innerHTML != "HIDE A MESSAGE") {
        setTimeout(decryptTitle, 120);
    }
}

// ---- Page function, About ----

// Replaces the encrypted contact details with links that can be read
function decodeDetails() {
    var email = document.getElementById("email");
    var github = document.getElementById("github");
    var button = document.getElementById("decode-button");
    var emailText = decode("caesar", email.innerHTML, 3);
    var githubText = decode("caesar", github.innerHTML, 3);
    email.innerHTML = "<a href='mailto:" + emailText + "'>" + emailText + "</a>";
    github.innerHTML = "<a href='" + githubText + "' target='_blank'>" + githubText + "</a>";
    // a second press would shift the details again
    button.value = "Decoded";
    button.disabled = true;
}
