import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { Plus } from "lucide-react";

const Classes = () => {
  const [classes, setClasses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newClass, setNewClass] = useState({ className: "", subject: "" });

  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const res = await API.get("/api/classes");
        setClasses(res.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchClasses();
  }, []);

  const handleCreate = async () => {
    try {
      await API.post("/api/classes", newClass);
      alert("Class created!");
      setShowModal(false);
      // Refresh
      const res = await API.get("/api/classes");
      setClasses(res.data.data);
    } catch (err) {
      alert("Error creating class");
    }
  };

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold">Classes</h1>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-primary text-white px-4 py-2 rounded flex items-center"
        >
          <Plus size={18} className="mr-1" />
          New Class
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {loading ? <p>Loading classes...</p> : classes.map(c => (
          <div key={c._id} className="card">
            <h2 className="text-xl font-bold text-primary">{c.className}</h2>
            <p className="text-sm text-text-muted mb-4">{c.subject}</p>
            <div className="flex justify-between text-sm">
                <span>Teacher:</span>
                <span className="font-semibold">{c.teacher?.name || "Unassigned"}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
                <span>Students:</span>
                <span className="font-semibold">{c.students?.length || 0} enrolled</span>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4">
             <div className="bg-white p-6 rounded-lg max-w-sm w-full">
                <h3 className="text-lg font-bold mb-4">Create New Class</h3>
                <input 
                    className="w-full p-2 border rounded mb-3"
                    placeholder="Class Name (e.g. 10A)"
                    onChange={(e) => setNewClass({...newClass, className: e.target.value})}
                />
                <input 
                    className="w-full p-2 border rounded mb-4"
                    placeholder="Subject (e.g. Science)"
                    onChange={(e) => setNewClass({...newClass, subject: e.target.value})}
                />
                <div className="flex justify-end space-x-2">
                    <button onClick={() => setShowModal(false)} className="px-4 py-2 text-text-muted">Cancel</button>
                    <button onClick={handleCreate} className="px-4 py-2 bg-primary text-white rounded">Create</button>
                </div>
             </div>
        </div>
      )}
    </div>
  );
};

export default Classes;
