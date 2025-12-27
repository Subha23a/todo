// App.jsx
import { useEffect, useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./Style.css";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  const [text, setText] = useState("");
  const [category, setCategory] = useState("Work");
  const [priority, setPriority] = useState("Medium");
  const [dueDate, setDueDate] = useState("");
  const [search, setSearch] = useState("");
  const [dark, setDark] = useState(false);
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text) return;

    if (editId) {
      setTodos(
        todos.map((todo) =>
          todo.id === editId
            ? { ...todo, text, category, priority, dueDate }
            : todo
        )
      );
      setEditId(null);
    } else {
      setTodos([
        ...todos,
        {
          id: Date.now(),
          text,
          category,
          priority,
          dueDate,
          completed: false,
        },
      ]);
    }

    setText("");
    setCategory("Work");
    setPriority("Medium");
    setDueDate("");
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const editTodo = (todo) => {
    setEditId(todo.id);
    setText(todo.text);
    setCategory(todo.category);
    setPriority(todo.priority);
    setDueDate(todo.dueDate);
  };

  const filteredTodos = todos.filter((todo) =>
    todo.text.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className={dark ? "bg-dark text-light min-vh-100" : "bg-light min-vh-100"} style={{width:"1300px"}}>
      <div className="container py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>Advanced Todo Manager</h2>
          <button
            className="btn btn-outline-secondary"
            onClick={() => setDark(!dark)}
          >
            {dark ? "Light Mode" : "Dark Mode"}
          </button>
        </div>

        {/* Add / Edit Form */}
        <form onSubmit={handleSubmit} className="card p-3 mb-4">
          <div className="row g-2">
            <div className="col-md-4">
              <input
                className="form-control"
                placeholder="Todo title"
                value={text}
                onChange={(e) => setText(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Work</option>
                <option>Personal</option>
                <option>Study</option>
              </select>
            </div>

            <div className="col-md-2">
              <select
                className="form-select"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
            </div>

            <div className="col-md-2">
              <input
                type="date"
                className="form-control"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
              />
            </div>

            <div className="col-md-2">
              <button className="btn btn-primary w-100">
                {editId ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </form>

        {/* Search */}
        <input
          className="form-control mb-3"
          placeholder="Search todos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {/* Todo List */}
        <div className="row">
          {filteredTodos.map((todo) => (
            <div className="col-md-6" key={todo.id}>
              <div
                className={`card mb-3 ${
                  todo.completed ? "border-success" : ""
                }`}
              >
                <div className="card-body">
                  <h5
                    style={{
                      textDecoration: todo.completed
                        ? "line-through"
                        : "none",
                    }}
                  >
                    {todo.text}
                  </h5>

                  <p className="mb-1">
                    <strong>Category:</strong> {todo.category}
                  </p>
                  <p className="mb-1">
                    <strong>Priority:</strong> {todo.priority}
                  </p>
                  <p className="mb-2">
                    <strong>Due:</strong> {todo.dueDate || "Not set"}
                  </p>

                  <div className="d-flex gap-2">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => editTodo(todo)}
                    >
                      Edit
                    </button>

                    <button
                      className="btn btn-sm btn-outline-success"
                      onClick={() => toggleTodo(todo.id)}
                    >
                      {todo.completed ? "Undo" : "Complete"}
                    </button>

                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}











// import { useEffect, useState } from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Style.css";

// export default function App() {
//   const [todos, setTodos] = useState(() => {
//     const saved = localStorage.getItem("todos");
//     return saved ? JSON.parse(saved) : [];
//   });

//   const [text, setText] = useState("");
//   const [category, setCategory] = useState("Work");
//   const [priority, setPriority] = useState("Medium");
//   const [dueDate, setDueDate] = useState("");
//   const [search, setSearch] = useState("");
//   const [dark, setDark] = useState(false);

 
//   const [editingId, setEditingId] = useState(null);
//   const [editText, setEditText] = useState("");
//   const [editCategory, setEditCategory] = useState("Work");
//   const [editPriority, setEditPriority] = useState("Medium");
//   const [editDueDate, setEditDueDate] = useState("");

//   useEffect(() => {
//     localStorage.setItem("todos", JSON.stringify(todos));
//   }, [todos]);

//   useEffect(() => {
//     const savedTheme = localStorage.getItem("theme");
//     if (savedTheme === "dark") setDark(true);
//   }, []);

//   useEffect(() => {
//     localStorage.setItem("theme", dark ? "dark" : "light");
//     document.documentElement.setAttribute("data-bs-theme", dark ? "dark" : "light");
//   }, [dark]);

//   const addTodo = (e) => {
//     e.preventDefault();
//     if (!text) return;

//     setTodos([
//       ...todos,
//       {
//         id: Date.now(),
//         text,
//         category,
//         priority,
//         dueDate,
//         completed: false,
//       },
//     ]);

//     setText("");
//     setCategory("Work");
//     setPriority("Medium");
//     setDueDate("");
//   };

//   const startEdit = (todo) => {
//     setEditingId(todo.id);
//     setEditText(todo.text);
//     setEditCategory(todo.category);
//     setEditPriority(todo.priority);
//     setEditDueDate(todo.dueDate || "");
//   };

//   const saveEdit = (e) => {
//     e.preventDefault();
//     if (!editText) return;

//     setTodos((prev) =>
//       prev.map((todo) =>
//         todo.id === editingId
//           ? {
//               ...todo,
//               text: editText,
//               category: editCategory,
//               priority: editPriority,
//               dueDate: editDueDate,
//             }
//           : todo
//       )
//     );

//     setEditingId(null);
//     setEditText("");
//     setEditCategory("Work");
//     setEditPriority("Medium");
//     setEditDueDate("");
//   };

//   const cancelEdit = () => {
//     setEditingId(null);
//     setEditText("");
//     setEditCategory("Work");
//     setEditPriority("Medium");
//     setEditDueDate("");
//   };

//   const toggleTodo = (id) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id ? { ...todo, completed: !todo.completed } : todo
//       )
//     );
//   };

//   const deleteTodo = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//     if (editingId === id) {
//       cancelEdit();
//     }
//   };

//   const filteredTodos = todos.filter((todo) =>
//     todo.text.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div className="min-vh-100">
//       <div className="container py-4">
//         <div className="d-flex justify-content-between align-items-center mb-4">
//           <h2>Advanced Todo Manager</h2>
//           <button
//             className="btn btn-outline-secondary"
//             onClick={() => setDark(!dark)}
//           >
//             {dark ? "☀️ Light Mode" : "🌙 Dark Mode"}
//           </button>
//         </div>

     
//         <form onSubmit={addTodo} className="card p-3 mb-4">
//           <div className="row g-2">
//             <div className="col-md-4">
//               <input
//                 className="form-control"
//                 placeholder="Todo title"
//                 value={text}
//                 onChange={(e) => setText(e.target.value)}
//                 required
//               />
//             </div>

//             <div className="col-md-2">
//               <select
//                 className="form-select"
//                 value={category}
//                 onChange={(e) => setCategory(e.target.value)}
//               >
//                 <option>Work</option>
//                 <option>Personal</option>
//                 <option>Study</option>
//               </select>
//             </div>

//             <div className="col-md-2">
//               <select
//                 className="form-select"
//                 value={priority}
//                 onChange={(e) => setPriority(e.target.value)}
//               >
//                 <option>High</option>
//                 <option>Medium</option>
//                 <option>Low</option>
//               </select>
//             </div>

//             <div className="col-md-2">
//               <input
//                 type="date"
//                 className="form-control"
//                 value={dueDate}
//                 onChange={(e) => setDueDate(e.target.value)}
//               />
//             </div>

//             <div className="col-md-2">
//               <button className="btn btn-primary w-100" type="submit">
//                 Add Todo
//               </button>
//             </div>
//           </div>
//         </form>

       
//         <input
//           className="form-control mb-3"
//           placeholder="Search todos..."
//           value={search}
//           onChange={(e) => setSearch(e.target.value)}
//         />

//         <div className="row">
//           {filteredTodos.length === 0 ? (
//             <div className="col-12">
//               <div className="text-center py-5">
//                 <h5>No todos found</h5>
//                 <p className="text-muted">
//                   {search ? "Try adjusting your search" : "Add a todo to get started"}
//                 </p>
//               </div>
//             </div>
//           ) : (
//             filteredTodos.map((todo) => (
//               <div className="col-md-6" key={todo.id}>
//                 {editingId === todo.id ? (
                 
//                   <form onSubmit={saveEdit} className="card mb-3 border-primary">
//                     <div className="card-body">
//                       <div className="row g-2 align-items-end">
//                         <div className="col-8">
//                           <input
//                             className="form-control"
//                             placeholder="Todo title"
//                             value={editText}
//                             onChange={(e) => setEditText(e.target.value)}
//                             autoFocus
//                             required
//                           />
//                         </div>
//                         <div className="col-2">
//                           <select
//                             className="form-select form-select-sm"
//                             value={editCategory}
//                             onChange={(e) => setEditCategory(e.target.value)}
//                           >
//                             <option>Work</option>
//                             <option>Personal</option>
//                             <option>Study</option>
//                           </select>
//                         </div>
//                         <div className="col-2">
//                           <select
//                             className="form-select form-select-sm"
//                             value={editPriority}
//                             onChange={(e) => setEditPriority(e.target.value)}
//                           >
//                             <option>High</option>
//                             <option>Medium</option>
//                             <option>Low</option>
//                           </select>
//                         </div>
//                       </div>
//                       <div className="row g-1 mt-2">
//                         <div className="col-6">
//                           <input
//                             type="date"
//                             className="form-control form-control-sm"
//                             value={editDueDate}
//                             onChange={(e) => setEditDueDate(e.target.value)}
//                           />
//                         </div>
//                         <div className="col-6">
//                           <div className="d-flex gap-1">
//                             <button className="btn btn-sm btn-primary flex-fill" type="submit">
//                               Save
//                             </button>
//                             <button
//                               className="btn btn-sm btn-outline-secondary"
//                               type="button"
//                               onClick={cancelEdit}
//                             >
//                               Cancel
//                             </button>
//                           </div>
//                         </div>
//                       </div>
//                     </div>
//                   </form>
//                 ) : (
                 
//                   <div
//                     className={`card mb-3 ${
//                       todo.completed ? "border-success bg-success-subtle" : "border-secondary-subtle"
//                     }`}
//                   >
//                     <div className="card-body">
//                       <div className="d-flex justify-content-between align-items-start mb-2">
//                         <h5
//                           className={`mb-0 flex-grow-1 me-2 ${
//                             todo.completed ? "text-decoration-line-through text-success-emphasis" : ""
//                           }`}
//                         >
//                           {todo.text}
//                         </h5>
//                         <div className="btn-group btn-group-sm" role="group">
//                           <button
//                             className="btn btn-outline-primary"
//                             onClick={() => startEdit(todo)}
//                             title="Edit todo"
//                           >
//                             ✏️
//                           </button>
//                           <button
//                             className="btn btn-outline-danger"
//                             onClick={() => deleteTodo(todo.id)}
//                             title="Delete todo"
//                           >
//                             🗑️
//                           </button>
//                         </div>
//                       </div>

//                       <div className="row g-2 text-small mb-2">
//                         <div className="col-4">
//                           <span className="badge bg-secondary">{todo.category}</span>
//                         </div>
//                         <div className="col-4">
//                           <span
//                             className={`badge ${
//                               todo.priority === "High"
//                                 ? "bg-danger"
//                                 : todo.priority === "Medium"
//                                 ? "bg-warning"
//                                 : "bg-success"
//                             }`}
//                           >
//                             {todo.priority}
//                           </span>
//                         </div>
//                         <div className="col-4">
//                           <small className="text-muted">
//                             Due: {todo.dueDate || "No date"}
//                           </small>
//                         </div>
//                       </div>

//                       <button
//                         className={`btn btn-sm ${
//                           todo.completed
//                             ? "btn-outline-success"
//                             : "btn-outline-success border-success-subtle"
//                         }`}
//                         onClick={() => toggleTodo(todo.id)}
//                       >
//                         {todo.completed ? "✅ Completed" : "✅ Mark Complete"}
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }
