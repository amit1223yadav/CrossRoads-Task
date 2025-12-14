# 🎯 Redux CRUD Dashboard

> A modern, fully responsive React + TypeScript application demonstrating CRUD operations with Redux Toolkit, real-world data from JSONPlaceholder, and seamless light/dark theme switching.

---

## ✨ Features

- 📋 **Full CRUD Operations** – Create, Read, Update, Delete users in Redux state
- 🌐 **Live API Integration** – Fetches real-world user data from JSONPlaceholder
- 🔍 **Smart Search** – Filter users by name, email, city, phone, or company
- 🌗 **Dark/Light Theme** – Toggle theme with persistent localStorage
- 📱 **Fully Responsive** – Optimized for desktop, tablet, and mobile
- 🧩 **Redux Toolkit** – Modern state management with slices and async thunks
- 🎨 **Clean UI** – Modern card-based design with sticky table headers
- ⚡ **Fast Dev Experience** – Vite + HMR for instant feedback

---

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/redux-crud-dashboard.git
cd redux-crud-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### 4. Build for Production

```bash
npm run build
```

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| ⚛️ React 18 | UI framework |
| 🔷 TypeScript | Type safety |
| ⚡ Vite | Build tool & dev server |
| 🗂️ Redux Toolkit | State management |
| 🌐 Axios | API client |
| 🎨 CSS Variables | Theming |
| 🎭 React Icons | Icon library |

---

## 📂 Project Structure

```
src/
├── components/
│   ├── Header.tsx          # Theme toggle & Add User button
│   ├── DashboardTable.tsx  # User table with search & actions
│   └── PostForm.tsx        # Add/Edit modal form
├── features/
│   └── postsSlice.ts       # Redux slice with async load & CRUD
├── services/
│   └── api.ts              # Axios API client
├── store/
│   └── store.ts            # Redux store config
├── App.tsx                 # Main app component
├── App.css                 # Global styles & theme variables
└── main.tsx                # React entry point
```

---

## 🎮 Usage

### 🔎 Search Users
Type in the search box to filter the table by any field (name, email, city, phone, company).

### ➕ Add New User
1. Click **Add User** button
2. Fill in the form (Name & Email required)
3. Click **Save**

### ✏️ Edit User
1. Click **Edit** on any row
2. Modify the fields
3. Click **Save**

### 🗑️ Delete User
Click **Delete** on any row to remove it from the table.

### 🌗 Toggle Theme
Click the **Light Mode** / **Dark Mode** button to switch themes. Your preference is saved automatically.

---

## 📦 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🌐 API Reference

This project uses [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for mock user data:

- `GET /users` – Fetch all users

All CRUD operations (Create, Update, Delete) are handled **locally in Redux** for instant feedback.

---

## 📱 Responsive Design

- **Desktop** (>900px): Multi-column layout, full toolbar
- **Tablet** (640px–900px): Stacked header, compact buttons
- **Mobile** (<640px): Full-width buttons, horizontal table scroll, optimized padding

---

## 🤝 Contributing

Contributions are welcome! Please open an issue or submit a pull request.

---

## 📄 License

MIT License – feel free to use this project for learning or production.

---

## 👨‍💻 Author

Built with ❤️ by **Amit Yadav**

---

## 🙏 Acknowledgments

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for free mock API
- [Redux Toolkit](https://redux-toolkit.js.org/) for elegant state management
- [Vite](https://vitejs.dev/) for blazing-fast builds
