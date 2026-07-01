const listItem = document.querySelectorAll(".sidebar .item");
const nav = document.querySelector(".sidebar .nav");
const out = document.querySelector(".sidebar .out");
const navitem = document.querySelectorAll(".sidebar .nav-item");
const listBox = document.querySelectorAll(".right .box");

out.addEventListener("click", () => {
  listItem.forEach((e) => {
    e.classList.toggle("d-none");
    nav.classList.toggle("nav");
  });
});

navitem.forEach((s, index) => {
  s.addEventListener("click", () => {
    console.log(index);
    listBox.forEach((item) => (item.style.display = "none"));
    listBox[index].style.display = "block";
    localStorage.setItem("index", index);
  });
});

const index = localStorage.getItem("index");
if (index) {
  listBox[index].style.display = "block";
}

const drop = document.querySelector(".dropdown");
const menuShow = document.querySelector(".menu_show");
drop.addEventListener("click", () => {
  menuShow.classList.toggle("d-none");
});
const userobj = JSON.parse(localStorage.getItem("isLogin"));
menuShow.innerHTML = `<li class="p-2"><a class="dropdown-item" href="#">${userobj.name}</a></li>
              <li class="p-2"><a class="dropdown-item" href="#">${userobj.email}</a></li>
              <li class="p-2"><a class="dropdown-item logout" href="#">Logout</a></li>`;
const logout = document.querySelector(".logout");
logout.addEventListener("click", () => {
  window.location.href = "login.html";
  localStorage.removeItem("isLogin");
});

// lấy thông tin user
async function showUser() {
  const db_user = await getData(URL_USER);
  const data_user = db_user.find((e) => e.id == userobj.id);
  const info = document.querySelector(".info");

  info.innerHTML += `<div class="info-left">
                <img src="${data_user.image}" alt="" />
                <h2>${data_user.name}</h2>
                <p>Member</p>
                <button data-bs-toggle="modal"
                    data-bs-target="#edituser" class="btn-edit">
                  <i class="fa-solid fa-pen-to-square"></i> Edit
                </button>
              </div>
              <div class="info-right">
                <h3 class="info-text">Information</h3>
                <div class="info-detail">
                  <div class="label">
                    <h4>Email</h4>
                    <p>${data_user.email}</p>
                  </div>
                  <div class="label">
                    <h4>Address</h4>
                    <p>${data_user.address}</p>
                  </div>
                  <div class="label">
                    <h4>Birth</h4>
                    <p>${data_user.birth}</p>
                  </div>
                  <div class="label">
                    <h4>Phone</h4>
                    <p>${data_user.phone}
                  </div>
                </div>
                <div class="follow">
                  <p class="follow-text">Follow me</ơ>
                  <div class="social">
                      <i class="fa-brands fa-facebook"></i>
                      <i class="fa-brands fa-twitter"></i>
                      <i class="fa-brands fa-instagram"></i>
                  </div>
                </div>
              </div>`;
}
showUser();
