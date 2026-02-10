import api from "./axios";

export const getCourses = async () => {
  const res = await api.get("/courses");
  return res.data;
};

export const addCourse = async (course) => {
  const res = await api.post("/courses", course);
  return res.data;
};

export const updateCourse = async (course) => {
  const res = await api.put(`/courses/${course.id}`, course);
  return res.data;
};

export const deleteCourse = async (id) => {
  await api.delete(`/courses/${id}`);
};
