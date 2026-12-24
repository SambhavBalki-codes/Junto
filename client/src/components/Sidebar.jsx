import ChannelList from "./ChannelList.jsx";

export default function Sidebar({
  community,
  selectedChannelId,
  onSelectChannel,
}) {
  return (
    <aside
      aria-label={`${community.name} channels`}
      className="h-full w-[240px] shrink-0"
    >
      <ChannelList
        community={community}
        onSelectChannel={onSelectChannel}
        selectedChannelId={selectedChannelId}
      />
    </aside>
  );
}
