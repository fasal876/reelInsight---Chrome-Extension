import {
  Chart,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
  Legend,
  Title,
} from "chart.js";
import annotationPlugin from "chartjs-plugin-annotation";
Chart.register(
  annotationPlugin,
  LineController,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Filler,
  Legend,
  Title
);

export const initChart = (x, y, limit, canvas) => {
  const ctx = canvas.current.getContext("2d");
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.current.height);
  gradient.addColorStop(0, "#2d54e0ff");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  return new Chart(ctx, {
    type: "line",
    data: {
      labels: [...x],
      datasets: [
        {
          data: [...y],
          borderWidth: 2,
          label: "reels watched",
          legend: false,
          fill: "origin",
          backgroundColor: gradient,
          borderColor: "#2e55e0ff",
          pointRadius: 0,
          pointHitRadius: 5,
        },
      ],
    },
    options: {
      responsive: true,
      aspectRatio: 1,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false },
        title: {
          display: true,
          text: "Past 7 days watch history",
          padding: 20,
        },
        annotation: {
          annotations: {
            line1: {
              type: "line",
              yMin: limit || 50,
              yMax: limit || 50,
              borderColor: "rgba(45, 84, 224, 0.5)",
              borderWidth: 2,
            },
          },
        },
      },
      scales: {
        x: {
          grid: {
            display: false,
          },
        },
        y: {
          grid: {
            display: false,
          },
          suggestedMin: 0,
        },
      },
    },
  });
};
