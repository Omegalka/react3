import { useState } from "react";

function ControlledForm() {
  const [name, setName] = useState("");
  const [isChecked, setIsChecked] = useState(false);
  const [selectedOption, setSelectedOption] = useState("student");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Name: ${name}\nChecked: ${isChecked ? "Yes" : "No"}\nRole: ${selectedOption}`
    );
  };

  return (
    <div className="card">
      <h2>Controlled Component</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <label>
          <input
            type="checkbox"
            checked={isChecked}
            onChange={(e) => setIsChecked(e.target.checked)}
          />
          Accept terms
        </label>

        <select
          value={selectedOption}
          onChange={(e) => setSelectedOption(e.target.value)}
        >
          <option value="student">Student</option>
          <option value="developer">Developer</option>
          <option value="designer">Designer</option>
        </select>

        <button type="submit">Submit Controlled Form</button>
      </form>
    </div>
  );
}

export default ControlledForm;