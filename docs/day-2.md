# Day 2: Main dashboard UI

## Built
- Responsive four-column community dashboard with URL-selected communities and channels.
- Mock communities, channels, messages, members, reactions, replies, and a poll.
- Local-only message sending and poll voting.
- Shared mock user statuses used by direct messages and member lists.
- Mobile communities and channels share a drawer; the member list has its own drawer.
- Drawers close on outside-click and Escape; the chat opens and switches to the newest message.
- Reusable community, channel, avatar, message, composer, member, and poll components.

## Run and check
```powershell
cd client
npm install
npm run dev
npm run build
```

Open the Vite URL to explore the sample communities. The default route and invalid
community/channel URLs redirect to the first valid channel.
