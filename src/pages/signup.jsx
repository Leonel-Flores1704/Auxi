import { IonPage, IonContent, IonInput, IonButton, IonHeader, IonToolbar, IonTitle, IonIcon } from "@ionic/react";
import { useState } from "react";
import { eyeOutline, eyeOffOutline } from "ionicons/icons";
import './login.css';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [terminosYCondiciones, setterminosYCondiciones] = useState(false);

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Remember Me:", terminosYCondiciones);
    alert("Login exitoso (demo)");
  };

  return (
    <IonPage>
      
      <IonContent className="ion-padding">
        <div className="login-box">

          <h2 className="login-title">AUXI</h2>

          <div style={{ width: '100%', maxWidth: '380px', borderRadius: '10%'}}>
            {/* Botones Sing Up / Log in */}
            <div className="auth-btns">
              <IonButton expand="block" className="auth-btn signup-btn">
                <a href="">
                  Sing Up
                </a>
              </IonButton>
              <IonButton expand="block" className="auth-btn login-btn" fill="outline">
                <a href="">            
                  Log in
                </a>
              </IonButton>
            </div>


            {/* Google Sign Up */}
            <button className="login-google">
              <span>Sing up with Google</span>
              <IonIcon icon="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" style={{ width: '20px', height: '20px' }} />
            </button>

            {/* Formulario */}
            <div style={{ marginTop: '25px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Nombre(s)
              </label>
              <IonInput
                type="text"
                placeholder="Ingresa tu nombre"
              />
            </div>
            <div style={{ marginTop: '25px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Apellidos
              </label>
              <IonInput
                type="text"
                placeholder="Ingresa tu nombre"
              />
            </div>
            
            <div style={{ marginTop: '25px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Fecha de nacimiento
              </label>
              <IonInput
                type="Date"
              />
            </div>
            <div style={{ marginTop: '25px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Correo electrónico
              </label>
              <IonInput
                type="email"
                placeholder="Ingrese su correo electrónico"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value)}
                className="custom-input"
              />
            </div>

            <div style={{ marginTop: '0px'}}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Contraseña
              </label>
              <div style={{ position: 'relative' }}>
                <IonInput
                  type={showPassword ? "text" : "password"}
                  placeholder="Introduce tu contraseña"
                  value={password}
                  onIonChange={(e) => setPassword(e.detail.value)}
                  className="custom-input"
                />
                <button className="show-pass-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  style={{
                    position: 'absolute',
                    right: '15px',
                    top: '30%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: '0px'
                  }}
                >
                  <IonIcon
                    icon={showPassword ? eyeOutline : eyeOffOutline}
                    style={{ fontSize: '1.2rem', color: '#999' }}
                  />
                </button>
              </div>
            </div>

            {/* Remember me */}
            <div class="recordar" style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
              <label htmlFor="remember" style={{ fontSize: '0.85rem', color: '#666', cursor: 'pointer', margin: '0px'}}>
                Terminos y condiciones
              </label>
              <input type="checkbox" id="remember" checked={terminosYCondiciones} onChange={(e) => setterminosYCondiciones(e.target.checked)} style={{ cursor: 'pointer', width: '16px', height: '16px' }}
              />
            </div>

            {/* Botón Login */}
            <IonButton expand="block" className="login-main-btn" onClick={handleLogin}>Log in</IonButton>

          </div>

        </div>
      </IonContent>
    </IonPage>
  );
}