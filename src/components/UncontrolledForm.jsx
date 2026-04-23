import { useRef } from "react";

function UncontrolledForm() {
  const inputRef = useRef(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Uncontrolled input value: ${inputRef.current.value}`);
    inputRef.current.value = "";
  };

  return (
    <div className="card">
      <h2>Uncontrolled Component</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Enter something" ref={inputRef} />
        <button type="submit">Submit Uncontrolled Form</button>
      </form>
    </div>
  );
}

export default UncontrolledForm;