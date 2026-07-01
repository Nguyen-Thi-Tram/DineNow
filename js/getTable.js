const num = document.querySelector(".num");

async function showTable() {
  // kiem ve select thung chua
  const order_tb = document.querySelector("#choose_tb");
  const data = await getData(URL_TABLE);
  const book_table = document.querySelector(".right .right-main .book_table");
  data.forEach((e) => {
    // if !status   <option value="">Table 1</option>
    if (!e.status) {
      order_tb.innerHTML += `<option value="${e.id}"> </i>Table ${e.id}</option>`;
    }
    const img = e.status ? "../image/anh1.png" : "../image/anh2.png";
    const booking = e.status
      ? `<p onclick="getID(${e.id})" data-bs-toggle="modal" data-bs-target="#booking" class="booking position-relative p-1 mb-0 bg-warning rounded">
                      <i class="fa-solid fa-calendar mx-1"></i>BOOKING
                    </p>`
      : `<div class="">
                      <button onclick="getid_addtb(${e.id})"
                        class="border border-0 rounded bg-success text-white px-2 py-1"
                      >
                        <i  class="fa-solid fa-plus"></i>ADD
                      </button>
                      <button onclick="getID(${e.id})" data-bs-toggle="modal" data-bs-target="#cart"
                        class="border border-0 rounded bg-danger text-white px-2 py-1"
                      >
                        <i class="fa-solid fa-cart-shopping"></i>CART
                      </button>
                    </div>`;
    book_table.innerHTML += `<div class="col">
                <div class="card border border-1 py-4 rounded shadow bg-white">
                  <span
                    class="border border-1 rounded-circle d-inline-flex justify-content-center align-items-center mx-4 text-white fw-bold"
                    >${e.id}</span
                  >
                  <div
                    class="box-booking d-flex flex-column align-items-center gap-4 mt-3"
                  >
                    <img src=${img} alt="" />
                    ${booking}
                  </div>
                </div>
              </div>
              `;
  });
}
showTable();

const send = document.querySelector(".send");
send.addEventListener("click", (event) => {
  const customerName = document.querySelector("#customerName").value;
  const quantity = document.querySelector("#quantity").value;
  const num = document.querySelector(".num").innerText;
  const newUpdate = {
    id: num,
    customerName: customerName,
    quantity: quantity,
    status: false,
  };
  updated(URL_TABLE, newUpdate);
});

function getid_addtb(id) {
  const sl_table = (document.getElementById("choose_tb").value = id);
  listBox[1].style.display = "none";
  listBox[2].style.display = "block";
}

let total_sum = 0;
let stt = 1;
async function getID(id) {
  num.innerText = id;
  // kiem thong tin order theo id
  const data = await getData(URL_ORDER);
  const order_data = data.find((e) => e.id == id);
  const food_order = await getData(URL_FOOD);
  const list_order_food = document.querySelector(".list_order_food");
  list_order_food.innerHTML = "";
  order_data.bill.forEach((e) => {
    const food_bill = food_order.find((f) => f.id == e.idFood);
    total_sum += parseInt(food_bill.price * e.quantity);
    list_order_food.innerHTML += `
    <tr>
      <th scope="row">${stt++}</th>
      <td><img style="width: 70px;" src="${food_bill.image}" alt=""></td>
      <td>${food_bill.name}</td>
      <td>${e.quantity}</td>
      <td>${food_bill.price}$</td>
      <td>${e.quantity * food_bill.price}$</td>
    </tr>
    `;
  });
  list_order_food.innerHTML += `<tr>
      <td class="text-danger fw-bold" colspan="5">Tổng tiền</td>
      <td>${total_sum}$</td>
    </tr>`;
}

const find_bill = document.querySelector(".find_bill");
find_bill.addEventListener("click", async () => {
  // console.log(num.innerText);
  const newTable = {
    id: num.innerText,
    customerName: "",
    quantity: "",
    status: true,
  };

  const now = new Date();
  const day = now.getDate();
  const month = now.getMonth() + 1;
  const year = now.getFullYear();

  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();
  const dateTime =
    day + "/" + month + "/" + year + " " + hour + ":" + minute + ":" + second;
  // them vao bang payBill
  const dt_order = await getData(URL_ORDER);
  const order = dt_order.find((e) => e.id == num.innerText);
  const paybill = {
    idTable: num.innerText,
    bill: order.bill,
    total: total_sum,
    created_at: dateTime,
  };
  add(URL_PAYBILL, paybill);
  updated(URL_TABLE, newTable);
  deleted(URL_ORDER, num.innerText);
});

// lấy tất cả hoá đơn ra
async function showBills() {
  const paybill = await getData(URL_PAYBILL);
  const name_food = await getData(URL_FOOD);
  // const name_food_bill = name_food.find((n) => n.id == paybill.bill.idFood);
  const list_bill = document.querySelector(".list_bill");
  list_bill.innerHTML = "";
  paybill.forEach((e) => {
    let htmlBill = "";
    e.bill.forEach((food) => {
      const info_name_food = name_food.find((f) => f.id == food.idFood);
      const totalFood = info_name_food.price * food.quantity;
      htmlBill += `<p>
                      ${info_name_food.name} x ${food.quantity} = ${totalFood}$
                    </p>`;
    });

    list_bill.innerHTML += `<div class="col">
                <div class="card rounded h-100">
                  <h4 class="p-2 bg-success text-white rounded-top ">Bàn số: ${e.idTable}</h4>
                <div class="content p-4 ">
                 ${htmlBill}
                </div>
                <hr>
                <p class="p-4"><b>Tổng cộng ${e.total}$ </b>Thanh toán lúc: ${e.created_at}</p>
                </div>
              </div>`;
  });
}
showBills();
