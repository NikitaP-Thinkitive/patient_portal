import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./common-components/AppLayout";
import HomePage from "./features/homes/HomePage";
import AppointmentPage from "./features/appointments/AppointmentPage";
import VideoVisitPage from "./features/appointments/VideoVisitPage";
import PreCheckInPage from "./features/appointments/PreCheckInPage";
import MessagesPage from "./features/messages/MessagesPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={<Navigate to="/patient-portal/home" replace />}
          />
          <Route path="/patient-portal/home" element={<HomePage />} />
          <Route
            path="/patient-portal/appointments"
            element={<AppointmentPage />}
          />
          <Route
            path="/patient-portal/video-visit"
            element={<VideoVisitPage />}
          />
          <Route path="/patient-portal/check-in" element={<PreCheckInPage />} />
          <Route path="/patient-portal/messages" element={<MessagesPage />} />
          <Route path="/patient-portal/*" element={null} />
          <Route
            path="*"
            element={<Navigate to="/patient-portal/home" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
