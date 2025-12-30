export const Instructions = () => (
  <div className="mt-6 bg-linear-to-br from-slate-700 to-slate-800 text-slate-200 p-5 rounded-2xl text-sm shadow-xl border border-slate-600">
    <p className="mb-2 flex items-center gap-2">
      <span className="text-cyan-400 font-semibold">💻 Desktop:</span>
      <span>Clique esquerdo revela • Clique direito marca bandeira</span>
    </p>
    <p className="mb-2 flex items-center gap-2">
      <span className="text-cyan-400 font-semibold">📱 Mobile:</span>
      <span>Toque para revelar • Use o botão "Bandeira" para marcar</span>
    </p>
    <p className="flex items-center gap-2">
      <span className="text-emerald-400 font-semibold">✨ Dica:</span>
      <span>Seu primeiro clique é sempre seguro!</span>
    </p>
  </div>
);
