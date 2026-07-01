const URL_TABLE = "http://localhost:3000/tables";
const URL_FOOD = "http://localhost:3000/foods";
const URL_ORDER = "http://localhost:3000/orders";
const URL_PAYBILL = "http://localhost:3000/payBills";;
const URL_USER = "http://localhost:3000/users"

async function getData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Lỗi khi lấy dữ liệu:", error);
  }
}

async function add(url, object) {
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(object),
    });
  } catch (error) {
    console.error("Lỗi khi thêm dữ liệu:", error);
  }
}

async function updated(url, newData) {
  try {
    const response = await fetch(`${url}/${newData.id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(newData),
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();
    console.log("Cập nhật thành công:", data);
  } catch (error) {
    console.error("Lỗi khi cập nhật:", error);
  }
}

async function deleted(url, id) {
  try {
    const response = await fetch(`${url}/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    console.log("Xóa thành công!");
  } catch (error) {
    console.error("Lỗi khi xóa dữ liệu:", error);
  }
}
