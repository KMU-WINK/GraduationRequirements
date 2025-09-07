document.addEventListener("DOMContentLoaded", async () => {
  const submitBtn = document.getElementById("submit-btn");

  try {
    const res = await fetch("/api/user-info", { credentials: "include" });
    const data = await res.json();

    document.getElementById("name").value = data.name;
    document.getElementById("year").value = data.year;
    document.getElementById("student-id").value = data.studentId;
    document.getElementById("department").value = data.department;
    document.getElementById("major").value = data.major;
  } catch (err) {
    console.error("정보 불러오기 실패:", err);
  }

  submitBtn.addEventListener("click", async () => {
    const password = document.getElementById("password").value.trim();

    if (!password) {
      alert("비밀번호를 입력해주세요.");
      return;
    }

    const payload = {
      password,
      name: document.getElementById("name").value.trim(),
      year: document.getElementById("year").value.trim(),
      studentId: document.getElementById("student-id").value.trim(),
      department: document.getElementById("department").value,
      major: document.getElementById("major").value
    };

    try {
      const response = await fetch("/api/user-info", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(payload)
      });

      if (response.status === 403) {
        alert("비밀번호가 일치하지 않습니다.");
        return;
      }

      if (!response.ok) {
        throw new Error("저장 실패");
      }

      alert("정보가 성공적으로 저장되었습니다.");
      window.location.href = "mypage1.html";
    } catch (err) {
      console.error("저장 오류:", err);
      alert("정보 저장 중 문제가 발생했습니다.");
    }
  });
});
