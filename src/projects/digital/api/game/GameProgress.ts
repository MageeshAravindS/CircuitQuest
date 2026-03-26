export class GameProgress {
    private static STORAGE_KEY = "circuits_game_progress";

    public static getCompletedLevels(): string[] {
        const data = localStorage.getItem(this.STORAGE_KEY);
        if (!data) return [];
        return JSON.parse(data);
    }

    public static markLevelCompleted(levelId: string): void {
        const completed = this.getCompletedLevels();
        if (!completed.includes(levelId)) {
            completed.push(levelId);
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(completed));
        }
    }

    public static isLevelUnlocked(levelId: string, allLevelIds: string[]): boolean {
        // First level is always unlocked
        if (allLevelIds[0] === levelId) return true;

        const idx = allLevelIds.indexOf(levelId);
        if (idx <= 0) return true;

        // Level is unlocked if previous level was completed
        const completed = this.getCompletedLevels();
        return completed.includes(allLevelIds[idx - 1]);
    }

    public static resetProgress(): void {
        localStorage.removeItem(this.STORAGE_KEY);
    }
}
