import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface Props {
  onAdd: (title: string) => void;
}

export function TaskInput({ onAdd }: Props) {
  const [value, setValue] = useState("");

  const handleAdd = () => {
    if (!value.trim()) return;
    onAdd(value);
    setValue("");
  };

  return (
    <div className="flex gap-2">
      <Input
        placeholder="Add new task..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
      />
      <Button onClick={handleAdd}>Add</Button>
    </div>
  );
}
