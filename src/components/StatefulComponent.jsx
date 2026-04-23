import { useState } from "react";

function StatefulComponent() {
  const [count, setCount] = useState(0);

  return (
    <div className="card">
      <h2>Stateful Component</h2>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increase</button>
    </div>
  );
}

export default StatefulComponent;