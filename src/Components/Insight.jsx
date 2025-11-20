import { useEffect, useRef } from "react";
import { initChart } from "../utility/initChar";

const Insight = ({ xAxis, yAxis, limit }) => {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);
  useEffect(() => {
    if (canvasRef.current && chartRef.current) {
      chartRef.current.data.labels = [...xAxis];
      chartRef.current.data.datasets[0].data = [...yAxis];
      chartRef.current.options.plugins.annotation.annotations.line1.yMin =
        limit;
      chartRef.current.options.plugins.annotation.annotations.line1.yMax =
        limit;
      chartRef.current.update();
    } else if (!chartRef.current && canvasRef.current) {
      chartRef.current = initChart(xAxis, yAxis, limit, canvasRef);
    }
  }, [xAxis, yAxis, limit]);
  return (
    <div className="w-full aspect-square">
      <canvas ref={canvasRef} height={200}></canvas>
    </div>
  );
};

export default Insight;
