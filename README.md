# 🍳 Taylor's Kitchen Helper - Recipe Ideas App

An interactive recipe ideas application built with **React** and **TailwindCSS**, using [TheMealDB API](https://www.themealdb.com/api.php).  
Users can search for recipes by ingredient, discover random recipes, view full recipe details, and save their favorites.  

---

## ✨ Features

- 🔍 **Search Recipes** – Find recipes by entering ingredients (e.g., "chicken", "pasta").  
- 🎲 **Surprise Me** – Get a random recipe suggestion instantly.  
- 📖 **View Full Recipe** – Click a dish to open details in a modal:
  - Ingredients  
  - Cooking instructions  
  - Image preview  
- ⭐ **Favorites Section** – Add/remove recipes to your favorites and view them in a dedicated section.  
- ❤️ **Interactive UI** – Clean, responsive design using TailwindCSS.  

---

## 🛠 Tech Stack

- **Frontend:** React, TailwindCSS  
- **API:** [TheMealDB](https://www.themealdb.com/)  
- **Styling:** TailwindCSS with utility-first classes  
- **Deployment:** GitHub Pages / Codesandbox  

---
project folder structure

recipe-ideas-app/
├── src/
│   ├── components/
│   │   ├── RecipeModal.js   # Modal with recipe details
│   │   ├── Favorites.js     # (optional, can be inline in App.js)
│   ├── App.js               # Main application
│   ├── App.css              # Custom styles
│   └── index.js             # Entry point
├── public/
│   ├── index.html
│   └── favicon.ico
├── package.json
└── README.md

## 🚀 Getting Started

Follow these steps to run the project locally.

### 1. Clone the repository
```bash
git clone https://github.com/YourGitHubUsername/recipe-ideas-app.git
cd recipe-ideas-app
2. Install dependencies
npm install

3. Start the development server
npm start


The app will open at http://localhost:3000/
 in your browser.
