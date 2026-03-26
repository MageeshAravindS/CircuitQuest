import {useWindowSize} from "shared/site/utils/hooks/useWindowSize";

import {ContextMenu}        from "shared/site/containers/ContextMenu";
import {HistoryBox}  from "shared/site/containers/HistoryBox";
import {ImageExporterPopup} from "shared/site/containers/ImageExporterPopup";
import {LoginPopup}         from "shared/site/containers/LoginPopup";
import {SelectionPopup}     from "shared/site/containers/SelectionPopup";
import {SideNav}            from "shared/site/containers/SideNav";

import {PropertyModule} from "shared/site/containers/SelectionPopup/modules/PropertyModule";

import {useCurDigitalDesigner} from "digital/site/utils/hooks/useDigitalDesigner";

import {DigitalHeader}       from "digital/site/containers/DigitalHeader";
import {DigitalItemNav}      from "digital/site/containers/DigitalItemNav";
import {DigitalMainDesigner} from "digital/site/containers/DigitalMainDesigner";

import {KeyboardShortcutsPopup} from "digital/site/containers/KeyboardShortcutsPopup";
import {QuickStartPopup}        from "digital/site/containers/QuickStartPopup";

import {DigitalPropInfo} from "digital/site/containers/SelectionPopup/propinfo";

import {BusButtonModule}                from "digital/site/containers/SelectionPopup/modules/BusButtonModule";
import {CreateICButtonModule}           from "digital/site/containers/SelectionPopup/modules/CreateICButtonModule";
import {ClearButtonModule}              from "digital/site/containers/SelectionPopup/modules/ClearButtonModule";
import {PauseButtonModule}              from "digital/site/containers/SelectionPopup/modules/PauseButtonModule";
import {PortCountModule}                from "digital/site/containers/SelectionPopup/modules/PortCountModule";
import {ReplaceComponentDropdownModule} from "digital/site/containers/SelectionPopup/modules/ReplaceComponentDropdownModule";
import {SyncButtonModule}               from "digital/site/containers/SelectionPopup/modules/SyncButtonModule";
import {ViewICButtonModule}             from "digital/site/containers/SelectionPopup/modules/ViewICButtonModule";

import docsConfig    from "digital/site/data/docsUrlConfig.json";
import exampleConfig from "digital/site/data/examples.json";

import "./index.scss";
import {ICDesigner} from "digital/site/containers/ICDesigner";
import {ICViewer} from "digital/site/containers/ICViewer";
import {ExprToCircuitPopup} from "digital/site/containers/ExprToCircuitPopup";
import {InteractionHandler} from "digital/api/circuitdesigner/tools/handlers/InteractionHandler";
import {CircuitTypes} from "shared/api/circuit/public/impl/CircuitContext";
import {ToolHandler} from "shared/api/circuitdesigner/tools/handlers/ToolHandler";
import {BackendCircuitMetadata} from "shared/site/api/Circuits";
import {SimControls} from "../SimControls";
import { CircuitValidator } from "../../../../api/game/CircuitValidator";
import { LevelManager } from "../../../../api/game/LevelManager";
import { GameProgress } from "../../../../api/game/GameProgress";
import { GameHub } from "./GameHub";
import { useState } from "react";


const PoweredByBadge = () => (
    <div style={{
        position:        "fixed",
        bottom:          "20px",
        right:           "20px",
        backgroundColor: "rgba(30, 30, 30, 0.85)",
        backdropFilter:  "blur(4px)",
        padding:         "8px 16px",
        borderRadius:    "20px",
        fontSize:        "0.75rem",
        color:           "#bbb",
        zIndex:          9999,
        border:          "1px solid #444",
        boxShadow:       "0 4px 6px rgba(0,0,0,0.3)",
        pointerEvents:   "none",
        userSelect:      "none"
    }}>
        Powered by <strong style={{color: "#fff"}}>OpenCircuits</strong>
    </div>
);

const GameActionPanel = ({ designer }: { readonly designer: any }) => {
    const [status, setStatus] = useState<string>("Building...");
    const [isOpen, setIsOpen] = useState<boolean>(true);
    const [passedLevelData, setPassedLevelData] = useState<any>(null);

    const doSubmit = async () => {
        setStatus("Validating...");
        const curLevel = LevelManager.getCurrentLevel();
        if (!curLevel)
return;
        const success = await CircuitValidator.RunTruthTable(designer, curLevel);

        if (success) {
            setStatus("Level Passed!");
            GameProgress.markLevelCompleted(curLevel.levelId);
            const nextLvl = LevelManager.getNextLevelId(curLevel.levelId);
            setPassedLevelData({ nextLvl });
        } else {
            setStatus("Outputs don't match. Try again!");
        }
    };

    const exitHub = () => {
        window.location.search = "";
    };

    if (passedLevelData) {
        return (
            <div style={{
                position:        "fixed", top:             0, left:            0, right:           0, bottom:          0,
                backgroundColor: "rgba(0,0,0,0.85)", backdropFilter:  "blur(8px)",
                display:         "flex", flexDirection:   "column",
                alignItems:      "center", justifyContent:  "center",
                zIndex:          10_000, animation:       "fadeIn 0.5s ease-out forwards"
            }}>
                <style>{`
                    @keyframes popIn {
                        0% { transform: scale(0.8); opacity: 0; }
                        50% { transform: scale(1.05); }
                        100% { transform: scale(1); opacity: 1; }
                    }
                    @keyframes fadeIn {
                        0% { opacity: 0; }
                        100% { opacity: 1; }
                    }
                `}</style>
                <div style={{
                    background:    "#212121", padding:       "50px", borderRadius:  "16px",
                    boxShadow:     "0 20px 50px rgba(0,0,0,0.8)", textAlign:     "center",
                    border:        "2px solid #10b981", animation:     "popIn 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
                    display:       "flex", flexDirection: "column", gap:           "20px"
                }}>
                    <h1 style={{ fontSize: "3rem", margin: 0, color: "#10b981" }}>🌟 Challenge Complete! 🌟</h1>
                    <p style={{ fontSize: "1.2rem", color: "#bbb", margin: "0 0 20px 0" }}>Truth Table Validation Passed!</p>

                    <div style={{ display: "flex", gap: "15px", justifyContent: "center" }}>
                        {passedLevelData.nextLvl && (
                            <button type="button"
                                    style={{ padding: "12px 24px", background: "#10b981", color: "white", fontSize: "1.1rem", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", transition: "transform 0.2s" }}
                                    onClick={() => window.location.search = "?level=" + passedLevelData.nextLvl}
                                    onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                                    onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                                Next Level ➔
                            </button>
                        )}
                        <button type="button"
                                style={{ padding: "12px 24px", background: "#374151", color: "white", fontSize: "1.1rem", border: "none", borderRadius: "6px", cursor: "pointer", fontWeight: "bold", transition: "transform 0.2s" }}
                                onClick={exitHub}
                                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}>
                            Return to Menu
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    const toggleOpen = () => setIsOpen(!isOpen);

    if (!isOpen) {
        return (
            <div
                style={{ position: "absolute", top: 60, right: 20, zIndex: 999, background: "#1e1e1e", color: "white", padding: "10px 15px", borderRadius: "8px", border: "1px solid #444", cursor: "pointer", display: "flex", alignItems: "center", gap: "10px", boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}
                onClick={toggleOpen}>
                <b>📝 Level Task</b>
                <span style={{ fontSize: "12px", background: "#374151", padding: "2px 6px", borderRadius: "4px" }}>▼ Expand</span>
            </div>
        );
    }

    return (
        <div style={{ position: "absolute", top: 60, right: 20, width: "240px", zIndex: 999, background: "#1e1e1e", color: "white", padding: "15px", borderRadius: "8px", border: "1px solid #444", boxShadow: "0 10px 25px rgba(0,0,0,0.5)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "10px" }}>
                <h3 style={{ margin: 0, fontSize: "16px" }}>{LevelManager.getCurrentLevel()?.name}</h3>
                <button type="button" style={{ background: "transparent", border: "none", color: "#888", cursor: "pointer", fontSize: "14px" }} onClick={toggleOpen}>▲</button>
            </div>
            <p style={{ margin: "0 0 15px 0", fontSize: "13px", color: "#bbb", lineHeight: "1.4" }}>{LevelManager.getCurrentLevel()?.description}</p>
            <div style={{ display: "flex", gap: "10px" }}>
                <button type="button" style={{ flex: 1, padding: "8px", background: "#10b981", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }} onClick={doSubmit}>Submit Circuit</button>
                <button type="button" style={{ flex: 1, padding: "8px", background: "#374151", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontWeight: "bold", fontSize: "12px" }} onClick={exitHub}>Menu</button>
            </div>
            <p style={{ margin: "10px 0 0 0", fontSize: "11px", color: "#888" }}>Status: <span style={{ color: "#e5e7eb" }}>{status}</span></p>
        </div>
    );
};


const exampleCircuits = exampleConfig.examples.map((example) => ({
    id:        example.file,
    name:      example.name,
    desc:      "Example Circuit",
    thumbnail: example.thumbnail,
    version:   "/",
} satisfies BackendCircuitMetadata));

export const App = () => {
    const designer = useCurDigitalDesigner();
    const { h } = useWindowSize();

    if (LevelManager.currentLevelId === null) {
        return (
            <>
                <GameHub />
                <PoweredByBadge />
            </>
        );
    }

    return (
        <div className="App">
            <SideNav exampleCircuits={exampleCircuits} />

            <div className="App__container" style={{ height: h+"px" }}>
                <DigitalHeader />

                <main>
                    <DigitalMainDesigner circuit={designer.circuit} />

                    <DigitalItemNav />
                    <HistoryBox designer={designer} />

                    <SimControls circuit={designer.circuit} />

                    <GameActionPanel designer={designer} />

                    <SelectionPopup designer={designer} docsUrlConfig={docsConfig}>
                        <PropertyModule designer={designer} propInfo={DigitalPropInfo} />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["ANDGate", "NANDGate", "ORGate", "NORGate", "XORGate", "XNORGate"])}
                            basisPortGroup="inputs"
                            label="Input" />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["Multiplexer", "Demultiplexer"])}
                            basisPortGroup="selects"
                            label="Selector" />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["Encoder"])}
                            basisPortGroup="outputs"
                            label="Output" />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["Decoder"])}
                            basisPortGroup="inputs"
                            label="Input" />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["Comparator"])}
                            basisPortGroup="inputsA"
                            label="Input" />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["SegmentDisplay"])}
                            basisPortGroup="inputs"
                            label="Segment" />
                        <PortCountModule
                            circuit={designer.circuit}
                            kinds={new Set(["Oscilloscope"])}
                            basisPortGroup="inputs"
                            label="Input" />
                        <PauseButtonModule circuit={designer.circuit} />
                        <SyncButtonModule circuit={designer.circuit} />
                        <ClearButtonModule circuit={designer.circuit} />
                        <BusButtonModule circuit={designer.circuit} />
                        <ReplaceComponentDropdownModule circuit={designer.circuit} />
                        <CreateICButtonModule circuit={designer.circuit} />
                        <ViewICButtonModule circuit={designer.circuit} />
                    </SelectionPopup>

                    <ContextMenu designer={designer} />
                </main>
            </div>

            <ICDesigner />
            <ICViewer />

            <QuickStartPopup />
            <KeyboardShortcutsPopup />
            <ImageExporterPopup extraHandlers={[InteractionHandler as ToolHandler<CircuitTypes>]} designer={designer} />

            <ExprToCircuitPopup {...designer} />

            <LoginPopup />

            <PoweredByBadge />
        </div>
    );
};
