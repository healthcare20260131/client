import { Redirect, Route, useLocation } from "react-router-dom";
import { IonApp, IonRouterOutlet, setupIonicReact } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import Call from "./pages/Call";
import Connect from "./pages/Connect";
import BottomNav from "./components/BottomNav";
import SignIn from "./pages/SignIn";
import OnBoarding from "./pages/OnBoarding";
import Survey from "./pages/Survey";
import Home from "./pages/Home";
import MyPage from "./pages/MyPage";

import { AuthProvider } from "./contexts/AuthContext";

// BottomNav를 숨길 경로 목록
const HIDDEN_NAV_PATHS: string[] = [
  "/sign-in",
  "/on-boarding",
  "/survey",
  "/connect",
];

/* Core CSS required for Ionic components to work properly */
import "@ionic/react/css/core.css";

/* Basic CSS for apps built with Ionic */
/* Optional CSS utils that can be commented out */
import "@ionic/react/css/padding.css";
import "@ionic/react/css/float-elements.css";
import "@ionic/react/css/text-alignment.css";
import "@ionic/react/css/text-transformation.css";
import "@ionic/react/css/flex-utils.css";
import "@ionic/react/css/display.css";

import "@ionic/react/css/palettes/dark.always.css";

/* Theme variables */
import "./theme/variables.css";

/* Tailwind CSS */
import "./index.css";

setupIonicReact();

const AppLayout: React.FC = () => {
  const location = useLocation();
  const showBottomNav = !HIDDEN_NAV_PATHS.includes(location.pathname);

  return (
    <>
      <IonRouterOutlet>
        <Route exact path="/home">
          <Home />
        </Route>
        <Route exact path="/call">
          <Call />
        </Route>
        <Route exact path="/my-page">
          <MyPage />
        </Route>
        <Route exact path="/connect">
          <Connect />
        </Route>
        <Route exact path="/sign-in">
          <SignIn />
        </Route>
        <Route exact path="/on-boarding">
          <OnBoarding />
        </Route>
        <Route exact path="/survey">
          <Survey />
        </Route>
        <Route exact path="/">
          <Redirect to="/home" />
        </Route>
      </IonRouterOutlet>
      {showBottomNav && (
        <div className="fixed bottom-0 left-0 right-0 bg-transparent pb-safe z-50">
          <BottomNav />
        </div>
      )}
    </>
  );
};

const App: React.FC = () => (
  <IonApp>
    <AuthProvider>
      <IonReactRouter>
        <AppLayout />
      </IonReactRouter>
    </AuthProvider>
  </IonApp>
);

export default App;
