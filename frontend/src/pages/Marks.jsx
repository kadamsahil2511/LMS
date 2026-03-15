import React, { useState, useEffect } from "react";
import API from "../api/axios";

const Marks = () => {
  const [students, setStudents] = useState([]);
  const [selectedStudent, setSelectedStudent] = useState("");
  const [subject, setSubject] = useState("");
  const [marks, setMarks] = useState("");

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.get("/api/users");
        setStudents(res.data.data.filter(u => u.role === "student"));
      } catch (err) {
        console.error(err);
      }
    };
    fetchStudents();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await API.post("/api/marks", {
        student: selectedStudent,
        subject,
        marksObtained: Number(marks)
      });
      alert("Marks added!");
      // Optionally trigger performance check
      await API.post(`/api/analytics/student/${selectedStudent}/alert`);
    } catch (err) {
      alert("Error adding marks");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Marks Management</h1>
      <div className="card max-w-lg">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block mb-1 font-semibold">Student</label>
            <select 
              className="w-full p-2 border rounded"
              value={selectedStudent}
              onChange={(e) => setSelectedStudent(e.target.value)}
              required
            >
              <option value="">-- Select Student --</option>
              {students.map(s => <option key={s._id} value={s._id}>{s.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block mb-1 font-semibold">Subject</label>
            <input 
              className="w-full p-2 border rounded"
              type="text"
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="e.g. Mathematics"
              required
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Marks (Out of 100)</label>
            <input 
              className="w-full p-2 border rounded"
              type="number"
              value={marks}
              onChange={(e) => setMarks(e.target.value)}
              placeholder="e.g. 85"
              required
            />
          </div>
          <button type="submit" className="bg-primary text-white px-6 py-2 rounded font-bold">
            Submit Marks
          </button>
        </form>
      </div>
    </div>
  );
};

export default Marks;
