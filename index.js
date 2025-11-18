let myChart = null;
document.addEventListener("DOMContentLoaded", async () => {
  let count = 0;
  let limitElement = document.getElementById("limit");
  let resetButton = document.getElementById("resetButton");
  let countElement = document.getElementById("count");
  try {
    count = await fetchStorage();
    const port = chrome.runtime.connect({ name: "popup" });
    port.onMessage.addListener((msg) => {
      if (msg.action === "increment") {
        countElement.textContent = count++;
      }
      if (msg.action === "updated-limit") {
        console.log("update called");
        fetchStorage();
      }
      if (msg.action === "reset-success") {
        countElement.textContent = 0;
      }
    });

    limitElement.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const limit = validate(event?.target?.value);
        if (limit) {
          port.postMessage({ action: "update-limit", limit });
        }
      }
    });
    resetButton.addEventListener("click", () => {
      console.log("button");
      port.postMessage({
        action: "reset-count",
        date: new Date().toLocaleDateString(),
      });
    });
  } catch (err) {
    console.log(err);
  }
});

const fetchStorage = async () => {
  try {
    const today = new Date().toLocaleDateString("en-CA");
    const data = await chrome.storage.local.get(["reelCount"]);
    let storedData = data?.reelCount?.[today];

    console.log(data);
    if (data?.reelCount) {
      const reelCount = {
        "12/08/2025": 35,
        "13/08/2025": 150,
        limit: 35,
        "14/08/2025": 200,
        "15/08/2025": 250,
        "16/08/2025": 300,
        "17/08/2025": 400,
      };
      const keys = Object.keys(data.reelCount).filter((key) => key !== "limit");
      console.log(keys);
      const values = keys.map((key) => data.reelCount[key]);
      const limit = data.reelCount.limit;
      drawChart(
        keys.map((date) => {
          const dateString = new Date(date).toLocaleDateString(undefined, {
            day: "numeric",
            month: "numeric",
          });
          return dateString;
        }),
        values,
        limit
      );
    }
    document.getElementById("count").textContent = storedData || 0;
    document.getElementById("limit").value = data.reelCount.limit || 25;
    return storedData;
  } catch (err) {
    console.log(err);
  }
};

const drawChart = (labels, values, limit) => {
  const canvas = document.getElementById("chart");
  const ctx = canvas.getContext("2d");
  if (myChart) {
    myChart.destroy();
  }
  const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, "#2d54e0ff");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  myChart = new Chart(ctx, {
    type: "line",
    data: {
      labels: [...labels],
      datasets: [
        {
          data: [...values],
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

const validate = (number) => {
  if (Number(number)) {
    const parsed = parseInt(number);
    if (parsed > 0 && parsed < 1000) {
      return parsed;
    }
  }
  return null;
};
