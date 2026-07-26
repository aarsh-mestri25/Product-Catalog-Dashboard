const chartCanvas = document.getElementById("categoryChart");

let reviewChart;

const updateChart = (products) => {
  const topProducts = [...products]
    .sort((a, b) => b.rating.count - a.rating.count)
    .slice(0, 10);

  const labels = topProducts.map((product) =>
    product.title.length > 15
      ? product.title.substring(0, 15) + "..."
      : product.title,
  );

  const reviews = topProducts.map((product) => product.rating.count);

  if (reviewChart) {
    reviewChart.destroy();
  }

  reviewChart = new Chart(chartCanvas, {
    type: "bar",

    data: {
      labels: labels,

      datasets: [
        {
          label: "Reviews",
          data: reviews,
          backgroundColor: "#0d6efd",
          borderRadius: 8,
          maxBarThickness: 55,
        },
      ],
    },

    options: {
      responsive: true,
      maintainAspectRatio: true,
      aspectRatio: 2,

      plugins: {
        legend: {
          display: false,
        },

        title: {
          display: true,
          text: "Top 10 Most Reviewed Products",
        },
      },

      scales: {
        x: {
          ticks: {
            maxRotation: 45,
            minRotation: 45,
          },
        },

        y: {
          beginAtZero: true,
          title: {
            display: true,
            text: "Number of Reviews",
          },
        },
      },
    },
  });
};
