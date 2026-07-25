import { useState, useEffect } from "react";
import axios from "axios";
import "./index.css";

function App() {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    department: "",
    year: "",
  });

  const [students, setStudents] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [search, setSearch] = useState("");

  // Fetch Students
  const fetchStudents = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/students");

      if (res.data.data) {
        setStudents(res.data.data);
      } else {
        setStudents(res.data);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  // Add / Update Student
  const addStudent = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/students/${editingId}`,
          student
        );

        alert("Student updated successfully!");
      } else {
        const res = await axios.post(
          "http://localhost:5000/api/students",
          student
        );

        alert(res.data.message);
      }

      setStudent({
        name: "",
        email: "",
        phone: "",
        course: "",
        department: "",
        year: "",
      });

      setEditingId(null);
      fetchStudents();
    } catch (err) {
      console.log(err);

      if (err.response) {
        alert(err.response.data.message);
      } else {
        alert(err.message);
      }
    }
  };

  // Edit Student
  const editStudent = (stu) => {
    setStudent({
      name: stu.name,
      email: stu.email,
      phone: stu.phone,
      course: stu.course,
      department: stu.department,
      year: stu.year,
    });

    setEditingId(stu._id);

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Delete Student
  const deleteStudent = async (id) => {
    if (!window.confirm("Are you sure you want to delete this student?"))
      return;

    try {
      await axios.delete(`http://localhost:5000/api/students/${id}`);

      alert("Student deleted successfully!");

      fetchStudents();
    } catch (err) {
      console.log(err);
      alert("Failed to delete student.");
    }
  };

  // Search
  const filteredStudents = students.filter((stu) =>
    stu.name.toLowerCase().includes(search.toLowerCase()) ||
    stu.email.toLowerCase().includes(search.toLowerCase()) ||
    stu.department.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <h1>🎓 Student Management System</h1>

      <form className="student-form" onSubmit={addStudent}>
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={student.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={student.email}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={student.phone}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="course"
          placeholder="Course"
          value={student.course}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="department"
          placeholder="Department"
          value={student.department}
          onChange={handleChange}
          required
        />

        <input
          type="number"
          name="year"
          placeholder="Year"
          value={student.year}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editingId ? "Update Student" : "Add Student"}
        </button>
      </form>

      <h2 style={{ marginTop: "40px" }}>Student List</h2>

      <input
        type="text"
        placeholder="🔍 Search by Name, Email or Department..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "8px",
          border: "1px solid #ccc",
          fontSize: "16px",
        }}
      />

      <p
        style={{
          fontWeight: "bold",
          marginBottom: "15px",
          color: "#0077cc",
        }}
      >
        Total Students: {filteredStudents.length}
      </p>

      <table border="1" cellPadding="10" width="100%">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Course</th>
            <th>Department</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {filteredStudents.length > 0 ? (
            filteredStudents.map((stu) => (
              <tr key={stu._id}>
                <td>{stu.name}</td>
                <td>{stu.email}</td>
                <td>{stu.phone}</td>
                <td>{stu.course}</td>
                <td>{stu.department}</td>
                <td>{stu.year}</td>

                <td>
                  <button
                    onClick={() => editStudent(stu)}
                    style={{
                      background: "#28a745",
                      color: "#fff",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "5px",
                      cursor: "pointer",
                      marginRight: "10px",
                    }}
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteStudent(stu._id)}
                    style={{
                      background: "#dc3545",
                      color: "#fff",
                      border: "none",
                      padding: "8px 14px",
                      borderRadius: "5px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="7" style={{ textAlign: "center" }}>
                No students found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default App;
