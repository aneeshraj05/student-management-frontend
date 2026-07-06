import { useEffect, useState } from "react";

import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";

import {
    getStudents,
    addStudent,
    deleteStudent,
    updateStudent
} from "./services/studentService";

function App() {

    const [students, setStudents] = useState([]);

    const [editingStudent, setEditingStudent] = useState(null);

    const loadStudents = async () => {

        const response = await getStudents();

        setStudents(response.data);
    };

    useEffect(() => {
        loadStudents();
    }, []);

    const handleAddStudent = async (student) => {

        await addStudent(student);

        loadStudents();
    };

    const handleDelete = async (id) => {

        await deleteStudent(id);

        loadStudents();
    };

    const handleEdit = (student) => {

        setEditingStudent(student);
    };

    const handleUpdate = async (student) => {

        await updateStudent(student.id, student);

        setEditingStudent(null);

        loadStudents();
    };

    return (

        <div>

            <h1>Student Management System</h1>

            <StudentForm
                addStudent={handleAddStudent}
                editingStudent={editingStudent}
                updateStudent={handleUpdate}
            />

            <StudentList
                students={students}
                onDelete={handleDelete}
                onEdit={handleEdit}
            />

        </div>

    );
}

export default App;