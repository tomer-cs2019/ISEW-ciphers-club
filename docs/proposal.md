# Cipher Club: project proposal

Software Engineering Workshop (2300119), assignment 1, part A

Submitted by tomer, ID number 201273463

Date: 28.12.2026

## Links

- Live site: [RESULT: link to the live site]
- Code repository: https://github.com/tomer-cs2019/ISEW-ciphers-club

## Background and goals

A classical cipher is a rule for hiding a message by changing its letters by hand, with no computer needed. The best known is the Caesar cipher: every letter moves a fixed number of places down the alphabet. With a shift of 3, `HELLO` becomes `KHOOR`. People who enjoy these ciphers like to write a hidden message and challenge others to read it.

Today such puzzles are passed around in chat groups and forum threads. That causes three problems. A puzzle is loose text, so it gets buried under newer messages and cannot be found by its cipher. The solver cannot check an answer without asking the author. And once somebody posts the solution in the same thread, the puzzle is spoiled for everyone who reads after them.

Cipher Club is a website that keeps these puzzles in one place. A member posts a puzzle through a form, the system saves it in a database, and any visitor can try to solve it and get an immediate reply.

Goals of the finished system:

- A member posts a cipher puzzle through a form, and it is saved in the database.
- All the puzzles appear in one table that can be filtered by cipher.
- A visitor checks an answer on the puzzle itself and sees right away whether it is correct, without the answer being shown.
- A puzzle can be edited or deleted after it was posted.
- A cipher tool encrypts and decrypts text, so a member can prepare a puzzle and a visitor can test an idea.
- A learning page explains each cipher to someone who has never met it.
- Every page works on a phone and on a desktop screen.

## The planned pages

The site uses three classical ciphers:

- **Caesar:** every letter moves the same number of places. The key is that number.
- **Atbash:** the alphabet is reversed, so A becomes Z and B becomes Y. It has no key.
- **Vigenère:** a Caesar cipher whose shift changes from letter to letter. The key is a word, and each letter of the word gives the shift for one letter of the message.

The site has seven pages. Every page carries the same logo, the same menu and the same footer with the contact details.

| File | Menu name | What the page holds |
|---|---|---|
| `index.html` | Home | Logo, menu, main image, a short text on what the club is, the "try a cipher" form, contact details |
| `puzzles.php` | Puzzles | A table of all the puzzles, a filter by cipher, a view of one puzzle with an answer check, a delete button |
| `puzzle_form.php` | Post a puzzle | The form that adds a puzzle, and the same form filled in for editing one |
| `cipher_tool.php` | Cipher tool | A form with a text, a cipher and a key, and the encrypted or decrypted result |
| `ciphers.html` | Learn | An explanation of each cipher: a list, a comparison table, a video, links to outside sites |
| `contact.html` | Join | A "join the club" form that is sent by email |
| `tomer.html` | About | My personal page |

Two of these pages are built in this assignment: `index.html` and `tomer.html`. The other five are built for the final project. Until then their names appear in the menu of the home page as static links that lead nowhere.

**Home.** The "try a cipher" form has a text field, a shift number and an Encrypt button. A JavaScript function applies the Caesar shift and writes the result under the form, so a first-time visitor sees what a cipher does before reading anything.

[RESULT: screenshot of the home page]

**Puzzles.** Each row of the table shows a puzzle's title, cipher, author and date. Opening a puzzle shows its encrypted text and its hint, with a field for the answer. The answer is checked in the page, without loading it again.

**Post a puzzle.** The form is checked twice: in JavaScript before it is sent, and again in PHP before anything is saved. When it is opened from an existing puzzle, the fields come filled with that puzzle's values and saving updates the record instead of adding one.

**Cipher tool.** This page works in PHP without the database. It can use all three ciphers, in both directions.

**Join.** The form collects the details of someone who wants to join and uses every type of form control taught in lecture 1.

**About.** A title, a profile picture, a short description of me and a contact section. The contact details are shown encrypted with a Caesar shift, and a button decodes them in place.

[RESULT: screenshot of the personal page]

## Use cases

The system has no user accounts. A member is whoever posts a puzzle and signs it with a name, and a visitor is anyone who opens the site.

### Use case 1: a member posts a new puzzle

This is the use case that saves a new record to the database.

- **Actor:** a member.
- **Starting condition:** the member has a message already encrypted, for example with the cipher tool.

1. The member chooses "Post a puzzle" in the menu.
2. The system shows an empty form: title, cipher, encrypted text, hint, answer and author name.
3. The member fills in the form and presses the send button.
4. The page checks in JavaScript that the required fields are filled.
5. The server checks the same fields again in PHP and saves the puzzle in the `puzzles` table.
6. The system shows a success message and the puzzles table, with the new puzzle in it.

- **Result:** the puzzle is in the database and stays in the table after the page is refreshed.
- **What can go wrong:** a required field is empty, or the cipher is not one of the three. Nothing is saved. The form is shown again with what the member typed and a message that names the field to fix.

### Use case 2: a visitor finds a puzzle and checks an answer

- **Actor:** a visitor.
- **Starting condition:** the database holds at least one puzzle.

1. The visitor chooses "Puzzles" in the menu.
2. The system shows the table of all the puzzles.
3. The visitor picks a cipher in the filter, for example Caesar.
4. The system shows only the puzzles of that cipher.
5. The visitor opens one puzzle. The system shows its encrypted text and its hint.
6. The visitor types an answer and presses the check button.
7. The page compares the answer with the puzzle's answer and writes beside the field whether it is correct, without loading the page again. A wrong answer can be tried again.

- **Result:** the visitor knows whether the answer is right, and nobody else saw it.
- **What can go wrong:** no puzzle matches the chosen cipher. The system shows a message that no puzzles were found, in place of an empty table.

### Use case 3: a member edits or deletes a puzzle

This use case changes or removes a record that is already in the database.

- **Actor:** a member.
- **Starting condition:** the puzzle the member wants to change is in the table.

1. The member opens "Puzzles" and presses the edit button in the puzzle's row.
2. The system shows the puzzle form with the puzzle's current values in the fields.
3. The member changes a field, for example the hint, and presses the save button.
4. The server checks the fields as in use case 1 and updates the record.
5. The system shows the table with the updated puzzle.
6. To delete instead, the member presses the delete button in the row. The system asks for confirmation, and only after a yes it removes the record and shows the table without it.

- **Result:** the table shows the puzzle with its new values, or no longer shows it.
- **What can go wrong:** the member clears a required field while editing. The record is not changed. The form is shown again with a message, as in use case 1.

## The data the system keeps

Use case 1 saves into one database table, `puzzles`. Each puzzle is one record.

| Field | What it holds |
|---|---|
| `id` | A unique number the database gives each puzzle |
| `title` | The puzzle's name, as shown in the table |
| `cipher` | Which of the three ciphers hides the message |
| `ciphertext` | The encrypted message the solver sees |
| `hint` | A hint for the solver. The only field that may be left empty |
| `answer` | The original message, used to check answers |
| `author` | The name of the member who posted the puzzle |
| `created_at` | The date and time the puzzle was saved |

## Schedule

The schedule covers the whole system, from this assignment to the final project. The course has 13 weeks and week 9 began on 27.12.2026. The pages that use the database start in week 10, after the week 9 lecture on advanced PHP and MySQL. The date of the final hand-in has not been announced yet.

| Week | Dates | What is built | Done at the end of the week |
|---|---|---|---|
| 9 | 27.12.2026 to 2.1.2027 | This assignment: the proposal, `index.html`, `tomer.html`, `style.css`. After the hand-in, `ciphers.html` | Assignment 1 handed in on 28.12.2026. The home page and the personal page are live on the host |
| 10 | 3.1.2027 to 9.1.2027 | The `puzzles` table and its SQL file. `puzzle_form.php` for adding. `puzzles.php` showing the table | Use case 1 works: a posted puzzle is in the table after a refresh |
| 11 | 10.1.2027 to 16.1.2027 | In `puzzles.php`: the filter, the single puzzle view with the answer check, edit and delete. The PHP checks of the form | Use cases 2 and 3 work, and wrong input is refused with a message |
| 12 | 17.1.2027 to 23.1.2027 | `cipher_tool.php` and `contact.html` | All seven pages exist and every menu link is active |
| 13 | 24.1.2027 to 30.1.2027 | Media queries on every page, a check on a phone and on a desktop, the test table, the README | Every test case in the table has been run on the live site |
| After week 13 | Until the final hand-in | The accompanying document, fixes from the tests, the last upload | The final project is handed in |
