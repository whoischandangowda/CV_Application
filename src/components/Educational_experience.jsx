import {useState} from "react"
export default function Educational_experience(){
        const [isReadOnly, setIsReadOnly] = useState(false);
    
      function handleSubmit(e) {
        e.preventDefault();
        setIsReadOnly(true);   // lock the fields
      }
    
      function handleEdit() {
        setIsReadOnly(false);  // unlock the fields
      }
    return (<div>
        <h2>Educational information</h2>
        <fieldset>
            <legend>Educational details</legend>
            <label htmlFor="study">Title of study</label>
            <input type="text" name="study" id="study" placeholder="Enter the course name that you did" readOnly={isReadOnly}/>
            <br /><br />
            <label htmlFor="school">School name</label>
            <input type="text" name="school" id="school" placeholder="Enter the school/college name" readOnly={isReadOnly} />
            <br /><br />
            <label htmlFor="date">Date of study</label>
            <input type="date" name="date" id="date" placeholder="Enter the date of study" readOnly={isReadOnly}/>
            <br /><br />
            <button onClick={handleEdit}>Edit</button>
            <button type="submit" onClick={handleSubmit}>Submit</button>
            </fieldset>
    </div>

    )
}