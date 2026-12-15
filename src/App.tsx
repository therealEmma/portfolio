import { BrowserRouter, Route, Routes } from "react-router-dom";
import { useEffect } from "react";
import useDarkMode from "./hooks/useDarkMode";
import Main from "./componenents/Main";
import Home from "./componenents/Home";
import Work from "./pages/Work";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import NotFound from "./pages/NotFound";
import { firebaseConfig } from "./utils/helpers";

export default function App() {
  const [theme, toggleTheme] = useDarkMode();
  useEffect(() => {
    if (!firebaseConfig.apiKey || firebaseConfig.apiKey.startsWith("YOUR_")) return;
    void Promise.all([import("firebase/app"), import("firebase/analytics")]).then(async ([sdk, analytics]) => {
      if (await analytics.isSupported()) {
        analytics.logEvent(analytics.getAnalytics(sdk.initializeApp(firebaseConfig)), "page_view");
      }
    }).catch(() => {});
  }, []);
  return (
    <BrowserRouter>
      <Main theme={theme} toggleTheme={toggleTheme}>
        <Routes>
          <Route index element={<Home />} />
          <Route path="/work" element={<Work />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Main>
    </BrowserRouter>
  );
}