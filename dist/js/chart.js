const pieChartConfig = {
  series: [44, 55, 13, 43, 22],
  chart: {
    type: "pie",
    width: 320,
    height: 320,
    toolbar: {
      show: false,
    },
  },
  title: {
    show: "",
  },
  dataLabels: {
    enabled: false,
  },
  colors: ["#020617", "#ff8f00", "#00897b", "#1e88e5", "#d81b60"],
  legend: {
    show: false,
  },
};
 
const pie_chart = new ApexCharts(document.querySelector(".pie-chart"), pieChartConfig);
 
pie_chart.render();
{/* </script> */}