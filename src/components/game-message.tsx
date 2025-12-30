import { Trophy, Zap } from "lucide-react";
import type { GameState } from "../types/types-generic";

interface IGameMessageBox {
  gameState: GameState;
}
export const GameMessageBox = ({ gameState }: IGameMessageBox) => {
  if (gameState === "won")
    return (
      <div className="mt-6 bg-linear-to-r from-emerald-500 to-emerald-600 text-white p-6 rounded-2xl text-center shadow-2xl shadow-emerald-500/50 animate-pulse">
        <div className="flex items-center justify-center gap-3 mb-2">
          <Trophy className="w-8 h-8" />
          <h2 className="text-2xl font-bold">Parabéns!</h2>
          <Trophy className="w-8 h-8" />
        </div>
        <p className="text-lg">Você venceu! 🎉</p>
      </div>
    );
  if (gameState === "lost") {
    return (
      <div className="mt-6 bg-linear-to-r from-rose-500 to-rose-600 text-white p-6 rounded-2xl text-center shadow-2xl shadow-rose-500/50">
        <div className="flex items-center justify-center gap-3 mb-2">
          <div className="text-3xl">💥</div>
          <h2 className="text-2xl font-bold">Game Over!</h2>
          <div className="text-3xl">💥</div>
        </div>
        <p className="text-lg">Tente novamente!</p>
      </div>
    );
  }
  if (gameState === "generating")
    <div className="mt-6 bg-linear-to-r from-blue-500 to-cyan-500 text-white p-6 rounded-2xl text-center shadow-2xl shadow-blue-500/50 animate-pulse">
      <div className="flex items-center justify-center gap-3">
        <Zap className="w-6 h-6 animate-bounce" />
        <h2 className="text-xl font-bold">Gerando novo campo...</h2>
        <Zap className="w-6 h-6 animate-bounce" />
      </div>
    </div>;
  return <></>;
};
