async function showFood(search) {
  const data = await getData(URL_FOOD);
  const list_food = document.querySelector(".right .list_food");
  const data_search_name = data.filter((e) =>
    e.name.toLowerCase().includes(search.toLowerCase()),
  );
  list_food.innerHTML = "";
  data_search_name.forEach((e) => {
    const item = document.createElement("div");
    item.classList.add("col");
    item.innerHTML = `
    <div class="card p-2 gap-2 align-items-center h-100">
                <div class="name-food d-flex align-items-center justify-content-between w-100">
                  <span class="d-flex justify-content-center align-items-center rounded-circle text-white idFood">${e.id}</span>
                  <h5 class="text-nowrap">${e.name}</h5>
                  <div class="icon text-danger d-flex">
                    <i onclick="getidEdit(${e.id})" class="fa-solid fa-pen-to-square edit" data-bs-toggle="modal" data-bs-target="#addfood"></i>
                    <i data-bs-toggle="modal" data-bs-target="#delete_food" onclick = "getIdFood(${e.id})" class="fa-solid fa-trash del"></i>
                  </div>
                </div>
                <div class="img-food">
                  <img src="${e.image}" alt="">
                </div>
                <h4 class="text-danger">${e.price}$</h4>
                <div class="btn-quantity d-flex justify-content-center align-items-center gap-2">
                  <button onclick="minus()" class="btn-decrease">-</button>
                  <p class="border border-1 px-4 py-2 quantity rounded">0</p>
                  <button onclick="plus()" class="btn-increase">+</button>
                </div>
              </div>`;
    list_food.appendChild(item);
    const minus = item.querySelector(".btn-decrease");
    const quantity = item.querySelector(".quantity");
    const plus = item.querySelector(".btn-increase");
    plus.addEventListener("click", () => {
      quantity.innerText = parseInt(quantity.innerText) + 1;
    });
    minus.addEventListener("click", () => {
      if (parseInt(quantity.innerText) > 0) {
        quantity.innerText = parseInt(quantity.innerText) - 1;
      }
    });
  });
}
showFood("");
let selectedFoodImageFile;
const image = document.querySelector("#image");
const logo_dine = document.querySelector(".logo_dine");
image.addEventListener("change", (e) => {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.readAsDataURL(file);

  // Sau khi đọc xong ảnh, hiển thị preview lên giao diện
  reader.onload = (e) => {
    logo_dine.src = e.target.result;
  };

  selectedFoodImageFile = file; // Lưu lại file để upload sau
});
let idEdit;
const upload = document.querySelector(".upload");
upload.addEventListener("click", async (event) => {
  const foodName = document.getElementById("foodName").value;
  const price = document.querySelector("#price").value;
  let urlImg;
  if (selectedFoodImageFile) {
    urlImg = await uploadImageToCloudinary(selectedFoodImageFile);
  } else {
    urlImg = logo_dine.src;
  }
  const newFood = {
    name: foodName,
    price: price,
    image: urlImg,
  };
  if (idEdit) {
    updated(URL_FOOD, { ...newFood, id: idEdit });
  } else {
    add(URL_FOOD, newFood);
  }
});

function getIdFood(id) {
  const dl_id = document.getElementById("dl_id");
  dl_id.innerText = id;
}

async function deleteFood() {
  const dl_id = document.getElementById("dl_id");
  await deleted(URL_FOOD, dl_id.innerText);
}

async function getidEdit(id) {
  idEdit = id;
  const data = await getData(URL_FOOD);
  const food = data.find((e) => e.id == id);
  const modaltitle = document.querySelector(".title_edit");
  const foodName = (document.getElementById("foodName").value = food.name);
  const price = (document.getElementById("price").value = food.price);
  const img_food = (document.getElementById("img_food").src = food.image);
  modaltitle.innerText = "Edit Food";
  const btn_edit = document.getElementById("btn_edit");
  btn_edit.innerText = "EDIT";
}

function modal_add() {
  const modaltitle = document.querySelector(".title_edit");
  const foodName = (document.getElementById("foodName").value = "");
  const price = (document.getElementById("price").value = "");
  const img_food = (document.getElementById("img_food").src =
    "../image/logo.png");
  modaltitle.innerText = "Add Food";
  const btn_edit = document.getElementById("btn_edit");
  btn_edit.innerText = "ADD";
}

const btn_order = document.querySelector(".btn-order");
btn_order.addEventListener("click", async () => {
  const sl_table = document.getElementById("choose_tb");
  const listFood = document.querySelectorAll(".list_food  .col");
  const data = await getData(URL_ORDER);
  const orderOld = data.find((e) => e.id == sl_table.value);
  const bill = orderOld ? orderOld.bill : [];
  listFood.forEach((item, index) => {
    const quantity = item.querySelector(".quantity").innerText;
    if (quantity > 0) {
      const idFood = item.querySelector(".idFood").innerText;
      const indexBill = bill.findIndex((e) => e.idFood == idFood);
      if (indexBill == -1) {
        bill.push({ idFood: idFood, quantity: parseInt(quantity) });
      } else {
        bill[indexBill].quantity += parseInt(quantity);
      }
    }
  });
  const order = {
    id: sl_table.value,
    bill: bill,
  };
  if (orderOld) {
    updated(URL_ORDER, order);
  } else {
    add(URL_ORDER, order);
  }
});

const search = document.querySelector(".sub");
const submit = document.querySelector(".btn-submit");
submit.addEventListener("click", () => {
  showFood(search.value);
});
