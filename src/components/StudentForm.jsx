
function StudentForm({ form, handleChange, handleSubmit, editingId }) {
  return (
    <section className="form-card">
      <h2>
        {editingId ? 'Edit Student' : 'Student Registration'}
      </h2>

      <form onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter full name"
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />

        <label>Phone Number</label>
        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="10-digit phone number"
          required
        />

        <label>Course</label>
        <select
          name="course"
          value={form.course}
          onChange={handleChange}
          required
        >
          <option value="">Select Course</option>
          <option value="B.Tech">B.Tech</option>
          <option value="BCA">BCA</option>
          <option value="BBA">BBA</option>
          <option value="MCA">MCA</option>
        </select>

        <label>Academic Year</label>
        <select
          name="year"
          value={form.year}
          onChange={handleChange}
          required
        >
          <option value="">Select Year</option>
          <option value="1st Year">1st Year</option>
          <option value="2nd Year">2nd Year</option>
          <option value="3rd Year">3rd Year</option>
          <option value="4th Year">4th Year</option>
        </select>

        <button type="submit" className="submit-btn">
          {editingId ? 'Update Student' : 'Register Student'}
        </button>
      </form>
    </section>
  )
}

export default StudentForm
