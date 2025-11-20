import { useEffect, useRef, useState } from "react";
import Header from "./Header";
import Insight from "./Insight";
import Options from "./Options";

const App = () => {
  const [count, setCount] = useState(0);
  const [limit, setLimit] = useState(50);
  const [yAxis, setYAxis] = useState([]);
  const [xAxis, setXAxis] = useState([]);
  const port = useRef(null);
  useEffect(() => {
    //fetch from storage
    chrome.storage.local.get(["reelCount"], (reelCount) => {
      const today = new Date().toLocaleDateString("en-CA");
      const reelData = reelCount?.reelCount;
      const keys = Object.keys(reelData).filter((key) => key !== "limit");
      setXAxis(
        keys.map((key) =>
          new Date(key).toLocaleDateString(undefined, {
            day: "numeric",
            month: "numeric",
          })
        )
      );
      setYAxis(keys.map((key) => reelData[key]));
      setLimit(reelData.limit);
      setCount(reelData[today] || 0);
    });
  }, [limit, count]);

  useEffect(() => {
    //connect to service worker
    port.current = chrome.runtime.connect({ name: "popup" });
    port?.current?.onMessage.addListener((msg) => {
      if (msg.action === "increment") {
        setCount((prev) => prev + 1);
      }
      if (msg.action === "reset-success") {
        setCount(0);
      }
    });
  }, []);

  return (
    <div className="w-63 px-7 py-2  box-content">
      <Header count={count} />
      <Insight xAxis={xAxis} yAxis={yAxis} limit={limit} />
      <Options limit={limit} port={port} setLimit={setLimit} />
    </div>
  );
};

export default App;
