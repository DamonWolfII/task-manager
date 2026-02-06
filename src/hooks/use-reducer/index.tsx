import { Button } from "@/components/ui/button";
import { useReducer } from "react";

const reducer = (state: { count: number }, action: { type: string }) => {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "DOUBLE":
      return { count: state.count * 2 };
    default:
      return state;
  }
};

const ReducerExample = () => {
  const [state, dispatch] = useReducer(reducer, { count: 0 });

  return (
    <div>
      <p>Count: {state.count}</p>
      <Button onClick={() => dispatch({ type: "INCREMENT" })}>Increment</Button>
      <Button onClick={() => dispatch({ type: "DECREMENT" })}>Decrement</Button>
      <Button onClick={() => dispatch({ type: "DOUBLE" })}>Double</Button>
    </div>
  );
};

export default ReducerExample;
