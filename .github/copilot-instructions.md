Project: Junto, a Discord-inspired community chat app with a live polling engine.
Users sign in with email or Google, create or join communities, chat in public and
private text channels, send direct messages with replies, reactions and attachments,
receive notifications and run live polls.

client/: React (JavaScript), Vite, Tailwind CSS, React Router, Axios, Socket.IO client,
Context API, Lucide React
server/: Node, Express, MongoDB + Mongoose, Socket.IO, JWT, bcrypt, Zod, Google Auth Library
Services: Cloudinary, MongoDB Atlas, Vercel, Render
Architecture: modular monolith. routes -> controllers -> services -> models.
Sockets call the same services.

## Working style
- List the plan and files first, then do one item at a time.
- Say how to run and check each change.
- Ask before adding libraries, features or UI sections.

## Code
- JavaScript only, ES modules. Simple, readable code in small files.
- Validate input and handle errors.
- Write tests for backend logic (Vitest and Supertest).

## Security
- Check permissions on the server. Never trust user IDs, roles or counts from the client.
- JWT only in HTTP-only cookies (Secure in production), never localStorage.
- Save to the database first, broadcast only after success.
- Secrets only in .env. Keep .env.example without real values.

## Polls
- No duplicate votes, correct counts under concurrent voting, live results.
- Anonymous results never include voter IDs.

## Out of scope
- Voice, video, screen sharing, end-to-end encryption, microservices, Kafka, Kubernetes,
  recommendations, Firebase, Supabase.
- Redis and BullMQ only if I approve.

## UI
- Simple, responsive, colorful dark theme. Font: Inter. Minimal animation.
- No glassmorphism, heavy shadows or flashy gradients.
- Tailwind theme tokens: main #20283B, rail #202A40, channels #26334D, chat #2B3852,
  card #34435F, primary #788BFA, secondary #A78BFA, teal #5CCDB8, text #F1F5F9,
  muted #B5C1D3, line #43516B.
- Dark text (#20283B) on primary buttons.
- Every screen has loading, empty and error states, toasts and form validation.
- Confirm destructive actions.