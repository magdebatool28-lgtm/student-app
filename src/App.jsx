import { useState } from "react";
import StudentCard from "./components/StudentCard";
import StudentForm from "./components/StudentForm";
import StudentSearch from "./components/StudentSearch";
import Statistics from "./components/Statistics";
import "./App.css";


function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Ahmad", score: 85 },
    { id: 2, name: "Sara", score: 92 },
    { id: 3, name: "Omar", score: 55 }
  ]);

  const [search, setSearch] = useState("");

  function addStudent(student) {
    setStudents((prevStudents) => [
      ...prevStudents,
      student
    ]);
  }

  function deleteStudent(id) {
    setStudents((prevStudents) =>
      prevStudents.filter((student) => student.id !== id)
    );
  }

  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>Student Management App</h1>

      <StudentForm onAddStudent={addStudent} />

      <StudentSearch
        search={search}
        setSearch={setSearch}
      />

      <Statistics students={students} />

      <div className="student-list">
        {filteredStudents.length > 0 ? (
          filteredStudents.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onDelete={deleteStudent}
            />
          ))
        ) : (
          <p>No students found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
