const name_user = document.getElementById("name_user");
const email = document.getElementById("email");
const password = document.getElementById("password");
const repassword = document.getElementById("repassword");

const btn_signin = document.querySelector(".btn-signin");
btn_signin.addEventListener("click", () => {
  if (password.value != repassword.value) {
    alert("Mật khẩu không trùng khớp!");
    return;
  }
  const user = {
    name: name_user.value,
    email: email.value,
    password: password.value,
    address: "",
    birth: "",
    phone: "",
    image: "../image/user.avif",
  };
  add(URL_USER, user);
});
