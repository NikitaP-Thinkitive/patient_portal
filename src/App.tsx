import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { AppLayout } from "./common-components/AppLayout";
import HomePage from "./features/homes/HomePage";
import AppointmentPage from "./features/appointments/AppointmentPage";
import VideoVisitPage from "./features/appointments/VideoVisitPage";
import PreCheckInPage from "./features/appointments/PreCheckInPage";
import AllergiesPage from "./features/allergies/AllergiesPage";
import MedicationsPage from "./features/medications/MedicationsPage";
import PatientHistoryPage from "./features/patienthistory/PatientHistoryPage";
import VaccinesPage from "./features/vaccines/VaccinesPage";
import DocumentsPage from "./features/documents/DocumentsPage";
import VisitSummaryPage from "./features/appointments/VisitSummaryPage";
import MessagesPage from "./features/messages/MessagesPage";
import VitalsPage from "./features/vitals/VitalsPage";
import FormsPage from "./features/forms/FormsPage";
import FillFormPage from "./features/forms/FillFormPage";
import ViewFormPage from "./features/forms/ViewFormPage";
import ConsentPage from "./features/forms/ConsentPage";
import SurveyPage from "./features/forms/SurveyPage";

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
          <Route path="/patient-portal/allergies" element={<AllergiesPage />} />
          <Route
            path="/patient-portal/medications"
            element={<MedicationsPage />}
          />
          <Route
            path="/patient-portal/history"
            element={<PatientHistoryPage />}
          />
          <Route
            path="/patient-portal/patient-history"
            element={<PatientHistoryPage />}
          />
          <Route path="/patient-portal/vaccines" element={<VaccinesPage />} />
          <Route path="/patient-portal/documents" element={<DocumentsPage />} />
          <Route
            path="/patient-portal/visit-summary-0902"
            element={<VisitSummaryPage />}
          />
          <Route
            path="/patient-portal/visit-summary-0902.html"
            element={<VisitSummaryPage />}
          />
          <Route
            path="/patient-portal/visit-summary"
            element={<VisitSummaryPage />}
          />
          <Route path="/patient-portal/messages" element={<MessagesPage />} />
          <Route path="/patient-portal/vitals" element={<VitalsPage />} />
          <Route path="/patient-portal/forms" element={<FormsPage />} />
          <Route path="/patient-portal/forms/survey" element={<SurveyPage />} />
          <Route
            path="/patient-portal/forms/consent-to-treatment"
            element={<ConsentPage />}
          />
          <Route
            path="/patient-portal/forms/:formId"
            element={<FillFormPage />}
          />
          <Route
            path="/patient-portal/forms/:formId/view"
            element={<ViewFormPage />}
          />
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
