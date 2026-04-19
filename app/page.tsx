'use client';
import Image from "next/image";
import { useState } from "react";
import "./globals.css";
import styles from "./page.module.css";

 
type task ={
  id: number;
  text: string;
  done: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<task[]>([]);
  const [newTask, setNewTask] = useState("");


  const addTodo = () => {
    if (newTask.trim() !== "") {
      setTasks([...tasks, { id: Date.now(), text: newTask, done: false }]);
      setNewTask("");
    }
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  type Filter = "all" | "completed" | "pending";
  const [filter, setFilter] = useState<Filter>("all");

 const visibleTodos = tasks.filter((task) => {
    if (filter === "pending") return !task.done;
    if (filter === "completed")   return task.done;
    return true; 
  });

    const remaining = tasks.filter((t) => !t.done).length;

    function toggleTodo(id: number) {
    setTasks(
      tasks.map((task) =>
        task.id === id
          ? { ...task, done: !task.done } 
          : task                           
      )
    );
  }

  return (
    <>
    <div className={styles.page}>
      <div className={styles.card}>

        
        <h1 className={styles.title}>My Todo List</h1>
        <p className={styles.subtitle}>
          {remaining} task{remaining !== 1 ? "s" : ""} remaining
        </p>

        {/* Input — type a task and press Enter or click Add */}
        <div className={styles.inputRow}>
          <input
            className={styles.input}
            type="text"
            placeholder="What needs to be done?"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") addTodo();
            }}
          />
          <button className={styles.addBtn} onClick={addTodo}>
            Add
          </button>
        </div>

       <div className={styles.filters}>
          {(["all", "pending", "completed"] as Filter[]).map((f) => (
            <button
              key={f}
              className={styles.filterBtn + (filter === f ? " " + styles.filterActive : "")}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        <br />

        {/* The todo list */}
        <ul className={styles.list}>

          {/* Empty state message */}
          {visibleTodos.length === 0 && (
            <li className={styles.empty}>
              {filter === "completed"   ? "Nothing completed yet."  :
               filter === "pending" ? "All tasks are done!"     :
               "Add your first task above."}
            </li>
          )}

          {/* One row per todo */}
          {visibleTodos.map((todo) => (
            <li key={todo.id} className={styles.item}>

              {/* Circle button — click to mark done */}
              <button
                className={styles.check + (todo.done ? " " + styles.checkDone : "")}
                onClick={() => toggleTodo(todo.id)}
              >
                {todo.done ? "+" : ""}
              </button>

              {/* Task text — struck through when done */}
              <span className={styles.text + (todo.done ? " " + styles.textDone : "")}>
                {todo.text}
              </span>

              {/* Delete button */}
              <button
                className={styles.deleteBtn}
                onClick={() => deleteTask(todo.id)}
              >
                x
              </button>

            </li>
          ))}
        </ul>

      </div>
    </div>
    </>
  );
}
