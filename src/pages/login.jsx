import { IonPage, IonContent, IonInput, IonButton, IonHeader, IonToolbar, IonTitle, IonIcon } from "@ionic/react";
import { useState } from "react";
import { eyeOutline, eyeOffOutline } from "ionicons/icons";
import './login.css';

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = () => {
    console.log("Email:", email);
    console.log("Password:", password);
    console.log("Remember Me:", rememberMe);
    alert("Login exitoso (demo)");
  };

  return (
    <IonPage>
      
      <IonContent className="ion-padding">
        <div className="login-box">

          <h2 className="login-title">AUXI</h2>

          <div style={{ width: '100%', maxWidth: '380px', borderRadius: '10%'}}>

            {/* Botones Sing Up / Log in */}
            {/*<div style={{ display: 'flex', gap: '10px', marginBottom: '25px', marginTop: '0px'}}>
              <IonButton expand="block" className="auth-btn signup-btn">Sing Up</IonButton>
              <IonButton expand="block" className="auth-btn login-btn" fill="outline">Log in</IonButton>
            </div>*/}
            {/* Botones Sing Up / Log in */}
            <div className="auth-btns">
              <IonButton expand="block" className="auth-btn signup-btn">
                <a href="">
                  Registrarse
                </a>
              </IonButton>
              <IonButton expand="block" className="auth-btn login-btn" fill="outline">
                <a href="">            
                  Iniciar Sesion
                </a>
              </IonButton>
            </div>


            {/* Google Sign Up */}
            <button className="login-google">
              <span>iniciar sesion con Google</span>
              <IonIcon icon="https://cdn-icons-png.flaticon.com/512/2991/2991148.png" style={{ width: '20px', height: '20px' }} />
            </button>

            {/* Formulario */}
            <div style={{ marginTop: '25px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Usuario
              </label>
              <IonInput
                type="email"
                placeholder="Ingrese su correo electrónico"
                value={email}
                onIonChange={(e) => setEmail(e.detail.value)}
                className="custom-input"
              />
            </div>

            <div style={{ marginTop: '20px', marginBottom: '20px' }}>
              <label style={{ fontSize: '0.9rem', fontWeight: '600', color: '#333', display: 'block', marginBottom: '8px' }}>
                Contraseña
              </label>
              <div style={{ position: 'relative' }}>
                <IonInput
                  type={showPassword ? "text" : "password"}
                  placeholder="Ingrese su contraseña"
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
                Recordar usuario
              </label>
              <input type="checkbox" id="remember" checked={rememberMe} onChange={(e) => setRememberMe(e.target.checked)} style={{ cursor: 'pointer', width: '16px', height: '16px' }}
              />
            </div>

            {/* Botón Login */}
            <IonButton expand="block" className="login-main-btn" onClick={handleLogin}>Log in</IonButton>

            {/* Forgot password */}
            <div style={{ textAlign: 'center', marginTop: '15px' }}>
              <a href="#" style={{ fontSize: '0.85rem', color: '#0d3b66', textDecoration: 'none', fontWeight: '500' }}>
                Forgot password?
              </a>
            </div>

          </div>

        </div>
      </IonContent>
    </IonPage>
  );
}