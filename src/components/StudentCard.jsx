import StudentGrade from "./StudentGrade";

function StudentCard({ student, onDelete }) {
  return (
    <div className="student-card">
      <h3>{student.name}</h3>
      <p>ID: {student.id}</p>
      <p>Score: {student.score}</p>

      <StudentGrade score={student.score} />

      <button onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </div>
  );
}

export default StudentCard;
