"use client"

import { useEffect, useState } from "react"
import TaskInput from "../components/TaskInput"
import TaskList from "../components/TaskList"
import { Task } from "../types/task"

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])

  // ✅ ① 起動時：localStorage から読み込む
  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks")
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks))
    }
  }, [])

  // ✅ ② 変更時：localStorage に保存
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks))
  }, [tasks])

  // 以下は今までの追加・削除・編集処理
  const handleAdd = (text: string) => {
    setTasks([...tasks, { text, done: false }])
  }

  const handleDelete = (index: number) => {
    const newTasks = [...tasks]
    newTasks.splice(index, 1)
    setTasks(newTasks)
  }

  const handleToggle = (index: number) => {
    const newTasks = [...tasks]
    newTasks[index].done = !newTasks[index].done
    setTasks(newTasks)
  }

  const handleEdit = (index: number, newText: string) => {
    const newTasks = [...tasks]
    newTasks[index].text = newText
    setTasks(newTasks)
  }

  return (
    <main style={{ padding: "20px", textAlign: "center" }}>
      <h1>タスク管理アプリ</h1>
      <TaskInput onAdd={handleAdd} />
      <TaskList
        tasks={tasks}
        handleDelete={handleDelete}
        handleToggle={handleToggle}
        handleEdit={handleEdit}
      />
    </main>
  )
}
