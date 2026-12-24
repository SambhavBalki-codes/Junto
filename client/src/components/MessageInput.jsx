import { Send } from "lucide-react";
import { useState } from "react";

export default function MessageInput({ channelName, onSend }) {
  const [message, setMessage] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const content = message.trim();
    if (!content) return;
    onSend(content);
    setMessage("");
  }

  return (
    <form
      className="shrink-0 px-4 pb-4 pt-2 sm:px-6 sm:pb-6"
      onSubmit={handleSubmit}
    >
      <label className="sr-only" htmlFor="message-composer">
        Message #{channelName}
      </label>
      <div className="flex items-center gap-3 rounded-xl border border-line bg-card px-3 py-2 focus-within:border-primary">
        <input
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-1.5 text-sm text-text outline-none placeholder:text-muted"
          id="message-composer"
          onChange={(event) => setMessage(event.target.value)}
          placeholder={`Message #${channelName}`}
          value={message}
        />
        <button
          aria-label="Send message"
          className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-main transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-text disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!message.trim()}
          type="submit"
        >
          <Send aria-hidden="true" size={16} />
        </button>
      </div>
    </form>
  );
}
