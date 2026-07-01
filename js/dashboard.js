async function getDataTable() {
  const dt_table = await getData(URL_TABLE);
  const a = dt_table.reduce((count, e) => (e.status ? count + 1 : count), 0);
  const tb_ready = document.getElementById("tb_ready");
  tb_ready.innerText = a;
  const orders = await getData(URL_ORDER);
  const b = orders.length;
  const payment = document.getElementById("payment");
  payment.innerText = b;
}
getDataTable();

async function showBarChart() {
  const dt_paybill = await getData(URL_PAYBILL);
  const bar = [];
  dt_paybill.forEach((element) => {
    const index = bar.findIndex((e) => e.idTable == element.idTable);
    if (index == -1) {
      bar.push({ idTable: element.idTable, total: element.total });
    } else {
      bar[index].total += parseInt(element.total);
    }
  });
  const ctx = document.createElement("canvas");
  const bar_chart = document.getElementById("bar_chart");
  bar_chart.appendChild(ctx);
  new Chart(ctx, {
    type: "bar",
    data: {
      labels: bar.map((e) => `Table ${e.idTable}`),
      datasets: [
        {
          label: "My First Dataset",
          data: bar.map((e) => e.total),
          backgroundColor: [
            "rgba(255, 99, 132, 0.2)",
            "rgba(255, 159, 64, 0.2)",
            "rgba(255, 205, 86, 0.2)",
            "rgba(75, 192, 192, 0.2)",
            "rgba(54, 162, 235, 0.2)",
            "rgba(153, 102, 255, 0.2)",
            "rgba(201, 203, 207, 0.2)",
          ],
          borderColor: [
            "rgb(255, 99, 132)",
            "rgb(255, 159, 64)",
            "rgb(255, 205, 86)",
            "rgb(75, 192, 192)",
            "rgb(54, 162, 235)",
            "rgb(153, 102, 255)",
            "rgb(201, 203, 207)",
          ],
          borderWidth: 1,
        },
      ],
    },
    options: {
      scales: {
        y: {
          beginAtZero: true,
        },
      },
    },
  });
}

showBarChart();

async function showLineChart() {
  const dt_paybill = await getData(URL_PAYBILL);
  const bar = [];
  dt_paybill.forEach((element) => {
    const index = bar.findIndex((e) => e.idTable == element.idTable);
    if (index == -1) {
      bar.push({ idTable: element.idTable, total: element.total });
    } else {
      bar[index].total += parseInt(element.total);
    }
  });
  const ctx = document.createElement("canvas");
  const line_chart = document.getElementById("line_chart");
  line_chart.appendChild(ctx);
  new Chart(ctx, {
    type: "line",
    data: {
      labels: bar.map((e) => `Table ${e.idTable}`),
      datasets: [
        {
          label: "My First Dataset",
          data: bar.map((e) => e.total),
          fill: false,
          borderColor: "rgb(75, 192, 192)",
          tension: 0.1,
        },
      ],
    },
  });
}
showLineChart();

async function showPieChart() {
  const dt_paybill = await getData(URL_PAYBILL);
  const bar = [];
  dt_paybill.forEach((element) => {
    const index = bar.findIndex((e) => e.idTable == element.idTable);
    if (index == -1) {
      bar.push({ idTable: element.idTable, total: element.total });
    } else {
      bar[index].total += parseInt(element.total);
    }
  });
  const ctx = document.createElement("canvas");
  const pie_chart = document.getElementById("pie_chart");
  pie_chart.appendChild(ctx);
  new Chart(ctx, {
    type: "doughnut",
    data: {
      labels: bar.map((e) => `Table ${e.idTable}`),
      datasets: [
        {
          label: "My First Dataset",
          data: bar.map((e) => e.total),
          backgroundColor: [
            "rgb(255, 99, 132)", // Hồng
            "rgb(54, 162, 235)", // Xanh dương
            "rgb(255, 205, 86)", // Vàng
            "rgb(75, 192, 192)", // Xanh ngọc
            "rgb(153, 102, 255)", // Tím
            "rgb(255, 159, 64)", // Cam
            "rgb(201, 203, 207)", // Xám
            "rgb(255, 99, 255)", // Hồng tím
            "rgb(99, 255, 132)", // Xanh lá
            "rgb(255, 140, 0)", // Cam đậm
            "rgb(0, 200, 83)", // Xanh lá đậm
            "rgb(121, 85, 72)", // Nâu
          ],
          hoverOffset: 4,
        },
      ],
    },
  });
}
showPieChart();
