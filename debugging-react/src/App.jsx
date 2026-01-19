import React, { useState } from "react";
import Counter from "./Counter";
import UserProfile from "./UserProfile";

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState();

  return (
    <div>
      <h1>Debugging React App</h1>
      <Counter count={count} />
      <UserProfile name={user.name} />
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}
// corected//
export default App;
import React, { useState } from "react";
import Counter from "./Counter";
import UserProfile from "./UserProfile";

function App() {
  const [count, setCount] = useState(0);
  const [user, setUser] = useState({ name: "Walid" });

  return (
    <div>
      <h1>Debugging React App</h1>
      <Counter count={count} />
      <UserProfile name={user.name} />
      <button onClick={() => setCount(count + 1)}>Increment</button>
    </div>
  );
}

export default App;
