export const saveStats = async (newStats: { wins: number; losses: number }) => {
  try {
    localStorage.setItem("minesweeper-stats", JSON.stringify(newStats));
  } catch (error) {
    console.error("Failed to save stats:", error);
  }
};

export const loadStats: () => { wins: number; losses: number } = () => {
  try {
    const stored = localStorage.getItem("minesweeper-stats");
    if (stored) {
      return JSON.parse(stored);
    } else {
      return { wins: 0, losses: 0 };
    }
  } catch (error) {
    console.log("No stats found, starting fresh", error);
  }
};
