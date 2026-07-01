const email = document.getElementById("email");
const password = document.getElementById("password");

const btn_login = document.querySelector(".btn-login");
btn_login.addEventListener("click", async () => {
  const user = await getData(URL_USER);
  const login = user.find(
    (e) => e.email == email.value && e.password == password.value,
  );

  if (!login) {
    alert("mat khau sai hoac tai khoan ko ton tại");
    return;
  }
  localStorage.setItem("isLogin", JSON.stringify(login));
   window.location.href = "booking.html";
});
