import { useState } from "react"

type Props = {
  onAdd: (text: string) => void
}

export default function TaskInput({ onAdd }: Props) {
  const [input, setInput] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() === "") return
    onAdd(input.trim())
    setInput("")
  }

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="タスクを入力"
        style={{
          padding: "10px",
          fontSize: "16px",
          width: "300px",
          marginRight: "10px",
        }}
      />
      <button
        type="submit"
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
        }}
      >
        追加
      </button>
    </form>
  )
}
