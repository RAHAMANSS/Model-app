import { useState } from "react";

function Modal({ isOpen, onClose, onSubmit }) {
  const [inputValue, setInputValue] = useState("");

  if (!isOpen) return null;

  const handleSubmit = () => {
    onSubmit(inputValue);
    onClose();
  };

  return (
    <div className="overlay">
      <div className="modal">
        <h2>Enter Your Name</h2>

        <input
          type="text"
          placeholder="Your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />

        <div>
          <button onClick={handleSubmit}>Submit</button>
          <button onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
