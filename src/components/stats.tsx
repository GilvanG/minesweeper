import { Skull, Trophy } from "lucide-react";

export const Stats = ({ wins, losses }: { wins: number; losses: number }) => {
  return (
    <div className="flex justify-center gap-4 mb-6">
      <div className="bg-linear-to-br from-emerald-500 to-emerald-600 px-4 py-3 rounded-xl flex items-center gap-2 shadow-lg transform hover:scale-105 transition-transform">
        <Trophy className="w-5 h-5 text-white drop-shadow-lg" />
        <span className="text-white font-bold text-lg">{wins}</span>
      </div>
      <div className="bg-linear-to-br from-rose-500 to-rose-600 px-4 py-3 rounded-xl flex items-center gap-2 shadow-lg transform hover:scale-105 transition-transform">
        <Skull className="w-5 h-5 text-white drop-shadow-lg" />
        <span className="text-white font-bold text-lg">{losses}</span>
      </div>
    </div>
  );
};
