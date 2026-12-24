import { Navigate, Route, Routes } from "react-router-dom";
import AppLayout from "./components/AppLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import { COMMUNITIES } from "./mocks/communities.js";

const defaultCommunity = COMMUNITIES[0];
const defaultChannel = defaultCommunity.channels[0];
const defaultPath = `/c/${defaultCommunity.id}/${defaultChannel.id}`;

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<Navigate to={defaultPath} replace />} />
        <Route path="c/:communityId/:channelId" element={<Dashboard />} />
        <Route path="*" element={<Navigate to={defaultPath} replace />} />
      </Route>
    </Routes>
  );
}
