import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";
import { User, Eye } from "lucide-react";

const Students = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const res = await API.get("/users");
        setStudents(res.data.data.filter(u => u.role === "student"));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Students</h1>
      <div className="card">
        {loading ? (
          <p>Loading students...</p>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {students.map((student) => (
                <tr key={student._id}>
                  <td className="flex items-center">
                    <User size={16} className="mr-2 text-text-muted" />
                    {student.name}
                  </td>
                  <td>{student.email}</td>
                  <td>
                    <Link to={`/students/${student._id}`} className="text-primary hover:underline flex items-center">
                        <Eye size={16} className="mr-1" />
                        View Profile
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Students;
