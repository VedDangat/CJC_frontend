function Registration() {
  return (
    <div className="registration">

      <h1>Hackathon Registration</h1>
      <p className="subtitle">Student Team Management Form</p>

      <form>

        <h2>Team Information</h2>

        <label>Team Name</label>
        <input type="text" placeholder="Enter team name" required />

        <label>Hackathon Name</label>
        <input type="text" placeholder="Enter hackathon name" required />


        <h2>Team Leader Details</h2>

        <label>Leader Name</label>
        <input type="text" placeholder="Enter leader name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter email" required />

        <label>Roll Number</label>
        <input type="text" placeholder="Enter roll number" required />

        <label>Department</label>
        <input type="text" placeholder="Enter department" required />


        <h2>Team Member 2</h2>

        <label>Name</label>
        <input type="text" placeholder="Enter member name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter email" required />

        <label>Roll Number</label>
        <input type="text" placeholder="Enter roll number" required />

        <label>Department</label>
        <input type="text" placeholder="Enter department" required />


        <h2>Team Member 3</h2>

        <label>Name</label>
        <input type="text" placeholder="Enter member name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter email" required />

        <label>Roll Number</label>
        <input type="text" placeholder="Enter roll number" required />

        <label>Department</label>
        <input type="text" placeholder="Enter department" required />


        <h2>Team Member 4</h2>

        <label>Name</label>
        <input type="text" placeholder="Enter member name" required />

        <label>Email</label>
        <input type="email" placeholder="Enter email" required />

        <label>Roll Number</label>
        <input type="text" placeholder="Enter roll number" required />

        <label>Department</label>
        <input type="text" placeholder="Enter department" required />


        <button type="submit">Register Team</button>

      </form>

    </div>
  )
}

export default Registration
