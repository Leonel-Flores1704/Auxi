import { IonApp, IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Route } from "react-router-dom";

import Login from "./pages/login.jsx";

export default function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route path="/" component={Login} exact />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
}
