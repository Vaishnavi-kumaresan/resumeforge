# ResumeForge – Dynamic Resume & Portfolio Builder

**ResumeForge** is an interactive client-side web application built with React and Redux Toolkit that lets users enter their professional details and watch a formatted resume generate in real time. Designed around deeply nested local state management, dynamic form arrays, live theme customization, and browser-based PDF export, it requires no external backend APIs.

---

## Features

* **Split-Screen Live Preview:** Real-time form editor on the left paired with an instant, dynamically updating resume preview on the right.
* **Complex Nested State Management:** Powered by **Redux Toolkit** to manage deeply nested resume data (personal details, experience arrays, education arrays, and skills).
* **Dynamic Form Arrays:** Add or remove multiple entries for Work Experience, Education, and Skills on the fly.
* **Customizable UI & Themes:** Customization panel to adjust font styles, primary accent colors, and spacing sizes.
* **Multiple Resume Templates:** Toggle seamlessly between distinct layouts (e.g., *Professional* and *Minimalist*).
* **One-Click PDF Export:** Converts the live resume preview directly into a downloadable PDF document.
* **LocalStorage Auto-Save:** Automatically persists user progress in the browser's `LocalStorage` so work is preserved across page refreshes.

---

## Tech Stack

* **Frontend:** React.js (Vite)
* **State Management:** Redux Toolkit (`react-redux`)
* **Routing:** React Router DOM
* **Styling:** Tailwind CSS / CSS
* **PDF Export:** `html2canvas` + `jsPDF` / `react-to-pdf`
* **Version Control:** Git & GitHub

---

## Project Structure

```text
resumeforge/
├── resumeforge/
│   ├── src/
│   │   ├── components/     # Form editor, live preview, templates, customization panel
│   │   ├── store/          # Redux store & resumeSlice (nested state & actions)
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .gitignore
│   ├── index.html
│   ├── package-lock.json
│   ├── package.json
│   ├── README.md
│   └── vite.config.js
└── README.md
```

---

## Getting Started (Run Locally)

1. **Clone the repository**
   ```bash
   git clone [https://github.com/Vaishnavi-kumaresan/resumeforge.git](https://github.com/Vaishnavi-kumaresan/resumeforge.git)
   ```

2. **Navigate into the project folder**
   ```bash
   cd resumeforge/resumeforge
   ```

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open in browser**
   Open the local URL shown in your terminal (typically `http://localhost:5173`).

---

## Building for Production

```bash
npm run build
```

---

## Author

**Vaishnavi Kumaresan**  
GitHub: [@Vaishnavi-kumaresan](https://github.com/Vaishnavi-kumaresan)
