import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'

import { IonApp } from '@ionic/react'

import '@ionic/react/css/core.css'
import '@ionic/react/css/normalize.css'
import '@ionic/react/css/structure.css'
import '@ionic/react/css/typography.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <IonApp>
    <App />
  </IonApp>
)
