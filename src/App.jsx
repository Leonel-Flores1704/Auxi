import { IonApp, IonRouterOutlet } from "@ionic/react";
import { IonReactRouter } from "@ionic/react-router";
import { Route } from "react-router-dom";

import Login from "./pages/login.jsx";
import Signup from './pages/signup.jsx';

export default function App() {
  return (
    <IonApp>
      <IonReactRouter>
        <IonRouterOutlet>
          <Route path="/" component={Login} exact />
          <Route path="/signup" component={Signup} exact={true} />
        </IonRouterOutlet>
      </IonReactRouter>
    </IonApp>
  );
}
