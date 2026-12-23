
import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'
import StudentForm from './components/StudentForm.jsx'
import StudentList from './components/StudentList.jsx'

const API_URL = 'http://localhost:5000/api/students'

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

  // Fetch students from MySQL through backend
  const fetchStudents = async () => {
    try {
      const response = await axios.get(`${API_URL}/`)
      setStudents(response.data)
    } catch (error) {
      console.error('Error fetching students:', error)
      alert('Unable to load students. Please check backend server.')
    }
  }

  useEffect(() => {
    fetchStudents()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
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

    try {
      if (editingId !== null) {
        await axios.put(`${API_URL}/${editingId}`, form)
        alert('Student updated successfully!')
        setEditingId(null)
      } else {
        await axios.post(`${API_URL}/register`, form)
        alert('Student registered successfully!')
      }

      setForm({
        name: '',
        email: '',
        phone: '',
        course: '',
        year: ''
      })

      fetchStudents()
    } catch (error) {
      console.error('Error saving student:', error)
      alert(error.response?.data?.message || 'Something went wrong!')
    }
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

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await axios.delete(`${API_URL}/${id}`)
        alert('Student deleted successfully!')
        fetchStudents()
      } catch (error) {
        console.error('Error deleting student:', error)
        alert('Unable to delete student!')
      }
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
