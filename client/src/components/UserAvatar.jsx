export default function UserAvatar({ name, initials, color, size = "md" }) {
  const dimensions = size === "sm" ? "size-8 text-[11px]" : "size-10 text-xs";
  const fallbackInitials = name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("");

  return (
    <span
      aria-label={name}
      className={`grid shrink-0 place-items-center rounded-full font-semibold text-main ${dimensions}`}
      role="img"
      style={{ backgroundColor: color }}
    >
      {initials || fallbackInitials}
    </span>
  );
}
