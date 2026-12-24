import { MessageCircle } from "lucide-react";
import PollCard from "./PollCard.jsx";
import UserAvatar from "./UserAvatar.jsx";

export default function MessageItem({ message, selectedOptionId, onVote }) {
  return (
    <article className="group flex gap-3 px-4 py-3 hover:bg-main/20 sm:px-6">
      <UserAvatar
        color={message.color}
        initials={message.initials}
        name={message.author}
      />
      <div className="min-w-0 flex-1">
        <header className="mb-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <h3 className="text-sm font-semibold">{message.author}</h3>
          <time className="text-[11px] text-muted">{message.time}</time>
        </header>
        <p className="whitespace-pre-wrap break-words text-sm leading-6 text-text/90">
          {message.content}
        </p>
        {message.type === "poll" && (
          <PollCard
            onVote={onVote}
            poll={message.poll}
            selectedOptionId={selectedOptionId}
          />
        )}
        {(message.replies || message.reactions?.length > 0) && (
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {message.replies > 0 && (
              <span className="inline-flex items-center gap-1.5 rounded-md bg-card px-2 py-1 text-xs text-primary">
                <MessageCircle aria-hidden="true" size={13} />
                {message.replies} {message.replies === 1 ? "reply" : "replies"}
              </span>
            )}
            {message.reactions?.map((reaction) => (
              <span
                className="rounded-md border border-line bg-card/60 px-2 py-1 text-xs text-muted"
                key={reaction}
              >
                {reaction}
              </span>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
