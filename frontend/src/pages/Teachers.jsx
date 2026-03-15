import React, { useState, useEffect } from "react";
import API from "../api/axios";

const Teachers = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const res = await API.get("/users/teachers");
        setTeachers(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchTeachers();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Teachers</h1>
      <div className="card">
         {loading ? <p>Loading teachers...</p> : (
            <table>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Specialization</th>
                    </tr>
                </thead>
                <tbody>
                    {teachers.map(t => (
                        <tr key={t._id}>
                            <td>{t.name}</td>
                            <td>{t.email}</td>
                            <td>General</td>
                        </tr>
                    ))}
                </tbody>
            </table>
         )}
      </div>
    </div>
  );
};

export default Teachers;
