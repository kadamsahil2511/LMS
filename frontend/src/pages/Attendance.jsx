import React, { useState, useEffect } from "react";
import API from "../api/axios";

const Attendance = () => {
  const [lectures, setLectures] = useState([]);
  const [selectedLecture, setSelectedLecture] = useState("");
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({}); // { studentId: status }

  useEffect(() => {
    const fetchLectures = async () => {
      try {
        const res = await API.get("/api/lectures");
        setLectures(res.data.data);
      } catch (err) {
        console.error(err);
      }
    };
    const fetchStudents = async () => {
        try {
            const res = await API.get("/api/users");
            setStudents(res.data.data.filter(u => u.role === "student"));
        } catch (err) {
            console.error(err);
        }
    }
    fetchLectures();
    fetchStudents();
  }, []);

  const handleStatusChange = (studentId, status) => {
    setAttendance(prev => ({ ...prev, [studentId]: status }));
  };

  const submitAttendance = async () => {
    if (!selectedLecture) return alert("Select a lecture");
    const data = Object.keys(attendance).map(id => ({
      studentId: id,
      status: attendance[id]
    }));
    
    try {
      await API.post("/api/attendance", { lectureId: selectedLecture, attendanceData: data });
      alert("Attendance recorded successfully");
    } catch (err) {
      alert("Error recording attendance");
    }
  };

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Attendance Recording</h1>
      <div className="card">
        <label className="block mb-2 font-semibold">Select Lecture</label>
        <select 
          className="w-full p-2 mb-6 border rounded"
          value={selectedLecture}
          onChange={(e) => setSelectedLecture(e.target.value)}
        >
          <option value="">-- Choose a Lecture --</option>
          {lectures.map(l => (
            <option key={l._id} value={l._id}>{l.lectureTitle} ({l.subject})</option>
          ))}
        </select>

        {selectedLecture && (
          <div>
            <h2 className="font-semibold mb-4">Mark Student Status</h2>
            <table className="mb-6">
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {students.map(s => (
                  <tr key={s._id}>
                    <td>{s.name}</td>
                    <td>
                      <select 
                        className="p-1 border rounded"
                        value={attendance[s._id] || "present"}
                        onChange={(e) => handleStatusChange(s._id, e.target.value)}
                      >
                        <option value="present">Present</option>
                        <option value="absent">Absent</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <button 
              className="bg-primary text-white px-6 py-2 rounded font-bold hover:bg-secondary transition"
              onClick={submitAttendance}
            >
              Save Attendance
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Attendance;
