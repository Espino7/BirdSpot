import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonImg,
  IonSegment, 
  IonSegmentButton, 
  IonLabel, 
  IonFab, IonFabButton, IonIcon
} from '@ionic/react';
import { useState } from 'react';
import { add } from 'ionicons/icons'; // solo usamos add
import { useNavigate } from 'react-router-dom';

export default function Bienvenida() {
  const [segmentValue, setSegmentValue] = useState('tours');
  const navigate = useNavigate();

  const navigateToAgregarAve =() => {
    navigate('/agregarAve');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Bienvenida</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent fullscreen className="ion-padding">

        <IonImg src="/banner.png" alt="birdspot banner" style={{ maxHeight: '40vh', objectFit: 'cover' }} />

        <div style={{
          position: 'absolute',
          top: '25%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          color: '#fff',
          textAlign: 'center',
          background: 'rgba(0,0,0,0.4)',
          padding: '1rem',
          borderRadius: '8px',
          width: '90%',
          maxWidth: '500px'
        }}>
          <h1>¡Bienvenido a BirdSpot!</h1>
          <p>Descubre facinantes registros de aves</p>
        </div>

        <IonSegment value={segmentValue} onIonChange={e => setSegmentValue(e.detail.value || 'tours')} className="ion-margin-top">
          <IonSegmentButton value="descubre">
            <IonLabel>Descubre</IonLabel>
          </IonSegmentButton>
          <IonSegmentButton value="how">
            <IonLabel>¿Comó se usa?</IonLabel>
          </IonSegmentButton>
        </IonSegment>

        {segmentValue === 'descubre' && (
          <div className="ion-padding-top">
            <h3>BirdSpot</h3>
            <small>
              Esta es una aplicación en la cual puedes subir registros sobre avistamientos de aves, junto al lugar donde 
              se hizo ese avistamiento, asi que unete a esta grandiosa comunidad y sube tus propios registros!
            </small>
            <p>¡Hagamos más conocida la hermosa fauna aviar existe en este hermoso planeta!</p>
          </div>
        )}

        {segmentValue === 'how' && (
          <div className="ion-padding-top">
            <h3>¿Comó uso BirdSpot?</h3>
            <p>
              <small>
                Es fácil! para agregar tu propio registro usa el boton con el <strong>+</strong> y rellena el formulario con la 
                información de tu registro!
              </small>
            </p>
            <p>
              <small>
                Si quieres ver todos los registros que se han hecho navega a la pestaña de avistamientos, y tambien
                en Mis Fotos podras consultar tus propios registros!
              </small>
            </p>
          </div>
        )}

        {/* IonFab flotante directo a /agregar */}
        <IonFab vertical="bottom" horizontal="end" slot="fixed">
          <IonFabButton onClick={navigateToAgregarAve}>
            <IonIcon icon={add} />
          </IonFabButton>
        </IonFab>

      </IonContent>
    </IonPage>
  );
}
