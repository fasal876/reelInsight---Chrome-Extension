chrome.runtime.onInstalled.addListener(async () => {
  try {
    const data = await chrome.storage.local.get(["reelCount"]);
    console.log(data.reelCount);
    if (!data.reelCount) {
      await intializeStorage();
      console.log("storage initialized");
    }
    await initializeAlarm();
    console.log("alarms set succesfuly");
  } catch (err) {
    console.log(err);
  }
});

chrome.alarms.onAlarm.addListener(async (alarm) => {
  if (alarm.name === "daily-task") {
    console.log("alarm called");
    cleanExpired();
    await initializeAlarm();
  }
});
let popupPort = null;

chrome.runtime.onConnect.addListener((port) => {
  if (port.name === "content") {
    port.onMessage.addListener((msg) => {
      if (msg.action === "store" && msg.count && msg.date) {
        updateStorage(msg.date, msg.count, updateDateCount);
        if (popupPort) {
          popupPort.postMessage({ action: "increment", value: 1 });
        }
      }
    });
  }
  if (port.name === "popup") {
    initializeAlarm();
    port.onMessage.addListener(async (msg) => {
      if (msg.action === "update-limit" && msg.limit) {
        await updateStorage("limit", msg.limit, updateLimit);
        if (popupPort) {
          popupPort.postMessage({ action: "updated-limit" });
        }
      }
      if (msg.action === "reset-count" && msg.date) {
        updateStorage(msg.date, 0, resetCount);
        if (popupPort) {
          popupPort.postMessage({ action: "reset-success" });
        }
      }
    });
    popupPort = port;
    port.onDisconnect.addListener(() => (popupPort = null));
  }
});

async function intializeStorage() {
  return await chrome.storage.local.set({ reelCount: { limit: 30 } });
}

async function updateStorage(name, data, logic) {
  try {
    const result = await chrome.storage.local.get(["reelCount"]);
    const prev = result.reelCount || {};
    const newData = logic(name, data, prev);
    if (newData || newData == 0) {
      await chrome.storage.local.set({
        reelCount: { ...prev, [name]: newData },
      });
    }
    console.log("storage updated");
  } catch (err) {
    console.log(err);
  }
}

function updateDateCount(date, count, prev) {
  if (prev[date] >= prev.limit) {
    chrome.tabs.update({
      url: chrome.runtime.getURL("block.html"),
    });
    return null;
  }
  const newData = (prev[date] || 0) + count;
  return newData;
}
function updateLimit(limit, value) {
  const newData = value;
  return newData;
}
function resetCount(date) {
  return 0;
}

const initializeAlarm = async () => {
  const tomorrow = new Date().setHours(24, 0, 0, 0);
  console.log("alarms setting");
  return chrome.alarms.create("daily-task", { when: tomorrow });
};

const cleanExpired = async () => {
  const data = await chrome.storage.local.get("reelCount");
  const prev = data?.reelCount || {};
  const keys = Object.keys(prev).filter((key) => key !== "limit");
  const sevenDays = 7 * 24 * 60 * 60 * 1000;
  const today = new Date();
  const todayLocal = today.toLocaleDateString("en-CA");
  today.setHours(0, 0, 0, 0);
  for (let key of keys) {
    const day = new Date(key);
    day.setHours(0, 0, 0, 0);
    if (today - day >= sevenDays) {
      delete prev[key];
    }
  }
  if (!prev[todayLocal]) {
    prev[todayLocal] = 0;
  }
  await chrome.storage.local.set({ reelCount: { ...prev } });
};
