import type { CircuitDesigner } from "shared/api/circuitdesigner/public/CircuitDesigner";
import { Signal } from "digital/api/circuit/schema/Signal";
import { LevelConfig } from "./LevelManager";

export class CircuitValidator {
    public static async RunTruthTable(designer: CircuitDesigner, levelConfig: LevelConfig): Promise<boolean> {
        const circuit = designer.circuit as any;
        const sim = circuit["ctx"].sim;
        
        let switches = designer.circuit.getComponents().filter((c: any) => c.kind === "Switch" || c.kind === "ConstantHigh" || c.kind === "ConstantLow");
        let leds = designer.circuit.getComponents().filter((c: any) => c.kind === "LED" || c.kind === "SegmentDisplay");

        if (switches.length !== levelConfig.inputCount) {
            alert(`Error: Please place exactly ${levelConfig.inputCount} input Switches.`);
            return false;
        }

        if (leds.length !== levelConfig.outputCount) {
            alert(`Error: Please place exactly ${levelConfig.outputCount} output LEDs.`);
            return false;
        }

        // Sort components by Y position so top-to-bottom corresponds to left-to-right columns in the truth table
        switches = switches.sort((a: any, b: any) => (a.props?.y || 0) - (b.props?.y || 0));
        leds = leds.sort((a: any, b: any) => (a.props?.y || 0) - (b.props?.y || 0));

        // 1. Pause normal real-time execution
        circuit["ctx"].simRunner.pause();

        let passes = true;

        for (const testCase of levelConfig.truthTable) {
            // 2. Inject states directly into Component GUID
            for (let i = 0; i < levelConfig.inputCount; i++) {
                sim.setState(switches[i].id, testCase.in[i] === 1 ? [Signal.On] : [Signal.Off]);
            }

            // 3. Spool the event loop manually across 15 cycles
            for (let steps = 0; steps < 15; steps++) {
               sim.step();
            }

            // 4. Capture Output Ports
            for (let o = 0; o < levelConfig.outputCount; o++) {
                const outLED = leds[o];
                const outputPortIds = sim.getSimState().getInputPorts(outLED.id); 
                if (outputPortIds.length === 0) {
                    alert("Error: An output LED is not connected!");
                    circuit["ctx"].simRunner.resume();
                    return false;
                }

                const finalSignal = sim.getSignal(outputPortIds[0]);
                const isOutOn = (finalSignal === Signal.On) ? 1 : 0;
                
                if (isOutOn !== testCase.out[o]) {
                    passes = false;
                    break;
                }
            }
            if (!passes) break;
        }

        // Resume engine normally afterwards
        circuit["ctx"].simRunner.resume();
        return passes;
    }
}
