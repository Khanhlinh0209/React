import React, { useState } from "react";

export const DemoUseState = () => {
  const [count, setCount] = useState(0);
  // const [count, setCount] = useState<number | null>(null);

  const handleIncrease = () => {
    setCount(count + 1);
  };
  return (
    <div>
      count: {count}
      <button onClick={handleIncrease}>Increase</button>
    </div>
  );
};
