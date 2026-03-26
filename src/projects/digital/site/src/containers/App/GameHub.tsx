import { useState } from "react";
import levelsData from "../../../../api/game/levels.json";
import { GameProgress } from "../../../../api/game/GameProgress";


export const GameHub = () => {
    const [hoveredCard, setHoveredCard] = useState<string | undefined>(undefined);

    const levels = levelsData.levels;
    const allIds = levels.map((l: any) => l.levelId);
    const completed = GameProgress.getCompletedLevels();

    // Determine Continue Level
    let continueLevelId = allIds[0];
    for (let i = 0; i < allIds.length; i++) {
        if (completed.includes(allIds[i])) {
            continueLevelId = allIds[i + 1] || allIds.at(-1);
        } else {
            break;
        }
    }

    const playLevel = (id: string, isUnlocked: boolean) => {
        if (!isUnlocked)
return;
        window.location.search = "?level=" + id;
    };

    const resetProgress = () => {
        if (window.confirm("Are you sure you want to reset all your progress?")) {
            GameProgress.resetProgress();
            window.location.reload();
        }
    };

    // OpenCircuits Grid Pattern Theme Background
    return (
        <div style={{
            minHeight:       "100vh",
            backgroundColor: "#d1d5db", // OpenCircuits light grey workspace
            backgroundImage: "linear-gradient(#9ca3af 1px, transparent 1px), linear-gradient(90deg, #9ca3af 1px, transparent 1px)",
            backgroundSize:  "40px 40px",
            color:           "#e5e7eb",
            padding:         "0",
            display:         "flex",
            flexDirection:   "column",
            alignItems:      "center",
            justifyContent:  "center",
            overflow:        "hidden"
        }}>
            {/* Top Navbar overlapping */}
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "50px", background: "#212121", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: "1px solid #000", zIndex: 1000 }}>
                <div style={{ fontSize: "24px", color: "#e5e7eb", fontFamily: '"Orbitron", sans-serif', fontWeight: "800", letterSpacing: "1px", whiteSpace: "nowrap" }}>Circuit Quest</div>
                <button type="button" style={{ background: "transparent", border: "1px solid #444", color: "#bbb", padding: "5px 10px", borderRadius: "4px", cursor: "pointer", transition: "all 0.2s" }} onClick={resetProgress} onMouseEnter={(e) => e.currentTarget.style.color = "white"} onMouseLeave={(e) => e.currentTarget.style.color = "#bbb"}>Reset Progress</button>
            </div>

            <div style={{ background: "#212121", padding: "40px", borderRadius: "8px", boxShadow: "0px 10px 40px rgba(0,0,0,0.6)", width: "95%", maxWidth: "1600px", textAlign: "center", border: "1px solid #333" }}>
                <h1 style={{ fontSize: "2.5rem", margin: "0 0 10px 0", color: "#fff" }}>Level Select</h1>
                <p style={{ color: "#aaa", marginBottom: "40px" }}>Select a node to continue designing your logic boards</p>

                <button type="button" style={{ padding: "12px 30px", background: "#10b981", color: "white", fontSize: "1.1rem", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", marginBottom: "50px", boxShadow: "0 4px 6px rgba(16, 185, 129, 0.4)", transition: "transform 0.1s" }} onClick={() => playLevel(continueLevelId, true)} onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"} onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                    Continue Where You Left Off →
                </button>

                {/* Overlapping Cards Container */}
                <div style={{ display: "flex", justifyContent: "center", alignItems: "center", padding: "20px 20px 60px 20px", perspective: "1000px" }}>
                    {levels.map((level: any, index: number) => {
                        const isCompleted = completed.includes(level.levelId);
                        const isUnlocked = isCompleted || GameProgress.isLevelUnlocked(level.levelId, allIds);
                        const isHovered = hoveredCard === level.levelId;
                        const defaultRotation = index % 2 === 0 ? 3 : -3;

                        return (
                            <div
                                key={level.levelId}
                                style={{
                                    width:           "240px",
                                    height:          "320px",
                                    backgroundColor: isUnlocked ? "#1e1e1e" : "#1a1a1a",
                                    border:          `2px solid ${isCompleted ? "#10b981" : (isUnlocked ? "#3b82f6" : "#2a2a2a")}`,
                                    borderRadius:    "12px",
                                    padding:         "20px",
                                    marginLeft:      index === 0 ? "0px" : "-160px",
                                    boxShadow:       isHovered ? "0px 20px 40px rgba(0,0,0,0.9)" : "-10px 0px 20px rgba(0,0,0,0.7)",
                                    position:        "relative",
                                    zIndex:          isHovered ? 100 : levels.length - index,
                                    transition:      "all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1)",
                                    transform:       isHovered ? "translateY(-40px) scale(1.1) rotate(0deg)" : `rotate(${defaultRotation}deg)`,
                                    cursor:          isUnlocked ? "pointer" : "not-allowed",
                                    opacity:         isUnlocked ? 1 : 0.4,
                                    textAlign:       "left",
                                    boxSizing:       "border-box"
                                }}
                                onMouseEnter={() => setHoveredCard(level.levelId)}
                                onMouseLeave={() => setHoveredCard(undefined)}
                                onClick={() => playLevel(level.levelId, isUnlocked)}>
                                <div style={{ fontSize: "1rem", color: "#888", marginBottom: "10px", fontWeight: "bold", textTransform: "uppercase", letterSpacing: "1px" }}>Level {index + 1}</div>
                                <h3 style={{ margin: "0 0 10px 0", fontSize: "1.1rem", fontWeight: "600", color: isUnlocked ? "#fff" : "#666", minHeight: "50px" }}>
                                    {level.name}
                                </h3>
                                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "10px" }}>
                                    <span style={{
                                        padding:      "3px 8px",
                                        background:   isUnlocked ? "rgba(59, 130, 246, 0.1)" : "rgba(255, 255, 255, 0.05)",
                                        color:        isUnlocked ? "#60a5fa" : "#555",
                                        borderRadius: "4px",
                                        fontSize:     "0.75rem",
                                        border:       `1px solid ${isUnlocked ? "rgba(59, 130, 246, 0.3)" : "rgba(255,255,255,0.1)"}`
                                    }}>
                                        {level.difficulty}
                                    </span>
                                    {isCompleted && <span style={{ color: "#10b981", fontWeight: "bold" }}>✔ Done</span>}
                                    {!isUnlocked && <span style={{ fontSize: "18px" }}>🔒</span>}
                                </div>

                                <div style={{ opacity: isHovered && isUnlocked ? 1 : 0, transition: "opacity 0.2s ease-in-out", pointerEvents: "none" }}>
                                    <p style={{ color: "#bbb", fontSize: "0.85rem", marginTop: "20px", lineHeight: "1.5" }}>
                                        {level.description}
                                    </p>
                                    <div style={{ position: "absolute", bottom: "20px", left: "20px", fontSize: "0.8rem", color: "#666" }}>
                                        <b>Inputs:</b> {level.inputCount} &nbsp;|&nbsp; <b>Outputs:</b> {level.outputCount}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};
