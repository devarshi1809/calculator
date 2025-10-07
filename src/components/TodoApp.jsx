import React, { useState, useEffect } from 'react'

function TodoItem({ item, onDelete, onEdit }) {
  return (
    <div className="todo-item">
      <div className="todo-text">{item.text}</div>
      <div className="todo-actions">
        <button className="icon edit" onClick={() => onEdit(item.id)}>Edit</button>
        <button className="icon del" onClick={() => onDelete(item.id)}>Delete</button>
      </div>
    </div>
  )
}

export default function TodoApp() {
  const [tasks, setTasks] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('tasks') || '[]')
    } catch {
      return []
    }
  })
  const [text, setText] = useState('')
  const [editingId, setEditingId] = useState(null)

  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks))
  }, [tasks])

  function addOrUpdate(e) {
    e.preventDefault()
    if (!text.trim()) return
    if (editingId) {
      setTasks(tasks.map(t => t.id === editingId ? { ...t, text: text.trim() } : t))
      setEditingId(null)
    } else {
      setTasks([{ id: Date.now().toString(), text: text.trim() }, ...tasks])
    }
    setText('')
  }

  function handleDelete(id) {
    setTasks(tasks.filter(t => t.id !== id))
    if (editingId === id) setEditingId(null)
  }

  function handleEdit(id) {
    const t = tasks.find(x => x.id === id)
    if (!t) return
    setText(t.text)
    setEditingId(id)
  }

  return (
    <div className="todo-app">
      <form className="todo-form" onSubmit={addOrUpdate}>
        <input
          className="todo-input"
          placeholder="What is the task today?"
          value={text}
          onChange={e => setText(e.target.value)}
        />
        <button className="add-btn" type="submit">{editingId ? 'Update' : 'Add Task'}</button>
      </form>

      <div className="todo-list">
        {tasks.length === 0 && <div className="empty">No tasks yet</div>}
        {tasks.map(task => (
          <TodoItem key={task.id} item={task} onDelete={handleDelete} onEdit={handleEdit} />
        ))}
      </div>
    </div>
  )
}
