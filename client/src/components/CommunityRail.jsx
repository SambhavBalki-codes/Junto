import { Compass, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { COMMUNITIES } from "../mocks/communities.js";
import CommunityIcon from "./CommunityIcon.jsx";

export default function CommunityRail({
  selectedCommunityId,
  onSelectCommunity,
}) {
  const navigate = useNavigate();

  function openCommunity(community) {
    navigate(`/c/${community.id}/${community.channels[0].id}`);
    onSelectCommunity?.();
  }

  return (
    <nav
      aria-label="Communities"
      className="flex h-full w-[72px] shrink-0 flex-col items-center gap-3 overflow-y-auto border-r border-line bg-rail py-4"
    >
      <button
        aria-label="Junto home"
        className="mb-1 grid size-11 shrink-0 place-items-center rounded-2xl bg-primary text-lg font-bold text-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text"
        onClick={() => openCommunity(COMMUNITIES[0])}
        title="Junto home"
        type="button"
      >
        J
      </button>
      <div aria-hidden="true" className="h-px w-9 shrink-0 bg-line" />
      {COMMUNITIES.map((community) => (
        <CommunityIcon
          active={community.id === selectedCommunityId}
          community={community}
          key={community.id}
          onClick={() => openCommunity(community)}
        />
      ))}
      <div className="mt-1 flex flex-col gap-2">
        <button
          aria-label="Create a community (coming soon)"
          className="grid size-11 place-items-center rounded-full bg-channels text-teal transition-colors hover:bg-teal hover:text-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          title="Create a community"
          type="button"
        >
          <Plus aria-hidden="true" size={20} />
        </button>
        <button
          aria-label="Discover communities (coming soon)"
          className="grid size-11 place-items-center rounded-full bg-channels text-teal transition-colors hover:bg-teal hover:text-main focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          title="Discover communities"
          type="button"
        >
          <Compass aria-hidden="true" size={19} />
        </button>
      </div>
    </nav>
  );
}
