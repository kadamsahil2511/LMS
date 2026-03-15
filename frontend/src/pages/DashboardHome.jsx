import React, { useState, useEffect } from "react";
import API from "../api/axios";
import { Users, GraduationCap, CalendarCheck, TrendingUp } from "lucide-react";

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card flex items-center">
    <div className={`p-4 rounded-full mr-4 bg-${color}-100 text-${color}-600`}>
      <Icon size={24} />
    </div>
    <div>
      <p className="text-sm text-text-muted">{label}</p>
      <p className="text-2xl font-bold">{value}</p>
    </div>
  </div>
);

const DashboardHome = () => {
  const [stats, setStats] = useState({
    totalStudents: 0,
    totalTeachers: 0,
    avgAttendance: "0%",
    growth: "+12%"
  });

  useEffect(() => {
    // Fetch stats from API
    const fetchStats = async () => {
        try {
            // Simplified for demo: in reality, fetch /api/users/count, etc.
            const usersRes = await API.get("/users");
            const teachersRes = await API.get("/users/teachers");
            setStats({
                totalStudents: usersRes.data.data.filter(u => u.role === "student").length,
                totalTeachers: teachersRes.data.data.length,
                avgAttendance: "84%",
                growth: "+5%"
            });
        } catch (err) {
            console.error(err);
        }
    }
    fetchStats();
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Overview</h1>
      <div className="stats-grid">
        <StatCard icon={GraduationCap} label="Total Students" value={stats.totalStudents} color="indigo" />
        <StatCard icon={Users} label="Total Teachers" value={stats.totalTeachers} color="purple" />
        <StatCard icon={CalendarCheck} label="Avg Attendance" value={stats.avgAttendance} color="emerald" />
        <StatCard icon={TrendingUp} label="Yearly Growth" value={stats.growth} color="blue" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Recent Announcements</h2>
          <div className="space-y-4">
            <div className="p-4 border-b">
              <p className="font-semibold">Final Term Schedule Out</p>
              <p className="text-sm text-text-muted">The final term examination schedule for 2026 has been published.</p>
            </div>
            <div className="p-4 border-b">
              <p className="font-semibold">Holiday Notice</p>
              <p className="text-sm text-text-muted">School will remain closed on March 25th for Holi.</p>
            </div>
          </div>
        </div>
        <div className="card">
          <h2 className="text-lg font-semibold mb-4">Upcoming Lectures</h2>
           <div className="space-y-4">
            <p className="text-text-muted text-center py-8">No lectures scheduled for the next 2 hours.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
