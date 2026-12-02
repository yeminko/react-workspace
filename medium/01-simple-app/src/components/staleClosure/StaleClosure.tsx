import { useState } from "react";

export default function StaleClosure() {
  const [count, setCount] = useState(0);

  function save(items: string[]) {
    const itemCount = items.length;
    setCount(itemCount);
    alert(`You added ${itemCount} items`);
  }

  return <button onClick={() => save(["item1", "item2"])}>Save 2 items</button>;
}
