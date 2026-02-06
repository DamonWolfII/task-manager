import { Button } from "@/components/ui/button";
import { useState } from "react";

const StateExample = () => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount(count + 1);
  };
  return (
    <div>
      <p>Count: {count}</p>
      <Button onClick={() => setCount(prev => prev + 1)}>Increment</Button>
      <Button onClick={() => setCount(count - 1)}>Decrement</Button>
      <Button onClick={() => setCount(count * 2)}>Double</Button>
    </div>
  );
};

export default StateExample;
