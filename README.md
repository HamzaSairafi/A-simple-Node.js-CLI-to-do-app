# 📌 Todo CLI App (Node.js)

A simple and lightweight **Command Line Interface (CLI)** application built with **Node.js** to manage your daily tasks.

This app allows you to **add, list, complete, and delete tasks** directly from your terminal using a JSON file as storage.

---

# 🚀 Features

- ➕ Add new tasks
- 📋 View all tasks
- ✅ Mark tasks as completed
- ❌ Delete tasks
- 🧹 Clear all tasks
- 💾 Persistent storage using JSON file

---

# 🛠️ Tech Stack

- Node.js
- Built-in modules:
    - `fs` (File System)
    - `path`

---

# 📂 Project Structure

```bash
todo-cli/
│── index.js       # Main CLI logic
│── tasks.json     # Stores tasks
│── package.json   # Project configuration
```

---

# ⚙️ Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
```

2. Navigate into the project:
```bash
cd todo-cli
```

3. Install dependencies (optional):
```bash
npm install
```

> No external dependencies are required.

---

# ▶️ Usage

Run the app using:

```bash
node index.js <command>
```

---

# 📌 Available Commands

## ➕ Add a Task
```bash
node index.js add "Your task here"
```

---

## 📋 List Tasks
```bash
node index.js list
```

Example output:
```bash
Your Tasks:
[ ] 1. Learn Node
[✅] 2. Build CLI app
```

---

## ✅ Mark Task as Done
```bash
node index.js done <id>
```

Example:
```bash
node index.js done 1
```

---

## ❌ Delete a Task
```bash
node index.js delete <id>
```

---

## 🧹 Clear All Tasks
```bash
node index.js clear
```

---

## ❓ Help
```bash
node index.js help
```

---

# 💡 How It Works

- Tasks are stored in `tasks.json`
- Each task has:

```json
{
  "id": 1,
  "text": "Sample task",
  "done": false
}
```

- The app:
    - Reads tasks using `fs.readFileSync`
    - Writes tasks using `fs.writeFileSync`
    - Uses `JSON.parse` and `JSON.stringify` for data conversion

---

# ⚠️ Notes

- Task IDs are auto-incremented
- Deleting tasks does not reset IDs
- Input validation is basic (can be improved)

---

# 🔮 Future Improvements

- ✏️ Edit/update tasks
- 📅 Add due dates
- ⭐ Priority levels
- 🎨 Colored CLI output (using `chalk`)
- 📦 Command parsing with `commander`
- 🤖 Interactive CLI (using `inquirer`)
- 🗄️ Replace JSON with a real database (PostgreSQL / Prisma)

---

# 👨‍💻 Author

**Hamza Sairafi**  
Computer Science Student @ Umm Al-Qura University  
Interested in Backend Development & Data Analytics

---

# 📄 License

This project is open-source and available under the **MIT License**.
