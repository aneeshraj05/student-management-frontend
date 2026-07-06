import { useState, useEffect } from "react";

function StudentForm({ addStudent, editingStudent, updateStudent }) {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    age: "",
  });

  useEffect(() => {
    if (editingStudent) {
      setStudent({
        name: editingStudent.name || "",
        email: editingStudent.email || "",
        age: editingStudent.age || "",
        id: editingStudent.id,
      });
    }
  }, [editingStudent]);

  const handleChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editingStudent) {
      updateStudent(student);
    } else {
      addStudent(student);
    }

    setStudent({
      name: "",
      email: "",
      age: "",
    });
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={student.name}
        onChange={handleChange}
        required
      />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={student.email}
        onChange={handleChange}
        required
      />

      <input
        type="number"
        name="age"
        placeholder="Enter Age"
        value={student.age}
        onChange={handleChange}
        required
      />

      <button type="submit">
        {editingStudent ? "Update Student" : "Add Student"}
      </button>
    </form>
  );
}

export default StudentForm;