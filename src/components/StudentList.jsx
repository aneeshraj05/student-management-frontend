function StudentList({ students, onDelete, onEdit }) {
  return (
    <div>
      {students.length === 0 ? (
        <h3>No Students Found</h3>
      ) : (
        students.map((student) => (
          <div
            key={student.id}
            style={{
              border: "1px solid #ccc",
              padding: "15px",
              marginBottom: "10px",
              borderRadius: "8px",
            }}
          >
            <h3>{student.name}</h3>

            <p>
              <strong>Email:</strong> {student.email}
            </p>

            <p>
              <strong>Age:</strong> {student.age}
            </p>

            <button onClick={() => onEdit(student)}>
              Edit
            </button>

            <button
              onClick={() => onDelete(student.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default StudentList;