const salesData = {
  regions: ["North America", "Europe", "Asia Pacific", "Latin America", "Middle East"],
  regionRevenue: [540, 420, 360, 180, 120],
  months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  monthlySales: [72, 85, 95, 110, 125, 133, 145, 153, 166, 174, 189, 200],
  products: ["Smartphones", "Laptops", "Accessories", "Software", "Services"],
  productSales: [320, 210, 140, 100, 90],
  segments: ["Enterprise", "SMB", "Retail", "Direct", "Channel"],
  segmentCount: [34, 26, 18, 12, 10],
  reps: ["Alicia", "Nina", "Marcus", "Ethan", "Priya"],
  repRevenue: [78, 66, 58, 52, 47],
};

function createChart(ctx, config) {
  return new Chart(ctx, config);
}

const regionChart = createChart(document.getElementById("regionChart"), {
  type: "bar",
  data: {
    labels: salesData.regions,
    datasets: [{
      label: "Revenue ($K)",
      data: salesData.regionRevenue,
      backgroundColor: ["#4f8cff", "#2fc27f", "#ff8c42", "#8b6cff", "#f05d9b"],
      borderRadius: 8,
      maxBarThickness: 40,
    }],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => `$${ctx.parsed.y}K` } },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(15, 23, 42, 0.06)" },
        ticks: { callback: value => `$${value}K` },
      },
      x: {
        grid: { display: false },
      },
    },
  },
});

const trendChart = createChart(document.getElementById("trendChart"), {
  type: "line",
  data: {
    labels: salesData.months,
    datasets: [{
      label: "Monthly Sales ($K)",
      data: salesData.monthlySales,
      borderColor: "#4f8cff",
      backgroundColor: "rgba(79, 140, 255, 0.18)",
      fill: true,
      tension: 0.35,
      pointRadius: 4,
      pointBackgroundColor: "#fff",
      pointBorderColor: "#4f8cff",
      borderWidth: 3,
    }],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => `$${ctx.parsed.y}K` } },
    },
    scales: {
      y: { beginAtZero: false, grid: { color: "rgba(15, 23, 42, 0.06)" } },
      x: { grid: { display: false } },
    },
  },
});

const productChart = createChart(document.getElementById("productChart"), {
  type: "doughnut",
  data: {
    labels: salesData.products,
    datasets: [{
      data: salesData.productSales,
      backgroundColor: ["#4f8cff", "#2fc27f", "#ff8c42", "#8b6cff", "#f05d9b"],
      hoverOffset: 8,
    }],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: "bottom" },
      tooltip: { callbacks: { label: ctx => `${ctx.label}: ${ctx.parsed}%` } },
    },
  },
});

const segmentChart = createChart(document.getElementById("segmentChart"), {
  type: "polarArea",
  data: {
    labels: salesData.segments,
    datasets: [{
      data: salesData.segmentCount,
      backgroundColor: ["#4f8cff", "#2fc27f", "#ff8c42", "#8b6cff", "#f05d9b"],
    }],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: "right" },
    },
    scales: {
      r: { grid: { color: "rgba(15, 23, 42, 0.06)" } },
    },
  },
});

const repChart = createChart(document.getElementById("repChart"), {
  type: "bar",
  data: {
    labels: salesData.reps,
    datasets: [{
      label: "Revenue ($K)",
      data: salesData.repRevenue,
      backgroundColor: "#2fc27f",
      borderRadius: 8,
      maxBarThickness: 40,
    }],
  },
  options: {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: { callbacks: { label: ctx => `$${ctx.parsed.y}K` } },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: "rgba(15, 23, 42, 0.06)" },
        ticks: { callback: value => `$${value}K` },
      },
      x: { grid: { display: false } },
    },
  },
});
