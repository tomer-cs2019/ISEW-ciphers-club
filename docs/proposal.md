# Cipher Club: project proposal

Software Engineering Workshop (2300119), assignment 1, part A

Submitted by Tomer Mahluf, ID number 201273463, on 28.12.2026

- Live site: https://tomer-ruppin.byethost7.com/
- Personal page, `about.html` on the live site: https://tomer-ruppin.byethost7.com/about.html
- Code repository: https://github.com/tomer-cs2019/ISEW-ciphers-club

## Background and goals

A classical cipher is a rule for hiding a message by changing its letters by hand, with no computer needed. The best known is the Caesar cipher: every letter moves a fixed number of places down the alphabet. With a shift of 3, `HELLO` becomes `KHOOR`. People who enjoy these ciphers like to write a hidden message and challenge others to read it.

Today such puzzles are passed around in chat groups and forum threads, and that causes three problems. A puzzle is loose text, so it gets buried under newer messages and cannot be found by its cipher. The solver cannot check an answer without asking the author. And once somebody posts the solution in the same thread, the puzzle is spoiled for everyone who reads after them.

Cipher Club is a website that keeps these puzzles in one place. Goals of the finished system:

- Anyone can post a cipher puzzle through a form, and it is saved in a database.
- All the puzzles appear in one table that can be filtered by cipher.
- A visitor checks an answer on the puzzle itself and sees at once whether it is correct, without the answer being shown.
- Only the author of a puzzle can edit or delete it.
- A cipher tool and a learning page help an author prepare a puzzle and a newcomer understand the ciphers.

The site has no accounts and no login. Whoever posts a puzzle chooses a passcode for it. The passcode is saved with the puzzle and is never shown, not in the table and not in the edit form. Editing or deleting a puzzle asks for its passcode, so only the author can change a puzzle, and the site does not need a login system. The passcode is sent to the server by POST, so it never appears in an address. The database keeps only its hash, a scrambled form that cannot be turned back, so someone who reads the database cannot read the passcodes.

## The planned pages

The site uses three classical ciphers. In **Caesar** every letter moves the same number of places, and the key is that number. In **Atbash** the alphabet is reversed, so A becomes Z and B becomes Y, and there is no key. **Vigenère** is a Caesar cipher whose shift changes from letter to letter: the key is a word, and each letter of the word gives the shift for one letter of the message.

The site has seven pages. Every page is a full page with its own address and carries the same header, menu and footer. All of them share one stylesheet. The look is dark: brass marks what can be clicked, and green is kept for encrypted text. Every page fits a phone and a desktop screen.

| File | Menu name | What the page holds |
|---|---|---|
| `index.html` | Home | A title that decrypts itself, the main image, a short text on what the club is, the "Try a cipher" card, a preview of three coming pages |
| `puzzles.php` | Puzzles | A table of all the puzzles, newest first, with a filter by cipher. Open shows one puzzle under the table without loading the page again. Check sends the answer to the server as a form, and the page loads again with the reply beside the answer field. Edit and Delete ask for the puzzle's passcode |
| `puzzle_form.php` | Post a puzzle | The form that adds a puzzle, and the same form filled in for editing one. Checked in JavaScript and again in PHP |
| `cipher_tool.php` | Cipher tool | A form with a text, a cipher and a key, and two buttons, Encrypt and Decrypt. PHP computes the result and shows it, without the database |
| `ciphers.html` | Learn | A section for each cipher with its steps as a list and a worked example, a table comparing the three, a video, links to outside pages |
| `contact.html` | Contact | A contact form to the club's email: name, email and what the visitor wants, with every type of form control taught in lecture 1 |
| `about.html` | About | My personal page: title, profile picture, a short description, contact section |

Two of these pages are built in this assignment: `index.html` and `about.html`. The other five are built for the final project. Until then their names are in the menu as static links, dimmer than the two that work.

**Home (built).** When the page opens, the title is encrypted to `KLGH D PHVVDJH` and then shifts back one place at a time until it reads `HIDE A MESSAGE` again. The "Try a cipher" card shows the alphabet in two rows, plain above and shifted below, and the lower row is redrawn whenever the shift changes. Under it is a form with a message field, a shift from 1 to 25 and two buttons, Encrypt and Decrypt. A JavaScript function writes the result under the form without loading the page again. Letters keep their case, and digits, spaces and punctuation are copied as they are. An empty message gets "Write a message first." in the same place, and a wrong shift gets "The shift must be a number from 1 to 25."

**About (built).** The page shows a profile picture, my name and two sentences about me. The picture is a placeholder drawing for now. The Contact card shows my email and GitHub address encrypted with a Caesar shift of 3, and says so. The Decode button shifts them back and turns them into links. The button then reads "Decoded" and is switched off.

<p dir="ltr" align="center"><img src="images/home_desktop.png" alt="The home page on a desktop screen" style="width: 98mm; vertical-align: top"> &nbsp; <img src="images/home_phone.png" alt="The home page on a phone" style="width: 32.7mm; vertical-align: top"></p>

*Figure 1:* the home page at 1200 pixels wide (left), and its upper part at 400 pixels wide (right), down to the alphabet in the "Try a cipher" card. At 400 pixels the picture and the text stack, the menu is a second bar in two rows, and the alphabet scrolls sideways inside the card. The dim menu items are the pages that are not built yet.

<p dir="ltr" align="center"><img src="images/about_desktop.png" alt="The personal page on a desktop screen" style="width: 98mm; vertical-align: top"> &nbsp; <img src="images/about_phone.png" alt="The personal page on a phone" style="width: 32.7mm; vertical-align: top"></p>

*Figure 2:* the personal page at 1200 pixels wide (left) and at 400 pixels wide (right), before Decode is pressed. At 400 pixels the encrypted GitHub address breaks into two lines.

## Use cases

A visitor is anyone who opens the site. The author of a puzzle is the visitor who posted it and knows its passcode.

### Use case 1: a visitor posts a puzzle and sets its passcode

This is the use case that saves a new record to the database. **Actor:** a visitor. **Starting condition:** the visitor has a message already encrypted, for example with the cipher tool.

1. The visitor chooses "Post a puzzle" in the menu.
2. The system shows an empty form: title, cipher, encrypted text, hint, answer, author name and passcode.
3. The visitor fills in the form, chooses a passcode and presses the send button.
4. The page checks in JavaScript that the required fields are filled, that the title has at most 60 characters and that the passcode has at least 4.
5. The server checks the same rules again in PHP, and that the cipher is one of the three. It saves the puzzle in the `puzzles` table.
6. The system shows the puzzles table with the message "Puzzle posted." and the new puzzle in the first row.

**Result:** the puzzle is in the database and stays in the table after the page is refreshed. Its passcode is saved with it and shown nowhere.

**What can go wrong:** a required field is empty, or the passcode is shorter than 4 characters. Nothing is saved. The form is shown again with what the visitor typed, except the passcode, and a message that names the field to fix.

### Use case 2: a visitor filters the puzzles, opens one and checks an answer

**Actor:** a visitor. **Starting condition:** the database holds at least one puzzle.

1. The visitor chooses "Puzzles" in the menu.
2. The system shows the table of all the puzzles: title, cipher, author and date posted, newest first.
3. The visitor picks a cipher in the filter, for example Caesar, and presses the filter button.
4. The system shows only the puzzles of that cipher. The address is now `puzzles.php?cipher=caesar`.
5. The visitor presses Open in a puzzle's row. A JavaScript function shows the puzzle under the table without loading the page again: its encrypted text, its hint, an answer field and a Check button. The answer itself is not sent to the browser.
6. The visitor types an answer and presses Check. The answer field and the button are a form, so the browser sends the answer to the server.
7. The server compares it in PHP with the saved answer and sends the page again. The page loads with the same puzzle open and with "Correct!" or "Not yet. Try again." beside the field. A wrong answer can be tried again.

**Result:** the visitor knows whether the answer is right. The saved answer was never part of a page sent to the browser, so it cannot be read in the page source.

**What can go wrong:** no puzzle matches the chosen cipher. The system shows "No puzzles found for this cipher." in place of the table.

### Use case 3: an author edits or deletes a puzzle with its passcode

This use case changes or removes a record that is already in the database. **Actor:** the author of a puzzle. **Starting condition:** the puzzle is in the table, and the author knows its passcode.

1. The author opens "Puzzles" and presses Edit in the puzzle's row.
2. The system shows the puzzle form with the puzzle's values and an empty passcode field.
3. The author changes a field, for example the hint, types the passcode and presses the save button.
4. The server checks the fields as in use case 1 and compares the typed passcode with the saved one.
5. The two match, so the server updates the record and the table shows the updated puzzle.
6. To delete instead, the author presses Delete in the row. The system asks for the passcode and asks "Delete this puzzle?". It removes the record only after a yes and the right passcode, and then shows the table without it.

**Result:** the table shows the puzzle with its new values, or no longer shows it.

**What can go wrong:** the passcode is wrong, for example because someone other than the author tries to change the puzzle. Nothing is changed or removed, and the system shows "Wrong passcode. Only the author can change this puzzle."

## The data the system keeps

The system keeps one database table, `puzzles`. Each puzzle is one record.

| Field | What it holds |
|---|---|
| `id` | A unique number the database gives each puzzle |
| `title` | The puzzle's name, as shown in the table |
| `cipher` | Which of the three ciphers hides the message |
| `ciphertext` | The encrypted message the solver sees |
| `hint` | A hint for the solver. It may be left empty |
| `answer` | The original message. The server checks answers against it, and no page shows it |
| `author` | The name the author typed, shown in the table |
| `passcode` | The hash of the passcode the author chose. Never shown on any page |
| `created_at` | The date and time the puzzle was saved |

## Schedule

The schedule covers the whole system, from this assignment to the final project. The course has 13 weeks and week 9 began on 27.12.2026. The pages that use the database start in week 10, after the week 9 lecture on advanced PHP and MySQL. The date of the final hand-in has not been announced yet.

| Week | Dates | What is built | Done at the end of the week |
|---|---|---|---|
| 9 | 27.12.2026 to 2.1.2027 | This assignment: the proposal, `index.html`, `about.html`, `style.css`, `script.js`. After the hand-in, `ciphers.html` | Assignment 1 handed in on 28.12.2026, both pages live on the host |
| 10 | 3.1.2027 to 9.1.2027 | The `puzzles` table and its SQL file. `puzzle_form.php` for adding a puzzle with its passcode. `puzzles.php` showing the table | Use case 1 works: a posted puzzle is in the table after a refresh |
| 11 | 10.1.2027 to 16.1.2027 | In `puzzles.php`: the filter, Open, the answer check on the server, Edit and Delete with the passcode check. The PHP checks of the form | Use cases 2 and 3 work, and a wrong passcode is refused with its message |
| 12 | 17.1.2027 to 23.1.2027 | `cipher_tool.php` with all three ciphers, and `contact.html` | All seven pages exist and every menu link is active |
| 13 | 24.1.2027 to 30.1.2027 | A check of every page on a phone and on a desktop, the test table, the README | Every test case in the table has been run on the live site |
| After week 13 | Until the final hand-in | The accompanying document, fixes from the tests, the last upload | The final project is handed in |
