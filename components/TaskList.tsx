import TaskItem from "./TaskItem"
import { Task } from "../types/task"

type Props = {
  tasks: Task[]
  handleDelete: (index: number) => void
  handleToggle: (index: number) => void
  handleEdit: (index: number, newText: string) => void
}

export default function TaskList({ tasks, handleDelete, handleToggle, handleEdit }: Props) {
  return (
    <ul style={{ width: "100%", maxWidth: "500px", margin: "0 auto" }}>
      {tasks.map((task, index) => (
        <TaskItem
          key={index}
          task={task}
          index={index}
          handleDelete={handleDelete}
          handleToggle={handleToggle}
          handleEdit={handleEdit}
        />
      ))}
    </ul>
  )
}