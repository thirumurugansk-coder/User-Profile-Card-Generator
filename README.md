# User Profile Card Generator

A responsive profile card generator built with Python Flask, SQLite-free JSON API handling, HTML, CSS, and JavaScript.

The user enters a name, short bio, and profile image URL. JavaScript sends the details as JSON to Flask's `POST /profile` route. The server validates the data and returns JSON. The page then builds a styled profile card without reloading.

## Features

- Form fields: name, bio, and profile image URL
- `POST /profile` accepts a JSON request using JavaScript `fetch()`
- Server-side required-field validation
- Name limit: 80 characters; bio limit: 300 characters
- Image URL must be a valid URL beginning with `https://`
- JSON success response and HTTP 400 error messages
- User text is displayed with `textContent`, not interpreted as HTML
- Responsive styled profile card

## Project structure

```text
user_profile_card_generator/
├── app.py
├── requirements.txt
├── README.md
├── .gitignore
├── templates/
│   └── index.html
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
└── screenshots/
    └── ADD_SCREENSHOTS_HERE.txt
```

## Requirements

- Python 3.9 or newer
- pip
- Modern web browser

## Setup and run

Extract the ZIP and open a terminal in the `user_profile_card_generator` folder.

**Windows:**

```bash
py -m venv .venv
.venv\\Scripts\\activate
```

**macOS / Linux:**

```bash
python3 -m venv .venv
source .venv/bin/activate
```

Install Flask:

```bash
python -m pip install -r requirements.txt
```

Start the app:

```bash
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

## API

### Create profile

`POST /profile`

Content type: `application/json`

Example request:

```json
{
  "name": "Alex Morgan",
  "bio": "Designer, curious learner, and coffee enthusiast.",
  "image_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb"
}
```

Successful response: HTTP `200`

```json
{
  "message": "Profile created successfully.",
  "profile": {
    "name": "Alex Morgan",
    "bio": "Designer, curious learner, and coffee enthusiast.",
    "image_url": "https://images.unsplash.com/photo-1534528741775-53994a69daeb"
  }
}
```

Invalid input returns HTTP `400` with a JSON error, for example:

```json
{
  "error": "Image URL must be a valid URL that starts with https://."
}
```

The server rejects missing or blank fields, names longer than 80 characters, bios longer than 300 characters, and image URLs that do not start with `https://` or do not contain a host.

## How it works

1. Flask serves the form from `templates/index.html`.
2. JavaScript gathers the name, bio, and image URL.
3. `fetch()` sends a JSON POST request to `/profile`.
4. Flask validates the request on the server.
5. Flask returns either a JSON profile or a JSON error with HTTP 400.
6. JavaScript builds the profile card from the successful response.
7. The name and bio are inserted with `textContent`, so HTML-like user input is displayed as text.

## Testing checklist

- [ ] Run the app and open the page.
- [ ] Submit a valid name, bio, and working HTTPS image URL.
- [ ] Confirm the profile card appears.
- [ ] Submit an empty name and confirm an error appears.
- [ ] Submit an empty bio and confirm an error appears.
- [ ] Submit an image URL starting with `http://` and confirm it is rejected.
- [ ] Test a bio longer than 300 characters through a direct API request.
- [ ] Enter `<b>Hello</b>` as the bio and confirm it appears literally, not as bold HTML.

### Test an invalid request (Windows PowerShell)

With Flask running, open another PowerShell window:

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:5000/profile -Method Post -ContentType "application/json" -Body '{"name":"Alex","bio":"Hello","image_url":"http://example.com/photo.jpg"}'
```

The server should return HTTP 400 because the image URL does not begin with `https://`.

### Test a valid request (Windows PowerShell)

```powershell
Invoke-RestMethod -Uri http://127.0.0.1:5000/profile -Method Post -ContentType "application/json" -Body '{"name":"Alex Morgan","bio":"Curious learner and developer.","image_url":"https://example.com/photo.jpg"}'
```

The URL format is validated by the server; the remote host must actually serve an image for it to display in the browser.

## Screenshots required for VirtualWorks

The task requires screenshots of both a valid and an invalid submission.

1. Run the application and open `http://127.0.0.1:5000`.
2. Enter valid details and a working HTTPS image URL. Submit and capture the profile card. Save as `screenshots/valid-submission.png`.
3. Enter an invalid image URL such as `http://example.com/photo.jpg`. Submit and capture the error message. Save as `screenshots/invalid-submission.png`.
4. Add both genuine browser screenshots to the `screenshots` folder.
5. Remove `ADD_SCREENSHOTS_HERE.txt` after adding the screenshots if desired.

Use screenshots of your running application, not mockups.

## GitHub submission

1. Create a **public** repository, for example `user-profile-card-generator`.
2. Extract this ZIP.
3. Upload the files and folders while preserving the structure shown above.
4. Add both screenshots to `screenshots/`.
5. Commit the changes.
6. Check that `app.py`, `README.md`, `requirements.txt`, `templates/`, and `static/` are visible in the public repository.
7. Copy the repository URL and paste it into the VirtualWorks submission field.

## Notes

- The task does not request database persistence, so the app returns the profile in the API response without storing it.
- The server checks the image URL format but does not download or verify the remote image.
- Flask's built-in server is for local development, not production hosting.
