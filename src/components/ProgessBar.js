import React, { useState, useEffect } from "react";

function ProgressBar() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const intervalId = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          return 0;
        }

        return prev + 1;
      });
    }, 100);

    return () => clearInterval(intervalId);
  }, []);

  return (
    <div style={{ width: "100%" }}>
      <div
        role="progressbar"
        aria-valuenow={progress}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          width: "100%",
          height: "15px",
          backgroundColor: "#ccc",
          borderRadius: "2px",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            backgroundColor: "blue",
            transition: "width 0.1s linear",
          }}
        />
      </div>

      <p>{progress}%</p>
    </div>
  );
}

export default ProgressBar;
