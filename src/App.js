import { useState } from "react";
import Modal from "./Modal";
import "./styles.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState("");

  return (
    <div className="app">
      <h1>React Modal App 🎉</h1>
      <h2>{name && `Hello, ${name} 👋`}</h2>

      <button onClick={() => setIsOpen(true)}>
        Open Modal
      </button>

      <Modal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onSubmit={setName}
      />
    </div>
  );
}

export default App;
