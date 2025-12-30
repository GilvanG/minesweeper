interface IButton {
  children: React.ReactNode;
  onClick: () => void;
  isActive?: boolean;
  layout?: "default" | "green" | "red";
}

export const Button = ({
  children,
  onClick,
  isActive = false,
  layout = "default",
}: IButton) => {
  let className = "";
  if (layout === "green") {
    className =
      "bg-linear-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white px-6 py-2.5 rounded-xl  font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg shadow-emerald-500/50";
  } else if (layout === "red") {
    className = `px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 transition-all transform hover:scale-105 shadow-lg ${
      isActive
        ? "bg-linear-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white shadow-rose-500/50"
        : "bg-white/20 hover:bg-white/30 text-white backdrop-blur-sm"
    }`;
  } else {
    className = `px-5 py-2.5 rounded-xl font-bold transition-all transform hover:scale-105 shadow-lg ${
      isActive
        ? "bg-linear-to-r from-blue-500 to-cyan-500 text-white shadow-blue-500/50"
        : "bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm"
    }`;
  }
  return (
    <button onClick={onClick} className={className}>
      {children}
    </button>
  );
};
