import { ChevronDown, Hash, Plus, Settings } from "lucide-react";
import { CURRENT_USER, getUserStatus } from "../mocks/communities.js";
import UserAvatar from "./UserAvatar.jsx";

export default function ChannelList({
  community,
  selectedChannelId,
  onSelectChannel,
}) {
  const categories = [...new Set(community.channels.map((channel) => channel.category))];
  const directMessages = [
    { name: "Maya Chen", color: "#E8A76A" },
    { name: "Jordan Lee", color: "#5CCDB8" },
  ];
  const currentUserStatus = getUserStatus(CURRENT_USER.name);

  return (
    <div className="flex h-full min-h-0 flex-col bg-channels">
      <button
        className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5 text-left hover:bg-card/40 focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-primary"
        type="button"
      >
        <span className="truncate font-semibold">{community.name}</span>
        <ChevronDown aria-hidden="true" className="shrink-0 text-muted" size={17} />
      </button>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
        {categories.map((category) => (
          <section aria-label={category} className="mb-6" key={category}>
            <div className="mb-2 flex items-center justify-between px-2">
              <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                {category}
              </h2>
              <button
                aria-label={`Add channel to ${category} (coming soon)`}
                className="rounded p-1 text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-primary"
                title="Add channel"
                type="button"
              >
                <Plus aria-hidden="true" size={15} />
              </button>
            </div>
            <ul className="space-y-1">
              {community.channels
                .filter((channel) => channel.category === category)
                .map((channel) => {
                  const active = channel.id === selectedChannelId;
                  return (
                    <li key={channel.id}>
                      <button
                        aria-current={active ? "page" : undefined}
                        className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-left text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary ${
                          active
                            ? "bg-card font-medium text-text"
                            : "text-muted hover:bg-card/70 hover:text-text"
                        }`}
                        onClick={() => onSelectChannel(channel.id)}
                        type="button"
                      >
                        <Hash aria-hidden="true" className="shrink-0 opacity-75" size={16} />
                        <span className="truncate">{channel.name}</span>
                      </button>
                    </li>
                  );
                })}
            </ul>
          </section>
        ))}

        <section aria-label="Direct messages">
          <div className="mb-2 flex items-center justify-between px-2">
            <h2 className="text-[11px] font-semibold uppercase tracking-wider text-muted">
              Direct messages
            </h2>
            <button
              aria-label="Start a direct message (coming soon)"
              className="rounded p-1 text-muted hover:text-text focus-visible:outline-2 focus-visible:outline-primary"
              title="Start a direct message"
              type="button"
            >
              <Plus aria-hidden="true" size={15} />
            </button>
          </div>
          <ul className="space-y-1">
            {directMessages.map((person) => {
              const status = getUserStatus(person.name);
              return (
                <li key={person.name}>
                  <button
                    className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm text-muted hover:bg-card/70 hover:text-text focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-primary"
                    title={`${person.name} direct message (coming soon)`}
                    type="button"
                  >
                    <span className="relative shrink-0">
                      <UserAvatar color={person.color} name={person.name} size="sm" />
                      <span
                        aria-label={status}
                        className={`absolute -bottom-0.5 -right-0.5 size-3 rounded-full border-2 border-channels ${
                          status === "online" ? "bg-teal" : "bg-muted/50"
                        }`}
                        role="img"
                      />
                    </span>
                    <span className="truncate">{person.name}</span>
                  </button>
                </li>
              );
            })}
          </ul>
        </section>
      </div>

      <div className="flex shrink-0 items-center gap-2 border-t border-line bg-main/40 px-3 py-3">
        <UserAvatar
          color={CURRENT_USER.color}
          initials={CURRENT_USER.initials}
          name={CURRENT_USER.name}
          size="sm"
        />
        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold">{CURRENT_USER.name}</p>
          <p className="text-[11px] text-teal">
            {currentUserStatus === "online" ? "Online" : "Offline"}
          </p>
        </div>
        <button
          aria-label="Settings (coming soon)"
          className="rounded-md p-1.5 text-muted hover:bg-card hover:text-text focus-visible:outline-2 focus-visible:outline-primary"
          title="Settings"
          type="button"
        >
          <Settings aria-hidden="true" size={17} />
        </button>
      </div>
    </div>
  );
}
