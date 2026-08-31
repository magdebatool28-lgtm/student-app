function Statistics({ students }) {
  const totalStudents = students.length;

  const passedStudents = students.filter(
    (student) => student.score >= 60
  ).length;

  const failedStudents = students.filter(
    (student) => student.score < 60
  ).length;

  const averageScore =
    totalStudents === 0
      ? 0
      : students.reduce((total, student) => total + student.score, 0) /
        totalStudents;

  return (
    <div className="statistics">
      <h2>Statistics</h2>

      <p>Total Students: {totalStudents}</p>
      <p>Passed Students: {passedStudents}</p>
      <p>Failed Students: {failedStudents}</p>
      <p>Average Score: {averageScore.toFixed(1)}</p>
    </div>
  );
}

export default Statistics;