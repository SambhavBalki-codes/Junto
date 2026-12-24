import { Hash, Menu, Users } from "lucide-react";
import { Fragment, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import CommunityRail from "../components/CommunityRail.jsx";
import MemberList from "../components/MemberList.jsx";
import MessageInput from "../components/MessageInput.jsx";
import MessageItem from "../components/MessageItem.jsx";
import Sidebar from "../components/Sidebar.jsx";
import { COMMUNITIES, CURRENT_USER } from "../mocks/communities.js";

const defaultCommunity = COMMUNITIES[0];
const defaultPath = `/c/${defaultCommunity.id}/${defaultCommunity.channels[0].id}`;

function createInitialMessages() {
  return Object.fromEntries(
    COMMUNITIES.flatMap((community) =>
      community.channels.map((channel) => [channel.id, channel.messages]),
    ),
  );
}

function getDayLabel(message) {
  return message.time === "Yesterday" ? "Yesterday" : "Today";
}

function DateDivider({ label }) {
  return (
    <div className="my-3 flex items-center gap-3 px-4 sm:px-6">
      <span className="h-px flex-1 bg-line" />
      <span className="text-[11px] font-medium uppercase tracking-wide text-muted">
        {label}
      </span>
      <span className="h-px flex-1 bg-line" />
    </div>
  );
}

export default function Dashboard() {
  const { communityId, channelId } = useParams();
  const navigate = useNavigate();
  const [activeDrawer, setActiveDrawer] = useState(null);
  const [messagesByChannel, setMessagesByChannel] = useState(createInitialMessages);
  const [votes, setVotes] = useState({});
  const messagesContainerRef = useRef(null);

  const community = COMMUNITIES.find((item) => item.id === communityId);
  const channel = community?.channels.find((item) => item.id === channelId);

  useEffect(() => {
    if (!community || !channel) {
      navigate(defaultPath, { replace: true });
    }
  }, [channel, community, navigate]);

  useEffect(() => {
    if (!activeDrawer) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setActiveDrawer(null);
    }

    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activeDrawer]);

  const channelMessages = channel ? messagesByChannel[channel.id] || [] : [];

  useLayoutEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const container = messagesContainerRef.current;
      if (container) container.scrollTop = container.scrollHeight;
    });
    return () => window.cancelAnimationFrame(frame);
  }, [channel?.id, channelMessages.length]);

  if (!community || !channel) return null;

  function selectChannel(nextChannelId) {
    navigate(`/c/${community.id}/${nextChannelId}`);
    setActiveDrawer(null);
  }

  function sendMessage(content) {
    const newMessage = {
      id: `local-${Date.now()}`,
      author: CURRENT_USER.name,
      initials: CURRENT_USER.initials,
      color: CURRENT_USER.color,
      time: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
      }),
      content,
      replies: 0,
      reactions: [],
    };

    setMessagesByChannel((current) => ({
      ...current,
      [channel.id]: [...(current[channel.id] || []), newMessage],
    }));
  }

  function vote(pollId, optionId) {
    setVotes((current) => {
      if (current[pollId]) return current;
      return { ...current, [pollId]: optionId };
    });
  }

  return (
    <div className="flex h-full min-h-0 overflow-hidden">
      <div className="hidden h-full shrink-0 md:flex">
        <CommunityRail selectedCommunityId={community.id} />
        <Sidebar
          community={community}
          onSelectChannel={selectChannel}
          selectedChannelId={channel.id}
        />
      </div>

      {activeDrawer && (
        <button
          aria-label="Close sidebar"
          className="fixed inset-0 z-30 bg-main/70 md:hidden"
          onClick={() => setActiveDrawer(null)}
          type="button"
        />
      )}

      <div
        aria-label="Communities and channels"
        aria-hidden={activeDrawer !== "channels"}
        aria-modal={activeDrawer === "channels" ? "true" : undefined}
        className={`fixed inset-y-0 left-0 z-40 flex transition-transform md:hidden ${
          activeDrawer === "channels" ? "translate-x-0" : "-translate-x-full"
        }`}
        inert={activeDrawer !== "channels"}
        role={activeDrawer === "channels" ? "dialog" : undefined}
      >
        <CommunityRail
          onSelectCommunity={() => setActiveDrawer(null)}
          selectedCommunityId={community.id}
        />
        <Sidebar
          community={community}
          onSelectChannel={selectChannel}
          selectedChannelId={channel.id}
        />
      </div>

      <main className="flex min-w-0 flex-1 flex-col bg-chat">
        <header className="flex min-h-16 shrink-0 items-center gap-3 border-b border-line px-3 sm:px-5">
          <button
            aria-label="Open channels"
            className="grid size-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-card hover:text-text focus-visible:outline-2 focus-visible:outline-primary md:hidden"
            onClick={() => setActiveDrawer("channels")}
            type="button"
          >
            <Menu aria-hidden="true" size={19} />
          </button>
          <Hash aria-hidden="true" className="hidden shrink-0 text-muted sm:block" size={19} />
          <div className="min-w-0 flex-1">
            <h1 className="truncate text-sm font-semibold">{channel.name}</h1>
            <p className="truncate text-[11px] text-muted">{channel.topic}</p>
          </div>
          <button
            aria-label="Open community members"
            className="grid size-9 shrink-0 place-items-center rounded-lg text-muted hover:bg-card hover:text-text focus-visible:outline-2 focus-visible:outline-primary md:hidden"
            onClick={() => setActiveDrawer("members")}
            type="button"
          >
            <Users aria-hidden="true" size={19} />
          </button>
          <span className="hidden shrink-0 items-center gap-1.5 text-xs text-muted md:flex">
            <Users aria-hidden="true" size={15} />
            {community.members.length}
          </span>
        </header>

        <section
          aria-label={`${channel.name} messages`}
          aria-live="polite"
          className="min-h-0 flex-1 overflow-y-auto py-5"
          ref={messagesContainerRef}
          role="log"
        >
          {channelMessages.length ? (
            channelMessages.map((message, index) => {
              const label = getDayLabel(message);
              const previous = channelMessages[index - 1];
              const showDivider = !previous || getDayLabel(previous) !== label;

              return (
                <Fragment key={message.id}>
                  {showDivider && <DateDivider label={label} />}
                  <MessageItem
                    message={message}
                    onVote={vote}
                    selectedOptionId={votes[message.poll?.id]}
                  />
                </Fragment>
              );
            })
          ) : (
            <div className="mx-auto mt-12 max-w-sm px-6 text-center">
              <div className="mx-auto mb-4 grid size-12 place-items-center rounded-2xl bg-card text-teal">
                <Hash aria-hidden="true" size={22} />
              </div>
              <h2 className="font-semibold">A fresh start in #{channel.name}</h2>
              <p className="mt-2 text-sm leading-6 text-muted">
                This channel is ready for its first conversation. Say hello and
                make this space yours.
              </p>
            </div>
          )}
        </section>

        <MessageInput
          channelName={channel.name}
          key={channel.id}
          onSend={sendMessage}
        />
      </main>

      <MemberList isOpen={activeDrawer === "members"} members={community.members} />
    </div>
  );
}