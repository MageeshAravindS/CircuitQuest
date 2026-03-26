import levelsData from "./levels.json";

export interface TruthTableEntry {
    in: number[];
    out: number[];
}

export interface LevelConfig {
    levelId: string;
    name: string;
    description: string;
    difficulty: "Beginner" | "Intermediate" | "Advanced";
    allowedComponents: string[];
    inputCount: number;
    outputCount: number;
    fixedTerminalIds?: {
        inputs: string[];
        outputs: string[];
    };
    truthTable: TruthTableEntry[];
}

export class LevelManager {
    public static currentLevelId: string | null = typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get("level") : null;

    public static getCurrentLevel(): LevelConfig | undefined {
        return levelsData.levels.find(l => l.levelId === this.currentLevelId) as LevelConfig | undefined;
    }
    
    public static loadLevel(id: string): void {
        this.currentLevelId = id;
    }

    public static exitToMenu(): void {
        this.currentLevelId = null;
    }

    public static getNextLevelId(currentId: string): string | null {
        const idx = levelsData.levels.findIndex(l => l.levelId === currentId);
        if (idx >= 0 && idx < levelsData.levels.length - 1) {
            return levelsData.levels[idx + 1].levelId;
        }
        return null;
    }
}
