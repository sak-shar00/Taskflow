// src/App.tsx
import React, { useState } from "react";
import { useSelector } from "react-redux";
import type { RootState } from "@/app/store";
import LoadingScreen from "@/pages/LoadingScreen";
import RoutesAll from "@/routes/AppRoutes";

const App: React.FC = () => {
  const [loadingFinished, setLoadingFinished] = useState(false);
  const role = useSelector((state: RootState) => state.auth.user?.role);
  const isAuthenticated = !!role;

  if (!loadingFinished) {
    return <LoadingScreen onFinish={() => setLoadingFinished(true)} />;
  }

  // After loading: show either routes (if logged in) or login page
  return <RoutesAll />;
};

export default App;