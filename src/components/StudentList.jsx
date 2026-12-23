function StudentList({
  students,
  filteredStudents,
  search,
  setSearch,
  handleEdit,
  handleDelete
}) {
  return (
    <section className="list-card">
      <div className="list-heading">
        <h2>Registered Students</h2>
        <span>Total: {students.length}</span>
      </div>

      <input
        type="text"
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredStudents.length > 0 ? (
              filteredStudents.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>{student.phone}</td>
                  <td>{student.course}</td>
                  <td>{student.year}</td>
                  <td>
                    <button onClick={() => handleEdit(student)}>
                      Edit
                    </button>

                    <button onClick={() => handleDelete(student.id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6">No students found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default StudentList