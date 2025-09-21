function ExamResults({ exam, marks }) {
  const totalMarks = marks.reduce((sum, m) => sum + m.marks, 0);
  const numSubjects = marks.length;
  const percentage = numSubjects > 0 ? ((totalMarks / (numSubjects * 100)) * 100).toFixed(2) : 0;

  return (
    <div>
      <h3>Results for {exam.name}</h3>
      <table>
        <thead>
          <tr>
            <th>Subject</th>
            <th>Marks (out of 100)</th>
          </tr>
        </thead>
        <tbody>
          {marks.map((mark, index) => (
            <tr key={index}>
              <td>{mark.subject_id.name}</td>
              <td>{mark.marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Final Percentage: {percentage}%</p>
    </div>
  );
}

export default ExamResults;