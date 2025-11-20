import { useEffect, useState } from "react";
import { validateInput } from "../utility/validateInput";
import ResetIcon from "../assets/arrow-path.svg";
const Options = ({ limit, port, setLimit }) => {
  const [inputText, setInputText] = useState(limit + "");
  useEffect(() => {
    setInputText(limit + "");
  }, [limit]);
  const handleChange = (e) => {
    setInputText(e.target.value);
  };
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      const limit = validateInput(inputText);
      console.log(limit);
      if (limit === 0 || limit) {
        setLimit(limit);
        port?.current?.postMessage({ action: "update-limit", limit });
      }
    }
  };
  const handleClick = () => {
    if (port?.current) {
      port.current.postMessage({
        action: "reset-count",
        date: new Date().toLocaleDateString("en-CA"),
      });
    }
  };

  return (
    <div className="text-base py-5">
      <div className="flex my-2">
        <span className="flex-1">Reset today</span>
        <button onClick={handleClick}>
          <img src={ResetIcon} alt="reset" className="w-6" />
        </button>
      </div>
      <div className="flex my-3">
        <span className="flex-1">Limit</span>
        <input
          className="flex-0 px-1 text-right max-w-20 focus:outline-0"
          value={inputText}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
        />
      </div>
    </div>
  );
};

export default Options;
