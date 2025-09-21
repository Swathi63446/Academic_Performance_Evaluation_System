import { useState } from 'react';
import { createClient } from '@supabase/supabase-js';
import LoginForm from './components/LoginForm.jsx';
import ExamList from './components/ExamList.jsx';
import ExamResults from './components/ExamResults.jsx';
import PerformanceGraph from './components/PerformanceGraph.jsx';

// Initialize Supabase client
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseAnonKey);

function App() {
  const [student, setStudent] = useState(null);
  const [exams, setExams] = useState([]);
  const [selectedExam, setSelectedExam] = useState(null);
  const [marks, setMarks] = useState([]);
  const [percentages, setPercentages] = useState([]); // For graph: [{examName, percentage}]

  const handleLogin = async (rollNumber) => {
    const { data, error } = await supabase
      .from('students')
      .select('*')
      .eq('roll_number', rollNumber)
      .single();

    if (error || !data) {
      alert('Student not found');
      return;
    }

    setStudent(data);

    // Fetch exams for the class, ordered by sequence
    const { data: examData } = await supabase
      .from('exams')
      .select('*')
      .eq('class_id', data.class_id)
      .order('sequence', { ascending: true });

    setExams(examData);
  };

  const handleSelectExam = async (exam) => {
    setSelectedExam(exam);

    // Fetch marks for this exam
    const { data: marksData } = await supabase
      .from('marks')
      .select('marks, subject_id (name)')
      .eq('student_id', student.id)
      .eq('exam_id', exam.id);

    setMarks(marksData);

    // Fetch all previous exams (including current) for graph
    const previousExams = exams.filter((e) => e.sequence <= exam.sequence);

    const percentagePromises = previousExams.map(async (prevExam) => {
      const { data: prevMarks } = await supabase
        .from('marks')
        .select('marks')
        .eq('student_id', student.id)
        .eq('exam_id', prevExam.id);

      const totalMarks = prevMarks.reduce((sum, m) => sum + m.marks, 0);
      const numSubjects = prevMarks.length;
      const percentage = numSubjects > 0 ? (totalMarks / (numSubjects * 100)) * 100 : 0;

      return { examName: prevExam.name, percentage };
    });

    const calculatedPercentages = await Promise.all(percentagePromises);
    setPercentages(calculatedPercentages);
  };

  return (
    <div className="app">
      <h1>Academic Performance Management System</h1>
      {!student ? (
        <LoginForm onLogin={handleLogin} />
      ) : (
        <>
          <h2>Welcome, {student.name} (Roll: {student.roll_number})</h2>
          <ExamList exams={exams} onSelect={handleSelectExam} />
          {selectedExam && (
            <>
              <ExamResults exam={selectedExam} marks={marks} percentages={percentages} />
              {percentages.length > 1 && <PerformanceGraph percentages={percentages} />}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default App;