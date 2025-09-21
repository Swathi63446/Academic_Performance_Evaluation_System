function ExamList({ exams, onSelect }) {
  return (
    <div>
      <h3>Select an Exam:</h3>
      <ul>
        {exams.map((exam) => (
          <li key={exam.id}>
            <button onClick={() => onSelect(exam)}>{exam.name}</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ExamList;