let contentPort = chrome.runtime.connect({ name: "content" });
const dateFormat = Intl.DateTimeFormat("en-CA");
contentPort.onDisconnect.addListener(() => {
  console.log("Content port disconnected. Reconnecting...");
  contentPort = chrome.runtime.connect({ name: "content" });
});

const set = new Set();
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entrie) => {
      if (entrie.isIntersecting && entrie.intersectionRatio > 0.7) {
        contentPort.postMessage({
          action: "store",
          count: 1,
          date: dateFormat.format(new Date()),
        });
      }
    });
  },
  { threshold: 0.7 }
);
setInterval(() => {
  const videos = document.querySelectorAll("video");
  videos.forEach((video) => {
    if (!set.has(video)) {
      observer.observe(video);
      set.add(video);
    }
  });
}, 2000);
