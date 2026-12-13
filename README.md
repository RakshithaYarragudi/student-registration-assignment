# Assignment 2 – Online Registration Form

## Required technologies
HTML5, CSS3, JavaScript, jQuery and PHP.

## Files
- `index.html` – registration form
- `style.css` – responsive page styling
- `script.js` – client-side validation using JavaScript and jQuery
- `submit.php` – server-side validation and submitted information display

## Run locally with XAMPP (Windows)
1. Install XAMPP.
2. Start **Apache** from the XAMPP Control Panel. MySQL is not required.
3. Copy this entire folder into `C:\\xampp\\htdocs\\Assignment-2-Online-Registration`.
4. Open `http://localhost/Assignment-2-Online-Registration/` in Chrome.
5. Complete the form and click Submit application.

PHP will not execute by opening the file directly or using VS Code Live Server. It must be served by Apache/PHP.

## Run with PHP's built-in server
If PHP is installed, open a terminal in this folder and run `php -S localhost:8000`, then visit `http://localhost:8000`.

## Validation rules
- Full name: 2–60 letters, spaces, period, apostrophe or hyphen.
- Email: valid email format.
- Mobile: 10 digits starting with 6, 7, 8 or 9.
- Date of birth: valid date, not in the future.
- Gender, course and qualification: required valid choices.
- Address: required, maximum 300 characters.
- Percentage/CGPA: optional number from 0 to 100.
- Declaration: must be accepted.

## Test cases
1. Valid details -> success page displays submitted details.
2. Empty required fields -> client-side validation prevents submission.
3. Invalid email or phone -> validation message.
4. Future date -> rejected.
5. Missing gender/course/qualification -> rejected.
6. Unchecked declaration -> rejected.
7. Score below 0 or above 100 -> rejected.
8. Direct POST with invalid data -> PHP rejects it and lists errors.
9. HTML/script entered in text fields -> escaped before display.

## Deployment
Because the form uses PHP, host the folder on a PHP-capable host such as InfinityFree or a paid PHP hosting provider. GitHub Pages and ordinary static Netlify hosting do not execute PHP. I can guide you through deployment after local testing.

## Data handling
This is a classroom demonstration. Successful submissions are displayed in the browser and are not saved to a database. Do not use sensitive personal data during public demonstrations.
Deployed Link:https://student-registration-assignment.onrender.com
