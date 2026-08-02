# TaskCraft Pro - Premium Glassmorphism To-Do Web Application

![TaskCraft Pro Preview](./assets/images/app_preview.png)

TaskCraft Pro is a production-ready, highly responsive To-Do and Task Management Web Application built entirely using **pure HTML5, CSS3, and Vanilla JavaScript (ES6+)**. Designed with a modern dark glassmorphism aesthetic, ambient gradient glowing backgrounds, smooth CSS animations, and instant LocalStorage data persistence.

Developed as part of the SkillCraft Technology Web Development Internship (**SCT_WD_4**).

---

## 🌟 Key Features

- 📝 **Comprehensive Task CRUD**: Add, edit, delete, and mark tasks as Completed or Pending.
- ⏰ **Due Date & Time Tracking**: Assign specific due dates and times to tasks with automatic overdue visual indicators.
- 🏷️ **Categorization & Priority Levels**: Tag tasks as General, Work, Personal, Urgent, or Study with color-coded High, Medium, and Low priority badges.
- 🗂️ **Status Tabs**: Easily toggle views between **All Tasks**, **Pending**, and **Completed**.
- 🔍 **Instant Real-Time Search**: Live search tasks instantly by title, description, or category keyword.
- 🔀 **Multi-Criteria Sorting**: Sort tasks by Due Date, Due Time, Alphabetical order (A-Z), Priority weight, or Created date.
- 📊 **Dynamic Dashboard Metrics**: Real-time stats display for Total Tasks, Pending Tasks, Completed Tasks, and an overall Progress Bar.
- 🗑️ **Delete Confirmation Modal**: Modern glassmorphism dialog preventing accidental deletion of tasks.
- 💾 **LocalStorage Data Persistence**: All tasks, filters, and theme preferences remain saved across page refreshes.
- 🌓 **Dark / Light Mode Toggle**: Seamlessly switch between Dark Glassmorphism (default) and Light Mode.
- ⌨️ **Keyboard Support**: Press `Enter` to save/submit tasks and `Escape` to cancel modal dialogs.
- 🔔 **Toast Notification System**: Instant subtle toast popups for task actions and status updates.
- 🎨 **Visual Empty States**: Helpful custom illustration display when search results or filter views are empty.
- 📱 **Fully Responsive Layout**: Fluid design tailored for mobile, tablet, and desktop viewports.

---

## 🛠️ Technologies Used

- **HTML5**: Semantic elements, accessibility attributes (`aria-*`), clean markup.
- **CSS3 (Vanilla)**: Custom properties (variables), Glassmorphism (`backdrop-filter`), Flexbox, CSS Grid, custom checkmark SVG keyframe animations, dark/light theme switching.
- **Vanilla JavaScript (ES6+)**: ES6 Classes, DOM Event Delegation, LocalStorage API, realtime string matching algorithms.
- **Google Fonts**: [Plus Jakarta Sans](https://fonts.google.com/specimen/Plus+Jakarta+Sans) typography.

*Note: No external frameworks (React, Vue, Angular), CSS libraries (Tailwind, Bootstrap), or JS libraries (jQuery) were used.*

---

## 📁 Folder Structure

```
SCT_WD_4/
├── index.html          # Main HTML5 application structure & modal dialogs
├── style.css           # Glassmorphism styling, CSS variables, dark/light themes, animations & responsive queries
├── script.js           # Core application logic, LocalStorage controller, state management, search & filters
├── README.md           # Comprehensive project documentation
└── assets/
    ├── images/         # Project preview screenshots and images
    │   └── app_preview.png
    └── icons/          # Vector icons and asset resources
```

---

## 🚀 How to Run Locally

Since TaskCraft Pro is built using pure HTML, CSS, and Vanilla JavaScript, no build steps or dependencies are required.

### Method 1: Open Directly in Browser
1. Clone or download this repository.
2. Navigate to the `SCT_WD_4` folder.
3. Double-click `index.html` to launch the app in any modern web browser.

### Method 2: Using VS Code Live Server
1. Open the `SCT_WD_4` directory in Visual Studio Code.
2. Right-click `index.html` and select **"Open with Live Server"**.
3. Access the application at `http://127.0.0.1:5500`.

---

## 🌐 GitHub Pages Deployment Guide

To deploy this project to GitHub Pages:

1. **Push Code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit - TaskCraft Pro Web App"
   git branch -M main
   git remote add origin https://github.com/your-username/SCT_WD_4.git
   git push -u origin main
   ```

2. **Enable GitHub Pages**:
   - Go to your repository on GitHub.
   - Click on **Settings** > **Pages**.
   - Under **Source**, choose `Deploy from a branch`.
   - Select `main` branch and `/ (root)` folder.
   - Click **Save**.

3. **Live Access**:
   Your web app will be live at: `https://your-username.github.io/SCT_WD_4/`

---

## 🔮 Future Improvements

- 🔔 Browser Push Notifications for upcoming task due times.
- 📤 Data Export & Import (JSON file backup/restore).
- 🏷️ Custom user-defined tag creation.
- 🔊 Sound effects toggle for task completion feedback.

---

## ✍️ Author

**Harshad Madhekar**  
Web Development Intern at **SkillCraft Technology**  
*Project ID:* `SCT_WD_4`
