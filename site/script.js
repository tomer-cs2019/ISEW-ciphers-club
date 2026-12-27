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
        // innerHTML would read these two signs as HTML code, so they get their HTML names
        else if (letter == "<") {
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

// Home page: encrypts the text of the form and writes the result under it
function encryptText() {
    var text = document.getElementById("plain-text").value;
    var shift = Number(document.getElementById("shift").value);
    var result = document.getElementById("cipher-result");
    if (text.trim() == "") {
        result.innerHTML = "Write a message first.";
    }
    else {
        result.innerHTML = caesarShift(text, shift);
    }
}

// Personal page: replaces the encrypted contact details with links that can be read
function decodeContact() {
    var email = document.getElementById("email");
    var github = document.getElementById("github");
    var emailText = caesarShift(email.innerHTML, -3);
    var githubText = caesarShift(github.innerHTML, -3);
    email.innerHTML = "<a href='mailto:" + emailText + "'>" + emailText + "</a>";
    github.innerHTML = "<a href='" + githubText + "'>" + githubText + "</a>";
    // a second click would shift the details again
    document.getElementById("decode-button").disabled = true;
}
