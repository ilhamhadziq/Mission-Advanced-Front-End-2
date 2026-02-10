import { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import Hero from "../components/Hero";
import CourseList from "../components/CourseList";
import AdminCourseForm from "../components/AdminCourseForm";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import ProfilePage from "../components/Profile";
import {
  getCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../services/api/courseApi";

export default function Home() {
  const [role] = useState("admin"); // nanti diganti dari login
  const [courses, setCourses] = useState([]); // AWALNYA KOSONG
  const [editingCourse, setEditingCourse] = useState(null);
  const formRef = useRef(null);
  const [view, setView] = useState("home");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    getCourses()
      .then((data) => {
        setCourses(data);
        setError(null);
      })
      .catch(() => {
        setError("Gagal mengambil data course");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);




  const handleAddCourse = async (newCourse) => {
  const saved = await addCourse(newCourse);
    setCourses(prev => [...prev, saved]);
  };


  const handleDelete = async (id) => {
  await deleteCourse(id);
    setCourses(prev => prev.filter(c => c.id !== id));
  };

  const handleEdit = (course) => {
    setEditingCourse(course);

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  const handleUpdate = async (updatedCourse) => {
    const updated = await updateCourse(updatedCourse);

    setCourses(prev =>
      prev.map(c =>
        c.id === updated.id ? updated : c
      )
    );
      setEditingCourse(null);
  };




  return (
  <>
    <Header onProfileClick={() => setView("profile")} />

    <div className="page">

      {view === "home" && (
        <>
          {loading && <p>Loading data...</p>}
          {error && <p style={{ color: "red" }}>{error}</p>}
          <Hero />

          {role === "admin" && (
            <div ref={formRef}>
              <AdminCourseForm
                onAdd={handleAddCourse}
                onUpdate={handleUpdate}
                editingCourse={editingCourse}
              />
            </div>
          )}

          <CourseList
            courses={courses}
            role={role}
            onDelete={handleDelete}
            onEdit={handleEdit}
          />

          <Banner />
        </>
      )}

      {view === "profile" && (
        <ProfilePage onBack={() => setView("home")} />
      )}

    </div>

    <Footer />
  </>
);

}
