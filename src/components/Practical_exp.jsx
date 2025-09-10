import { useState } from "react";
function Practical_exp(){
     const [isReadOnly, setIsReadOnly] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setIsReadOnly(true);   // lock the fields
  }

  function handleEdit() {
    setIsReadOnly(false);  // unlock the fields
  }
    return <div>
        <h2>Practical experinece</h2>
        <fieldset>
            <legend>Practical experience</legend>
            <label htmlFor="company_name">Company name</label>
            <input type="text" name="company" id="company" placeholder="Enter the company name that you worked" readOnly={isReadOnly}/>
            <br /><br />
            <label htmlFor="position">Job position</label>
            <input type="text" name="position" id="position" placeholder="Enter the jon position name" readOnly={isReadOnly} />
            <br /><br />
            <label htmlFor="responsibilities">Job responsibility</label>
            <textarea name="responsibilities" id="responsibilities" rows={5} cols="40" readOnly={isReadOnly}></textarea>
            <br /><br />
            <label htmlFor="date_from">Date from</label>
            <input type="date" name="date_from" id="date_from" readOnly={isReadOnly} />
            <br /><br />
            <label htmlFor="date_to">Date to</label>
            <input type="date" readOnly={isReadOnly}name="date_to" id="date_to" />
            <br /><br />
            <button onClick={handleEdit}>Edit</button>
            <button type="submit" onClick={handleSubmit}>Submit</button>
            </fieldset>
    </div>
}
export default Practical_exp