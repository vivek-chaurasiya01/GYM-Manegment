# GYM-Manegment (Frontend Web Template)

A responsive multi-page frontend web template built with **HTML5**, **CSS3**, **Bootstrap 5**, and **JavaScript**, featuring modular navbar/footer injection and pages for home, login, registration, and contact.

---

## 🛠️ Tech Stack

- **Markup & Styling:** HTML5, CSS3, Bootstrap 5.3
- **Scripting:** Vanilla JavaScript (`fetch` API for modular `navbar.html` and `footar.html` loading)

---

## 📁 Project Structure

```text
GYM-Manegment/
├── css/              # Custom stylesheets
├── image/            # Static image and SVG assets
├── js/               # JavaScript files
├── index.html        # Main landing page
├── navbar.html       # Reusable navigation bar component
├── footar.html       # Reusable footer component
├── login.html        # Login page template
├── resitrain.html    # Registration page template
├── contact us.html   # Contact page template
└── chek.html         # Additional layout page
```

---

## 🚀 Local Setup

Because `index.html` loads `navbar.html` and `footar.html` via `fetch()`, run the project through a local HTTP server:

```bash
git clone https://github.com/vivek-chaurasiya01/GYM-Manegment.git
cd GYM-Manegment

# Using Python's built-in HTTP server (or VS Code Live Server)
python -m http.server 8000
```

Then open `http://localhost:8000/` in your browser.

---

## 👤 Author

**Vivek Chaurasiya**
- GitHub: [@vivek-chaurasiya01](https://github.com/vivek-chaurasiya01)
- LinkedIn: [vivek-chaurasiya-dev](https://www.linkedin.com/in/vivek-chaurasiya-dev/)
