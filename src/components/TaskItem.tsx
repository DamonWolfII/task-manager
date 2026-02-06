import { Button } from "@/components/ui/button";

interface Props {
  id: number;
  title: string;
  completed: boolean;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
}

export function TaskItem({ id, title, completed, onToggle, onDelete }: Props) {
  return (
    <div className="flex items-center justify-between p-3 border rounded-lg">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />
        <span className={completed ? "line-through text-gray-500" : ""}>
          {title}
        </span>
      </div>
      <Button variant="destructive" size="sm" onClick={() => onDelete(id)}>
        Delete
      </Button>
    </div>
  );
}
