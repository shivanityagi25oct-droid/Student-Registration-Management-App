import { useState } from 'react'
import './App.css'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'
function App() {
  const [students, setStudents] = useState([])
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    course: '',
    year: ''
  })

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim() || !form.email.trim() ||
        !form.phone.trim() || !form.course || !form.year) {
      alert('Please fill all fields')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      alert('Please enter a valid email')
      return
    }

    if (!/^[0-9]{10}$/.test(form.phone)) {
      alert('Phone number must contain 10 digits')
      return
    }

    if (editingId) {
      setStudents(students.map(student =>
        student.id === editingId
          ? { ...form, id: editingId }
          : student
      ))
      setEditingId(null)
    } else {
      setStudents([...students, { ...form, id: Date.now() }])
    }

    setForm({
      name: '',
      email: '',
      phone: '',
      course: '',
      year: ''
    })
  }

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      phone: student.phone,
      course: student.course,
      year: student.year
    })
    setEditingId(student.id)
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(student => student.id !== id))
    }
  }

  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="app">
      <header className="header">
        <h1>Student Management System</h1>
        <p>Register, manage and track student details</p>
      </header>

      <main className="container">
        <StudentForm
  form={form}
  handleChange={handleChange}
  handleSubmit={handleSubmit}
  editingId={editingId}
/>

        <StudentList
  students={students}
  filteredStudents={filteredStudents}
  search={search}
  setSearch={setSearch}
  handleEdit={handleEdit}
  handleDelete={handleDelete}
/>
      </main>
    </div>
  )
}

export default App
