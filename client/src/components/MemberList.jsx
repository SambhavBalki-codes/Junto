import { getUserStatus } from "../mocks/communities.js";
import UserAvatar from "./UserAvatar.jsx";

function MemberGroup({ members, title }) {
  return (
    <section aria-label={title} className="mb-6">
      <h3 className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted">
        {title} — {members.length}
      </h3>
      <ul className="space-y-3">
        {members.map((member) => {
          const status = getUserStatus(member.name);
          return (
            <li className="flex min-w-0 items-center gap-2.5" key={member.name}>
              <span className="relative shrink-0">
                <UserAvatar
                  color={member.color}
                  initials={member.initials}
                  name={member.name}
                  size="sm"
                />
                <span
                  aria-label={status}
                  className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-chat ${
                    status === "online" ? "bg-teal" : "bg-muted/50"
                  }`}
                  role="img"
                />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-xs font-medium">{member.name}</span>
                <span className="block truncate text-[10px] text-muted">{member.role}</span>
              </span>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export default function MemberList({ members, isOpen }) {
  const online = members.filter((member) => getUserStatus(member.name) === "online");
  const offline = members.filter((member) => getUserStatus(member.name) !== "online");

  return (
    <aside
      aria-label="Community members"
      aria-modal={isOpen ? "true" : undefined}
      className={`fixed inset-y-0 right-0 z-40 w-[240px] shrink-0 border-l border-line bg-chat transition-transform md:static md:z-auto md:translate-x-0 ${
        isOpen ? "translate-x-0" : "translate-x-full"
      }`}
      role={isOpen ? "dialog" : undefined}
    >
      <div className="h-full overflow-y-auto px-4 py-5">
        <MemberGroup members={online} title="Online" />
        <MemberGroup members={offline} title="Offline" />
      </div>
    </aside>
  );
}
