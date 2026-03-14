# ⚡ React + Vite Starter

A **lightweight, blazing-fast React setup powered by Vite** with Hot Module Replacement (HMR) and modern linting support.

Perfect for building **modern, scalable frontend applications** with a minimal and clean configuration.

---

## 🚀 Features

✨ Lightning-fast development with **Vite**  
⚛️ **React** with Fast Refresh  
🔥 **Hot Module Replacement (HMR)** for instant updates  
🧹 **ESLint** for clean and consistent code  
📦 Optimized build system  
🛠 Easy plugin support

---

## 📂 Project Structure

```
project-name
│
├── public/          # Static assets
├── src/
│   ├── assets/      # Images, icons, etc.
│   ├── components/  # Reusable components
│   ├── App.jsx      # Main App component
│   ├── main.jsx     # Entry point
│
├── .env.example     # Example environment variables
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## ⚙️ Installation

Clone the repository and install dependencies.

```bash
git clone https://github.com/your-username/your-project.git
cd your-project
npm install
```

---

## 🔑 Environment Variables

This project uses environment variables for API configuration.

An example file **`.env.example`** is already included in the project.

---

### Step 1 — Create your TMDB API Key

1. **Sign up** for a free account at [TMDB Signup](https://www.themoviedb.org/signup)
2. **Verify your email**
3. **Log in** at [TMDB Login](https://www.themoviedb.org/login)
4. Go to [TMDB Developer Documentation](https://developer.themoviedb.org/docs/getting-started)
5. **Create an API key** for personal/self-practice purposes
6. Copy the API key

---

### Step 2 — Create a `.env` file

Copy the example file:

```bash
cp .env.example .env
```

Or manually create a file named `.env` in the root directory.

### Step 3 — Add your API key to `.env`

Update your `.env` file:

```
VITE_TMDB_API_KEY=your_actual_tmdb_api_key
```

⚠️ Replace `your_actual_tmdb_api_key` with the key you created.  
⚠️ The `.env` file should **not be committed to GitHub**.

---

## 🧑‍💻 Development

Start the development server:

```bash
npm run dev
```

Your app will run at:

```
http://localhost:5173
```

With **Hot Module Replacement**, changes appear instantly without refreshing the page.

---

## 📦 Build for Production

Create an optimized production build:

```bash
npm run build
```

Preview the build locally:

```bash
npm run preview
```

---

## ⚛️ React Plugins

Two official plugins are available for React Fast Refresh.

### 1️⃣ Babel Based Plugin

```
@vitejs/plugin-react
```

Uses **Babel** for transformation and Fast Refresh.

### 2️⃣ SWC Based Plugin

```
@vitejs/plugin-react-swc
```

Uses **SWC**, which is faster than Babel in many cases.

---

## 🧠 React Compiler

The **React Compiler** is not enabled by default because it can affect development and build performance.

To enable it, follow the official guide:

https://react.dev/learn/react-compiler/installation

---

## 🧹 ESLint Configuration

For production-level projects, it is recommended to use:

- **TypeScript**
- **Type-aware ESLint rules**
- **typescript-eslint**

You can start with the official **React + TypeScript template**:

https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts

---

## 🛠 Tech Stack

- ⚛️ React
- ⚡ Vite
- 🧹 ESLint
- 📦 Node.js

---

## 📸 Why Vite?

| Feature            | Benefit                     |
| ------------------ | --------------------------- |
| Instant Dev Server | No long startup times       |
| HMR                | Updates without page reload |
| Optimized Build    | Fast production builds      |
| Modern Tooling     | ES Modules support          |

---

## 💡 Recommended Extensions

For better development experience:

- ESLint
- Prettier
- ES7+ React Snippets
- Tailwind IntelliSense (if using Tailwind)

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Open a Pull Request

---

## 📄 License

MIT License © 2026
