import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Splash from "./pages/Splash";
import Auth from "./pages/Auth";
import NativeLanguage from "./pages/onboarding/NativeLanguage";
import TargetLanguage from "./pages/onboarding/TargetLanguage";
import LevelSelection from "./pages/onboarding/LevelSelection";
import GoalSelection from "./pages/onboarding/GoalSelection";
import InterestsSelection from "./pages/onboarding/InterestsSelection";
import ScheduleSelection from "./pages/onboarding/ScheduleSelection";
import Home from "./pages/Home";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/auth" element={<Auth />} />
        <Route path="/onboarding/native-language" element={<NativeLanguage />} />
        <Route path="/onboarding/target-language" element={<TargetLanguage />} />
        <Route path="/onboarding/level" element={<LevelSelection />} />
        <Route path="/onboarding/goal" element={<GoalSelection />} />
        <Route path="/onboarding/interests" element={<InterestsSelection />} />
        <Route path="/onboarding/schedule" element={<ScheduleSelection />} />
        <Route path="/home" element={<Home />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
