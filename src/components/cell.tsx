import React from "react";
import { Flag } from "lucide-react";
import type { Cell } from "../types/cell";

export const CellComponent: React.FC<{
  cell: Cell;
  onClick: () => void;
  onRightClick: (e: React.MouseEvent) => void;
  isGenerating: boolean;
}> = ({ cell, onClick, onRightClick, isGenerating }) => {
  const getCellContent = () => {
    if (cell.isFlagged)
      return <Flag className="w-4 h-4 text-rose-500 drop-shadow-lg" />;
    if (!cell.isRevealed) return null;
    if (cell.isMine) return <div className="text-2xl">💣</div>;
    if (cell.neighborMines > 0) return cell.neighborMines;
    return null;
  };

  const getCellColor = () => {
    if (!cell.isRevealed) {
      return "bg-gradient-to-br from-indigo-400 to-sky-500 hover:from-sky-500 hover:to-sky-600 shadow-md hover:shadow-lg";
    }
    if (cell.isMine) return "bg-gradient-to-br from-rose-400 to-rose-500";
    return "bg-gradient-to-br from-slate-50 to-slate-100";
  };

  const getNumberColor = () => {
    const colors: { [key: number]: string } = {
      1: "text-blue-600",
      2: "text-emerald-600",
      3: "text-rose-600",
      4: "text-purple-600",
      5: "text-orange-600",
      6: "text-cyan-600",
      7: "text-pink-600",
      8: "text-gray-800",
    };
    return colors[cell.neighborMines] || "text-black";
  };

  return (
    <button
      className={`
        ${getCellColor()}
        ${isGenerating ? "animate-pulse" : ""}
        rounded-md
        flex items-center justify-center
        font-bold text-sm sm:text-base
        ${getNumberColor()}
        transition-all duration-200
        active:scale-95
        disabled:cursor-not-allowed
        w-full h-full
        ${!cell.isRevealed ? "transform hover:scale-105" : ""}
      `}
      onClick={onClick}
      onContextMenu={onRightClick}
      disabled={isGenerating}
    >
      {getCellContent()}
    </button>
  );
};
