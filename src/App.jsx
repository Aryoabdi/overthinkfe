import { BrowserRouter, Route, Routes } from "react-router-dom";
import PublicLayout from "./layouts/public";
import Login from "./pages/auth/login";
import Register from "./pages/auth/register";
import Home from "./pages/public";
import Forums from "./pages/public/forums";
import QuizPage from "./pages/public/QuizPage";
import ResultPage from "./pages/public/ResultPage";
import ChatMain from "./pages/public/chat/ChatMain";
import PsychologistList from "./pages/psychologist/psychologistList";
import PaymentGateway from "./pages/public/wallet/PaymentGateway";
import Wallet from "./pages/public/wallet/wallet";
import GoogleAuthCallback from "./pages/auth/GoogleAuthCallback";
import PsychologistLayout from "./layouts/psychologist";
import PsychologistDashboard from "./pages/psychologist/PsychologistDashboard";
import PsychologistConsultations from "./pages/psychologist/PsychologistConsultations";
import PsychologistChatMain from "./pages/psychologist/chat/ChatMain";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* =======================
            Public Layout Routes
        ======================== */}
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} /> {/* path="/" */}
          <Route path="forums" element={<Forums />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/result" element={<ResultPage />} />
          
          {/* =======================
              Konsultasi Routes (User)
          ======================== */}
          <Route path="konsultasi" element={<PsychologistList />} />
          <Route path="wallet" element={<Wallet />} />
        </Route>

        {/* =======================
            Auth Routes
        ======================== */}
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="auth/callback" element={<GoogleAuthCallback />} />

        {/* =======================
            Chat & Payment Routes (User)
        ======================== */}
        <Route path="chat" element={<ChatMain />} />
        <Route path="chat/:consultationId" element={<ChatMain />} />
        <Route path="payment/:consultationId" element={<PaymentGateway />} />

        {/* =======================
            ✅ PSYCHOLOGIST ROUTES
        ======================== */}
        <Route path="psychologist" element={<PsychologistLayout />}>
          <Route index element={<PsychologistDashboard />} /> {/* /psychologist */}
          <Route path="consultations" element={<PsychologistConsultations />} />
        </Route>

        {/* Chat Routes untuk Psychologist (diluar layout karena full-screen) */}
        <Route path="psychologist/chat" element={<PsychologistChatMain />} />
        <Route path="psychologist/chat/:consultationId" element={<PsychologistChatMain />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;