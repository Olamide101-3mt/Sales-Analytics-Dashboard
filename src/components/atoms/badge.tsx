
interface BadgeProps {
  children: React.ReactNode;
  color?: "blue" | "green" | "gray";
}

export default function Badge({
  children,
  color = "blue",
}: BadgeProps) {
  const colors = {
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    gray: "bg-gray-100 text-gray-700",
  };

  return (
    <span
      className={`px-3 py-1 rounded-full text-xs font-medium ${colors[color]}`}
    >
      {children}
    </span>
  );
}
