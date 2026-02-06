import { TaskItem } from "./TaskItem";

interface Task {
  id: number;
  title: string;
  completed: boolean;
}

interface Props {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TaskList({ tasks, onToggle, onDelete }: Props) {
  return (
    <div className="flex flex-col gap-3 mt-4">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          id={task.id}
          title={task.title}
          completed={task.completed}
          onToggle={onToggle}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
