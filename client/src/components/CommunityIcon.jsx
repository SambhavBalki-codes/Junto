export default function CommunityIcon({ community, active, onClick }) {
  return (
    <button
      aria-label={community.name}
      aria-current={active ? "page" : undefined}
      className="group relative grid size-11 shrink-0 place-items-center rounded-2xl transition-[border-radius,background-color] hover:rounded-xl focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      onClick={onClick}
      title={community.name}
      type="button"
    >
      <span
        aria-hidden="true"
        className="grid size-10 place-items-center rounded-full text-xs font-bold text-main transition-[border-radius] group-hover:rounded-xl"
        style={{ backgroundColor: community.color }}
      >
        {community.initials}
      </span>
      <span
        aria-hidden="true"
        className={`absolute -left-3 w-1 rounded-r-full bg-text transition-all ${
          active ? "h-8" : "h-0 group-hover:h-4"
        }`}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-14 z-50 hidden whitespace-nowrap rounded-md border border-line bg-card px-2.5 py-1.5 text-xs text-text group-hover:block group-focus-visible:block"
      >
        {community.name}
      </span>
    </button>
  );
}
