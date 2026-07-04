# cl-web-forms (µLearn Web Forms Task)

A premium, modern, and fully responsive **User Registration Form** application built using semantic **HTML5**, **CSS3**, and **Vanilla JavaScript**. 

This project incorporates glassmorphic layouts, dynamic background elements, custom form controls, and rigorous client-side validation. It is fully responsive across desktop, tablet, and mobile displays, making it suitable for submission to the **µLearn Web Forms – Working with User Data** task.

---

## 🎨 Design & Aesthetic Features

- **Glassmorphism Theme**: Uses a semi-translucent backdrop filter blur (`backdrop-filter`) with linear-gradient border lights.
- **Drifting Background Glows**: Slow drifting HSL-tailored radial gradients in the background providing depth.
- **Custom-Styled Form Fields**:
  - **Inline Password Toggles**: Accessible eye SVG icons inside the password and confirm password fields for visibility control.
  - **Custom Checkboxes & Radios**: Pure CSS-styled radio circles and checkbox checkmarks replacing default OS browser boxes.
  - **Drag & Drop File Upload**: A dash-bordered container that detects file drag-overs, drag-leaves, and drops, parsing details (name, size) dynamically.
  - **Custom Experience Range Slider**: Personalized sliding bar track and glowing thumb showing numbers dynamically.
  - **Synchronized Color Picker**: Fully integrated color block displaying the exact selected Hex string dynamically.
- **Micro-Animations**: Hover scaling, focus-rings, error alerts sliding in smoothly, and a modal checkmark drawing animation.

---

## 📁 Folder Structure

```text
cl-web-forms/
│
├── index.html          # Main HTML structure using semantic HTML5 elements
├── style.css           # Custom styles, transitions, animations, and media queries
├── script.js           # Form validation rules, toggles, and drag-and-drop logic
├── README.md           # Documentation for the project
├── LICENSE             # MIT License
└── images/
    └── form-banner.jpg # Header banner image (high-res abstract background)
```

---

## 🔒 Form Controls & Validation Matrix

This registration form employs standard HTML5 form tags in combination with event-driven JavaScript validations to prevent form submission in case of errors:

| Field Name | Type | Validation Rules | Action on Error |
| :--- | :--- | :--- | :--- |
| **First Name** | Text | Required (cannot be empty) | Highlights border, displays error label |
| **Last Name** | Text | Required (cannot be empty) | Highlights border, displays error label |
| **Email Address** | Email | Required, must match `emailRegex` (`you@example.com`) | Highlights border, displays error label |
| **Phone Number** | Tel | Required, E.164-like format (`10-20` digits/symbols) | Highlights border, displays error label |
| **Date of Birth** | Date | Optional | Allows date selection |
| **Age** | Number | Required, must be at least `18` | Displays warning if less than 18 |
| **Username** | Text | Required (cannot be empty) | Highlights border, displays error label |
| **Password** | Password | Required, minimum `8` characters | Displays message if under 8 chars |
| **Confirm Password** | Password | Required, must match **Password** exactly | Displays mismatch warning |
| **Gender** | Radio | Pre-selected choice (`Male`, `Female`, `Other`) | N/A |
| **Country** | Select | Dropdown selection (several options) | N/A |
| **Skills** | Checkbox | Checkbox selections (`HTML`, `CSS`, `JS`, etc.) | N/A |
| **Experience** | Range | Dynamic range slider (`0` to `20` years) | Updates indicator value live |
| **Favorite Color** | Color | Translucent picker input | Updates color hex value live |
| **Resume** | File | Drag & drop or browser file. Only `.pdf`, `.doc`, `.docx` up to `5MB` | Refuses wrong extensions or files >5MB |
| **Portfolio Website** | URL | Optional, must be valid URL structure (e.g. `https://...`) | Highlights border, displays error label |
| **LinkedIn Profile** | URL | Optional, must be valid URL structure (e.g. `https://...`) | Highlights border, displays error label |
| **Personal Bio** | Textarea | Optional, maximum `300` characters | Displays live char counter with color warning stages |
| **Terms Checkbox** | Checkbox | Required to check the terms and conditions | Prevents form submission until checked |

---

## 💻 How to Run Locally

Since this project utilizes native web specifications without external frameworks or complex package managers:

1. Clone or download the repository to your local drive.
2. Double-click the `index.html` file to run it in any modern browser (e.g., Google Chrome, Firefox, Safari, Microsoft Edge).
3. Alternatively, you can use a local hot-reloader plugin like **Live Server** in Visual Studio Code.
4. Try uploading incorrect files, entering mismatched passwords, or bypassing required fields to see dynamic validation responses.

---

## 📸 Preview Screenshot

![Form Preview Placeholder](images/form-banner.jpg)
*(Replace this placeholder banner with an updated screenshot of the landing registration card once fully deployed).*

---

## 📄 License

This repository is distributed under the **MIT License**. Check the [LICENSE](file:///c:/Users/lenovo/Desktop/mulearn/cl-web-forms/LICENSE) file for legal details.

---

## 👤 Author

Developed for submission to the **µLearn Web Forms – Working with User Data** challenge using hashtag **#cl-web-forms**.
