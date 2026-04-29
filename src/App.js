import React, { useEffect, useRef, useState } from "react";
import confetti from "canvas-confetti";

export default function App() {
  const [secondsLeft, setSecondsLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);
 
  useEffect(() => {
    if (!isRunning) return;
  
    if (secondsLeft <= 0) return;
  
    intervalRef.current = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(intervalRef.current);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
  
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);
  
  const [mode, setMode] = useState("calm"); // calm / energy
  const [soundOn, setSoundOn] = useState(true);

  const [zoomieMode, setZoomieMode] = useState("flow");
  // "flow" = Zoomies Flow (Pomodoro system)
  // "sprint" = Zoomie Sprint (simple timer)
  const [phase, setPhase] = useState("focus"); // focus / break
  const [pomodoroCycle, setPomodoroCycle] = useState(0);

  const [selectedDuration, setSelectedDuration] = useState(25);

  const [task, setTask] = useState("");

  const [done, setDone] = useState(false);

  const intervalRef = useRef(null);
  const dingRef = useRef(null);
  const start = () => {
    setIsRunning(true);
  
    if (zoomieMode === "flow") {
      setPhase("focus");
    }
  };
  
  const pause = () => {
    setIsRunning(false);
  };
  
  const setTime = (mins) => {
    clearInterval(intervalRef.current);
    setSecondsLeft(mins * 60);
    setIsRunning(false);
    setSelectedDuration(mins);
  
    if (zoomieMode === "flow") {
      setPhase("focus");
    }
  };
  const circleBtn = {
    width: 72,
    height: 72,
    borderRadius: "50%",
    border: "none",
    background: "#7fd6d6",
    fontWeight: 700,
    cursor: "pointer",
    boxShadow: "0 6px 16px rgba(0,0,0,0.15)",
  };

  const timerStyle = {
    fontSize: "25vw",
    fontFamily: "monospace",
    fontWeight: 800,
    transform: mode === "calm" ? "scale(1)" : "scale(1.05)",
    transition: "all 0.6s ease",
    animation: mode === "calm"
    ? "breathe 6s ease-in-out infinite"
    : "none",
  };
  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const SliderToggle = ({ left, right, value, onChange }) => {
    return (
      <div
        onClick={() => onChange(!value)}
        style={{
          width: 140,
          height: 42,
          borderRadius: 999,
          background: "#7fd6d6",
          display: "flex",
          alignItems: "center",
          padding: 4,
          cursor: "pointer",
          position: "relative",
          userSelect: "none",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 4,
            left: value ? "50%" : "4px",
            width: "calc(50% - 6px)",
            height: 34,
            borderRadius: 999,
            background: "#ff4fa3",
            transition: "all 0.25s ease",
          }}
        />
  
        <div style={{ flex: 1, textAlign: "center", zIndex: 2, fontSize: 12 }}>
          {left}
        </div>
  
        <div style={{ flex: 1, textAlign: "center", zIndex: 2, fontSize: 12 }}>
          {right}
        </div>
      </div>
    );
  };
  
  
   return (
    <div
    style={{
      height: "100vh",
      display: "flex",
      fontFamily: "sans-serif",
      background: mode === "calm"
        ? "linear-gradient(180deg, #ffd6ec, #fff0f7)"
        : "linear-gradient(135deg, #ff69b4, #ffb6d9)",
    }}
  >
        
        {/* CENTER */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* TIMER */}
          <div style={timerStyle}>
            {mins}:{secs}
          </div>
    
          {/* ACTION BUTTONS */}
          <div style={{ display: "flex", gap: 16, marginTop: 18 }}>
            <button style={circleBtn} onClick={start}>GO</button>
            <button style={circleBtn} onClick={pause}>PAUSE</button>
            <button
              style={circleBtn}
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(selectedDuration * 60);
              }}
            >
              RESET
            </button>
          </div>
    
          {/* PRESETS */}
          <div
            style={{
              display: "flex",
              gap: 10,
              marginTop: 16,
              justifyContent: "center",
            }}
          >
            {[5, 10, 15, 25].map((m) => {
              const isActive = selectedDuration === m;
    
              return (
                <button
                  key={m}
                  onClick={() => setTime(m)}
                  style={{
                    padding: "6px 14px",
                    borderRadius: 999,
                    border: "none",
                    cursor: "pointer",
                    fontSize: 12,
                    background: isActive ? "#ffb3da" : "#bfeeee",
                    color: "#123",
                    boxShadow: isActive
                      ? "0 0 12px rgba(255, 120, 190, 0.6)"
                      : "none",
                    transform: isActive ? "scale(1.05)" : "scale(1)",
                    transition: "all 0.2s ease",
                  }}
                >
                  {m}
                </button>
              );
            })}
          </div>
        </div>
    
        {/* RIGHT PANEL */}
        <div
          style={{
            width: 260,
            padding: 20,
            display: "flex",
            flexDirection: "column",
            gap: 14,
          }}
        >
          {/* SLIDERS */}
          <SliderToggle
            left="🔇"
            right="🔊"
            value={soundOn}
            onChange={setSoundOn}
          />
    
          <SliderToggle
            left="🌿 Calm"
            right="⚡ Energy"
            value={mode === "energy"}
            onChange={(v) => setMode(v ? "energy" : "calm")}
          />
    
          <SliderToggle
            left="🍅 Flow"
            right="⚡ Sprint"
            value={zoomieMode === "sprint"}
            onChange={(v) =>
              setZoomieMode(v ? "sprint" : "flow")
            }
          />
    
          {/* TASK */}
          <div style={{ marginTop: 10 }}>
            <div style={{ fontWeight: 600, marginBottom: 8 }}>
              Focus task
            </div>
    
            <input
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="What are you focusing on?"
              style={{
                width: "100%",
                padding: "10px 12px",
                borderRadius: 12,
                border: "1px solid #ddd",
              }}
            />
          </div>
        </div>
    
        {/* DONE POPUP */}
        {done && (
          <div
            style={{
              position: "absolute",
              top: "40%",
              left: "50%",
              transform: "translate(-50%, -50%)",
              background: "white",
              padding: 20,
              borderRadius: 20,
              fontWeight: 700,
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
              zIndex: 999,
            }}
          >
            🎉 Zoomies complete! You crushed it ✨
          </div>
)}
</div>
);
}