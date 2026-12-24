export default function Dashboard() {
  return (
    <section aria-labelledby="dashboard-title">
      <header className="mb-8">
        <p className="mb-2 text-sm font-medium text-teal">Your community hub</p>
        <h1
          id="dashboard-title"
          className="text-3xl font-semibold tracking-tight sm:text-4xl"
        >
          Welcome to Junto
        </h1>
        <p className="mt-3 max-w-2xl leading-7 text-muted">
          A place for your communities, conversations, and live polls.
        </p>
      </header>

      <div className="rounded-2xl border border-line bg-card p-6 sm:p-8">
        <h2 className="text-lg font-semibold">Your space is ready</h2>
        <p className="mt-2 max-w-xl leading-7 text-muted">
          Community activity will show up here once you join or create a
          community.
        </p>
      </div>
    </section>
  );
}
