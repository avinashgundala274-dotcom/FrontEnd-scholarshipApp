export const getScholarships = () =>
  JSON.parse(localStorage.getItem("scholarships") || "[]");

export const saveScholarships = (data) =>
  localStorage.setItem("scholarships", JSON.stringify(data));

export const getApps = () =>
  JSON.parse(localStorage.getItem("applications") || "[]");

export const saveApps = (data) =>
  localStorage.setItem("applications", JSON.stringify(data));