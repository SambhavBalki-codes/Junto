import { Check } from "lucide-react";

export default function PollCard({ poll, selectedOptionId, onVote }) {
  const totalVotes = poll.options.reduce((total, option) => total + option.votes, 0);

  return (
    <section
      aria-label="Poll"
      className="mt-3 max-w-lg rounded-xl border border-line bg-card p-4 sm:p-5"
    >
      <div className="mb-3 flex items-start justify-between gap-3">
        <h4 className="text-sm font-semibold">{poll.question}</h4>
        <span className="shrink-0 rounded-full bg-teal/15 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-teal">
          Open
        </span>
      </div>
      <p className="mb-1 text-xs text-muted">
        Created by <span className="font-medium text-text">{poll.creator}</span>
        {" · "}
        {poll.createdAt}
      </p>
      <p className="mb-4 text-xs text-muted">Expires {poll.expiresAt}</p>
      <div className="space-y-2">
        {poll.options.map((option) => {
          const isSelected = selectedOptionId === option.id;
          const votes = option.votes + (isSelected ? 1 : 0);
          const percentage = totalVotes
            ? Math.round((votes / (totalVotes + (selectedOptionId ? 1 : 0))) * 100)
            : 0;

          return (
            <button
              aria-pressed={isSelected}
              className={`relative flex min-h-10 w-full items-center justify-between gap-3 overflow-hidden rounded-lg border px-3 py-2 text-left text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                isSelected ? "border-primary/70" : "border-line hover:border-muted"
              }`}
              disabled={Boolean(selectedOptionId)}
              key={option.id}
              onClick={() => onVote(poll.id, option.id)}
              type="button"
            >
              <span
                aria-hidden="true"
                className={`absolute inset-y-0 left-0 transition-[width] ${
                  isSelected ? "bg-primary/25" : "bg-primary/10"
                }`}
                style={{ width: `${percentage}%` }}
              />
              <span className="relative flex min-w-0 items-center gap-2">
                {isSelected && <Check aria-hidden="true" size={15} />}
                <span className="truncate">{option.label}</span>
              </span>
              <span className="relative shrink-0 text-xs text-muted">
                {percentage}%
              </span>
            </button>
          );
        })}
      </div>
      <p className="mt-3 text-xs text-muted">
        {totalVotes + (selectedOptionId ? 1 : 0)} votes
        {selectedOptionId ? " · Your vote is in" : " · Select an option to vote"}
      </p>
    </section>
  );
}
