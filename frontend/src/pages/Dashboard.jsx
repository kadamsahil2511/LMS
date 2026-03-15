import React from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  CalendarCheck,
  ClipboardList,
  BookOpen,
  LogOut,
  Bell,
  UserCircle,
} from "lucide-react";
import DashboardHome from "./DashboardHome";
import Students from "./Students";
import StudentProfile from "./StudentProfile";
import Teachers from "./Teachers";
import Attendance from "./Attendance";
import Marks from "./Marks";
import Classes from "./Classes";

const NavItem = ({ to, icon: Icon, label, active }) => (
  <Link to={to} className={`nav-item ${active ? "active" : ""}`}>
    <Icon size={20} />
    <span>{label}</span>
  </Link>
);

const Dashboard = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const navItems = [
    { to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" },
    { to: "/students", icon: GraduationCap, label: "Students" },
    { to: "/teachers", icon: Users, label: "Teachers" },
    { to: "/classes", icon: BookOpen, label: "Classes" },
    { to: "/attendance", icon: CalendarCheck, label: "Attendance" },
    { to: "/marks", icon: ClipboardList, label: "Marks" },
  ];

  return (
    <div className="dashboard-layout">
      <aside className="sidebar">
        <div className="sidebar-header flex items-center mb-8">
          <GraduationCap className="text-primary mr-2" />
          <h2 className="text-xl font-bold">EduGuard</h2>
        </div>
        <nav className="nav-links">
          {navItems.map((item) => (
            <NavItem
              key={item.to}
              {...item}
              active={location.pathname === item.to}
            />
          ))}
        </nav>
        <button className="logout-btn" onClick={logout}>
          <LogOut size={20} className="mr-2" />
          Logout
        </button>
      </aside>
      <main className="main-content">
        <header className="flex justify-between items-center mb-8">
          <div className="user-info flex items-center">
            <UserCircle size={24} className="text-text-muted mr-2" />
            <div>
              <p className="font-semibold">{user.name}</p>
              <p className="text-xs text-text-muted capitalize">{user.role}</p>
            </div>
          </div>
          <div className="header-actions">
            <Bell size={20} className="text-text-muted cursor-pointer" />
          </div>
        </header>
        <Routes>
          <Route path="dashboard" element={<DashboardHome />} />
          <Route path="students" element={<Students />} />
          <Route path="students/:id" element={<StudentProfile />} />
          <Route path="teachers" element={<Teachers />} />
          <Route path="classes" element={<Classes />} />
          <Route path="attendance" element={<Attendance />} />
          <Route path="marks" element={<Marks />} />
          <Route path="/" element={<DashboardHome />} />
        </Routes>
      </main>
    </div>
  );
};

export default Dashboard;
