
import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ManualQuiz from "./pages/ManualQuiz";
import VoiceOnboarding from "./pages/VoiceOnboarding";
import Success from "./pages/Success";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/manual" element={<ManualQuiz />} />
      <Route path="/voice" element={<VoiceOnboarding />} />
      <Route path="/success" element={<Success />} />
    </Routes>
  );
}

export default App;