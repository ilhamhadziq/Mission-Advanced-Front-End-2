import { useState, useRef, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import Header from "../components/Header";
import Hero from "../components/Hero";
import CourseList from "../components/CourseList";
import AdminCourseForm from "../components/AdminCourseForm";
import Banner from "../components/Banner";
import Footer from "../components/Footer";
import ProfilePage from "../components/Profile";

import {
  fetchCourses,
  createCourse,
  editCourse,
  removeCourse,
} from "../store/redux/courseSlice";

export default function Home() {
  const [role] = useState("admin"); // nanti dari login
  const [editingCourse, setEditingCourse] = useState(null);
  const [view, setView] = useState("home");
  const formRef = useRef(null);

  const dispatch = useDispatch();

  // ambil data dari Redux
  const { data: courses, loading, error } = useSelector(
    (state) => state.courses
  );

  // GET data saat pertama render
  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  // ADD
  const handleAddCourse = (course) => {
    dispatch(createCourse(course));
  };

  // DELETE
  const handleDelete = (id) => {
    dispatch(removeCourse(id));
  };

  // EDIT (isi form)
  const handleEdit = (course) => {
    setEditingCourse(course);

    setTimeout(() => {
      formRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 0);
  };

  // UPDATE
  const handleUpdate = (course) => {
    dispatch(editCourse(course));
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