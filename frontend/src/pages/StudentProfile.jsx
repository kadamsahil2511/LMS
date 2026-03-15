import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";
import { AlertCircle, CheckCircle, TrendingDown, BookOpen, Clock } from "lucide-react";

const StudentProfile = () => {
  const { id } = useParams();
  const [student, setStudent] = useState(null);
  const [analytics, setAnalytics] = useState(null);
  const [marks, setMarks] = useState([]);
  const [attendance, setAttendance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [studentRes, analyticsRes, marksRes, attendanceRes] = await Promise.all([
          API.get(`/users/${id}`), // Need a route for single user
          API.get(`/analytics/student/${id}`),
          API.get(`/marks/student/${id}`),
          API.get(`/attendance/student/${id}`)
        ]);
        
        setStudent(studentRes.data.data);
        setAnalytics(analyticsRes.data.data);
        setMarks(marksRes.data.data);
        setAttendance(attendanceRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  if (loading) return <div>Loading Profile...</div>;
  if (!student) return <div>Student not found</div>;

  return (
    <div className="max-w-6xl mx-auto">
      <div className="flex items-center space-x-4 mb-8">
        <img src={student.picture} alt={student.name} className="w-20 h-20 rounded-full border-2 border-primary" />
        <div>
          <h1 className="text-3xl font-bold">{student.name}</h1>
          <p className="text-text-muted">{student.email} • ID: {student._id}</p>
          <span className="badge badge-risk-low mt-2 inline-block">Role: {student.role}</span>
        </div>
      </div>

      <div className="stats-grid">
        <div className="card text-center">
            <p className="text-sm text-text-muted mb-1">Attendance</p>
            <p className="text-3xl font-bold text-primary">{attendance?.attendancePercentage}%</p>
        </div>
        <div className="card text-center">
            <p className="text-sm text-text-muted mb-1">Avg Marks</p>
            <p className="text-3xl font-bold text-indigo-600">{analytics?.averageMarks}%</p>
        </div>
        <div className="card text-center">
            <p className="text-sm text-text-muted mb-1">Risk Level</p>
            <span className={`badge badge-risk-${analytics?.riskLevel.toLowerCase()}`}>
                {analytics?.riskLevel}
            </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
            <div className="card">
                <h2 className="text-xl font-semibold mb-4 flex items-center">
                    <BookOpen size={20} className="mr-2 text-primary" />
                    Academic Performance
                </h2>
                <table>
                    <thead>
                        <tr>
                            <th>Subject</th>
                            <th>Marks</th>
                            <th>Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {marks.map((m, idx) => (
                            <tr key={idx}>
                                <td>{m.subject}</td>
                                <td>{m.marksObtained} / {m.totalMarks}</td>
                                <td>
                                    {m.marksObtained >= 50 ? 
                                        <CheckCircle size={16} className="text-success" /> : 
                                        <AlertCircle size={16} className="text-danger" />
                                    }
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>

        <div className="space-y-4">
            <div className="card bg-slate-50 border-l-4 border-primary">
                <h2 className="text-lg font-semibold mb-2 flex items-center">
                    <TrendingDown size={20} className="mr-2" />
                    Insights
                </h2>
                <div className="space-y-3">
                    <div>
                        <p className="text-xs font-bold text-text-muted uppercase">Strong Subjects</p>
                        <p className="text-sm">{analytics?.strongSubjects.join(", ") || "None yet"}</p>
                    </div>
                    <div>
                        <p className="text-xs font-bold text-text-muted uppercase">Weak Subjects</p>
                        <p className="text-sm">{analytics?.weakSubjects.join(", ") || "None yet"}</p>
                    </div>
                    {analytics?.riskLevel === "HIGH" && (
                        <div className="p-3 bg-red-100 rounded text-red-700 text-sm flex items-start">
                            <AlertCircle size={16} className="mr-2 mt-0.5" />
                            <p>Immediate intervention required. Performance below academic standards.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;
