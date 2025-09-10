import { useState } from "react";
import styles from "./Info.module.css";

export default function Info() {
  // false means inputs are editable, true means they are read-only
  const [isReadOnly, setIsReadOnly] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsReadOnly(true);   // lock the fields
  }

  function handleEdit() {
    setIsReadOnly(false);  // unlock the fields
  }

  return (
    <div>
      <h1>General Information</h1>
      <fieldset>
        <legend>Personal Details</legend>

        <label htmlFor="name">Name</label>
        <input
          type="text"
          name="name"
          id="name"
          placeholder="Enter your name"
          readOnly={isReadOnly}
        />
        <br /><br />

        <label htmlFor="email">Email</label>
        <input
          type="email"
          name="email"
          id="email"
          placeholder="Enter your email"
          readOnly={isReadOnly}
        />
        <br /><br />

        <label htmlFor="number">Mobile number</label>
        <input
          type="number"
          name="number"
          id="number"
          placeholder="Enter your mobile number"
          readOnly={isReadOnly}
        />
        <br /><br />

        <button type="button" onClick={handleEdit}>Edit</button>
        <button type="submit" onClick={handleSubmit}>Submit</button>
      </fieldset>
    </div>
  );
}
