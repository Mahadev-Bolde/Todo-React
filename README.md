# Todo Application

A modern React-based todo application built with Vite, featuring a clean UI powered by Tailwind CSS. This application allows users to manage their daily tasks with full CRUD operations and additional utilities.

## Features

### Core Functionality
- ✅ **Add Tasks** - Create new todo items with a simple input field
- ✏️ **Edit Tasks** - Modify existing tasks using a prompt dialog
- 🗑️ **Delete Tasks** - Remove tasks from the list
- 🔤 **Case Conversion** - Convert individual or all tasks to uppercase
- ✨ **Mark as Done** - Visually mark all tasks as completed with a strikethrough effect

### UI/UX Features
- Responsive design using Tailwind CSS
- Intuitive button-based controls
- Real-time input handling
- Clean and modern interface
- Color-coded action buttons (Green for Edit, Red for Delete, Gray for Format)

## Component Documentation

### `Todo` Component

#### Overview
The `Todo` component is a React functional component that manages a complete todo list application with state management using React hooks.

#### State Management

```javascript
const [todo, setTodo] = useState("");           // Current input value
const [todos, setTodos] = useState(["run"]);    // Array of todo items
const [allDoneClass, setAllDoneClass] = useState(""); // CSS class for "done" state
```

#### Methods

##### `handleAddTodo()`
Adds a new todo to the list and clears the input field.
- Spreads previous todos and appends the new todo
- Resets the input field

```javascript
setTodos((prev) => [...prev, todo]);
setTodo("");
```

##### `handleDelete(idx)`
Removes a todo item at the specified index.
- Filters out the todo at the given index
- Also filters out empty items

```javascript
setTodos([...todos.filter((item, i) => idx != i && item)]);
```

##### `handleEdit(idx)`
Edits a todo item using a browser prompt dialog.
- Displays current todo text in the prompt
- Updates the todo at the specified index
- Trims whitespace from new input

```javascript
let newText = prompt("Enter task: ", todos[idx]);
let newarr = todos.map((t, i) => (i == idx ? newText.trim() : t));
setTodos(newarr);
```

##### `handleUpperCaseAll()`
Converts all todos to uppercase.

```javascript
setTodos(todos.map((td) => td.toUpperCase()));
```

##### `handleUppercaseOne(idx)`
Converts a single todo at the specified index to uppercase.

```javascript
setTodos((prevTodos) =>
  prevTodos.map((t, i) => (i == idx ? t.toUpperCase() : t))
);
```

##### `markAsaDoneAll()`
Applies a CSS class to mark all todos as done (visual effect only).

```javascript
setAllDoneClass("text-gray-600");
```

#### JSX Structure

**Input Section:**
- Text input for entering new tasks
- Add button to submit new tasks

**Todo List Section:**
- Displays all current todos
- Each todo item includes three action buttons:
  - **Edit** (Green) - Modify the task
  - **Delete** (Red) - Remove the task
  - **UpperCase One** (Gray) - Convert to uppercase

**Utility Buttons:**
- **UpperCase All** - Convert all tasks to uppercase
- **Mark as Done All** - Apply strikethrough styling to all tasks

#### Styling

Uses Tailwind CSS utility classes:
- Container: `w-full h-screen flex flex-col items-center justify-start`
- Input: `bg-gray-400 rounded-lg px-8 py-2`
- Add Button: `bg-blue-500 text-white rounded-lg`
- Edit Button: `bg-green-400 text-white`
- Delete Button: `bg-red-700 text-white`
- Utility Buttons: `bg-gray-700 text-white`
- Done Text Class: `text-gray-600` (creates strikethrough appearance)

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Steps

1. Navigate to the project directory:
```bash
cd frontend/Frontend-Code/todoProject
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Build for production:
```bash
npm run build
```

## Technology Stack

- **React** - UI library for building components
- **Vite** - Fast build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (ES6+)** - Modern JavaScript with hooks

## Project Structure

```
todoProject/
├── src/
│   ├── components/
│   │   └── Todo.jsx          # Main todo component
│   ├── App.jsx               # Root component
│   ├── App.css               # Application styles
│   ├── main.jsx              # Entry point
│   └── index.css             # Global styles
├── public/                    # Static assets
├── package.json              # Dependencies and scripts
├── vite.config.js            # Vite configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── postcss.config.mjs        # PostCSS configuration
└── README.md                 # This file
```

## Usage Example

```jsx
import Todo from './components/Todo';

function App() {
  return (
    <div className="App">
      <Todo />
    </div>
  );
}

export default App;
```

## Notes & Improvements

### Current Implementation
- Initial todo item: `"run"` (pre-populated for demonstration)
- Uses browser's native `prompt()` for editing
- Real-time state updates with React hooks
- Functional component with hooks pattern

### Potential Enhancements
- Persist todos using localStorage
- Replace prompt dialog with a modal component
- Add todo filtering (All, Active, Completed)
- Implement todo priority levels
- Add due dates and categories
- Add local storage persistence
- Implement undo/redo functionality
- Add keyboard shortcuts
- Improve accessibility (ARIA labels)
- Add animation transitions

## Browser Compatibility

Works on all modern browsers that support:
- ES6+ JavaScript
- React 18+
- CSS Grid and Flexbox

## License

This is a learning project for interview preparation.

---

## React + Vite Setup Information

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

### React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

### Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
