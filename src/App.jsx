import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTask, toggleDone, editTask, deleteTask, setFilter } from "./store";

function AddTask() {
  const [desc, setDesc] = useState("");
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!desc.trim()) return;
    dispatch(addTask({ id: Date.now(), description: desc.trim(), isDone: false }));
    setDesc("");
  };

  return (
    <div style={{ marginBottom: 20 }}>
      <input
        type="text"
        placeholder="Add new task..."
        value={desc}
        onChange={e => setDesc(e.target.value)}
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
}

function Task({ task }) {
  const dispatch = useDispatch();
  const [editing, setEditing] = useState(false);
  const [editDesc, setEditDesc] = useState(task.description);

  const handleSave = () => {
    if (!editDesc.trim()) return;
    dispatch(editTask({ id: task.id, description: editDesc.trim() }));
    setEditing(false);
  };

  return (
    <div className="task-item">
      <input
        type="checkbox"
        checked={task.isDone}
        onChange={() => dispatch(toggleDone(task.id))}
      />
      {editing ? (
        <>
          <input
            type="text"
            value={editDesc}
            onChange={e => setEditDesc(e.target.value)}
            style={{ marginLeft: 8, flex: 1 }}
          />
          <button onClick={handleSave}>Save</button>
          <button onClick={() => setEditing(false)} style={{ marginLeft: 5 }}>Cancel</button>
        </>
      ) : (
        <>
          <span
            onDoubleClick={() => setEditing(true)}
            className={task.isDone ? "task-done" : ""}
            style={{ marginLeft: 8, flex: 1, cursor: "pointer" }}
            title="Double-click to edit"
          >
            {task.description}
          </span>
          <button onClick={() => dispatch(deleteTask(task.id))}>Delete</button>
        </>
      )}
    </div>
  );
}

function ListTask() {
  const { tasks, filter } = useSelector(state => state.tasks);
  const dispatch = useDispatch();

  let filteredTasks = tasks;
  if (filter === "done") filteredTasks = tasks.filter(t => t.isDone);
  else if (filter === "notdone") filteredTasks = tasks.filter(t => !t.isDone);

  return (
    <div>
      <div style={{ marginBottom: 15 }}>
        <button
          className={`filter-btn ${filter === "all" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("all"))}
        >
          All
        </button>
        <button
          className={`filter-btn ${filter === "done" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("done"))}
        >
          Done
        </button>
        <button
          className={`filter-btn ${filter === "notdone" ? "active" : ""}`}
          onClick={() => dispatch(setFilter("notdone"))}
        >
          Not Done
        </button>
      </div>
      {filteredTasks.length === 0 ? (
        <p>No tasks to show.</p>
      ) : (
        filteredTasks.map(task => <Task key={task.id} task={task} />)
      )}
    </div>
  );
}

export default function App() {
  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h1>To-Do App with Redux Toolkit</h1>
      <AddTask />
      <ListTask />
    </div>
  );
}
