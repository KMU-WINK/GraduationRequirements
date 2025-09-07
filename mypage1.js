document.addEventListener("DOMContentLoaded", async () => {
  try {
    const res = await fetch("/api/user-info", { credentials: "include" });
    const data = await res.json();

    document.getElementById("name").textContent = data.name;
    document.getElementById("year").textContent = data.year;
    document.getElementById("student-id").textContent = data.studentId;
    document.getElementById("department").textContent = data.department;
    document.getElementById("major").textContent = data.major;
    document.getElementById("gpa").textContent = data.gpa;
    document.getElementById("progress").textContent = data.progress;
  } catch (err) {
    console.error("정보 불러오기 실패:", err);
  }
});