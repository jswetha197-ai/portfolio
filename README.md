# 🚀 Portfolio Website — React + React Router

A personal portfolio built with React and deployed via GitHub Pages.

## ✅ Features
- **Home Page**: About Me, Research Interests, Personal Details, Profile Picture
- **Projects Page**: Project cards with GitHub links and tech tags
- **Navigation**: NavLink-based routing (HashRouter for GitHub Pages)
- **Responsive** design for mobile & desktop
- **Dark theme** with purple/teal accent palette

---

## 📝 Personalization Checklist

Before deploying, update these in the code:

### `src/pages/Home.js`
- [ ] Replace `Your Name` with your actual name
- [ ] Replace `+91 98765 43210` with your phone number
- [ ] Replace `yourpersonal@gmail.com` with your personal email
- [ ] Replace `yourrollno@college.edu.in` with your college email
- [ ] Replace `your-username` GitHub links with your actual GitHub username
- [ ] Update the `skills` array with your actual skills
- [ ] Update `researchInterests` with your actual interests

### `src/pages/Projects.js`
- [ ] Replace all 4 placeholder projects with your real projects
- [ ] Update GitHub links for each project

### `src/App.js`
- [ ] Update footer name

### `src/components/Navbar.js`
- [ ] Update `YN` initials to your initials

### Profile Picture
- Add your photo as `src/profile.jpg`
- In `Home.css`, find `.avatar-placeholder` and add:
  ```css
  background-image: url('./profile.jpg');
  background-size: cover;
  background-position: center;
  ```
- Remove the `<span>YN</span>` from `Home.js` avatar div

### `package.json`
- [ ] Replace `your-username` in `homepage` with your GitHub username

---

## 🚀 Deployment Steps

### 1. Push to GitHub
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/your-username/portfolio.git
git push -u origin main
```

### 2. Install dependencies & deploy
```bash
npm install
npm run deploy
```

### 3. Enable GitHub Pages
- Go to your repo → **Settings** → **Pages**
- Set branch to `gh-pages` → Save

### 4. Your site is live at:
`https://your-username.github.io/portfolio`

---

## 🛠️ Local Development
```bash
npm install
npm start
```
