import { useState } from "react"
import { Task } from "../types/task"

type Props = {
  task: Task
  index: number
  handleDelete: (index: number) => void
  handleToggle: (index: number) => void
  handleEdit: (index: number, newText: string) => void
}

export default function TaskItem({ task, index, handleDelete, handleToggle, handleEdit }: Props) {
  const [isEditing, setIsEditing] = useState(false)
  const [editInput, setEditInput] = useState(task.text)

  const saveEdit = () => {
    if (!editInput.trim()) return
    handleEdit(index, editInput)
    setIsEditing(false)
  }

  return (
    <li
      style={{
        marginBottom: "15px",
        display: "flex",
        alignItems: "center",
      }}
    >
      <input
        type="checkbox"
        checked={task.done}
        onChange={() => handleToggle(index)}
        style={{ marginRight: "10px" }}
      />

      {isEditing ? (
        <>
          <input
            type="text"
            value={editInput}
            onChange={(e) => setEditInput(e.target.value)}
            style={{ padding: "6px", fontSize: "16px", flex: 1 }}
          />
          <button onClick={saveEdit} style={{ marginLeft: "10px" }}>
            保存
          </button>
          <button onClick={() => setIsEditing(false)} style={{ marginLeft: "10px" }}>
            キャンセル
          </button>
        </>
      ) : (
        <>
          <span
            style={{
              textDecoration: task.done ? "line-through" : "none",
              fontSize: "18px",
              flex: 1,
            }}
          >
            {task.text}
          </span>
          <button onClick={() => setIsEditing(true)} style={{ marginLeft: "10px" }}>
            編集
          </button>
        </>
      )}

      <button onClick={() => handleDelete(index)} style={{ marginLeft: "10px" }}>
        削除
      </button>
    </li>
  )
}
