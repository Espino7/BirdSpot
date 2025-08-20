import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButtons,
  IonMenuButton,
  IonContent,
  IonItem,
  IonLabel,
  IonTextarea,
  IonButton,
  IonAlert,
  IonList, // Para mostrar comentarios si los tuviéramos
  IonCard, IonCardContent // Para estilizar los comentarios
} from '@ionic/react';

export default function Comentarios() {
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');

  const handleEnviarComentario = () => {
    if (nuevoComentario.trim() === '') {
      setAlertMessage('Por favor, escribe tu comentario antes de enviarlo.');
      setShowAlert(true);
      return;
    }


    console.log('Comentario enviado:', nuevoComentario);

    setAlertMessage('¡Gracias! Tu comentario ha sido enviado.');
    setShowAlert(true);

    // Opcional: limpiar el área de texto después de enviar
    setNuevoComentario('');

  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonButtons slot="start">
            <IonMenuButton />
          </IonButtons>
          <IonTitle>Comentarios</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <h2>Deja tu Comentario</h2>
        <p>¿Qué te parecieron los lugares misteriosos? ¡Nos encantaría leer tus opiniones!</p>

        <IonItem className="ion-margin-top">
          <IonLabel position="floating">Tu Comentario</IonLabel>
          <IonTextarea
            value={nuevoComentario}
            onIonChange={e => setNuevoComentario(e.detail.value || '')}
            rows={6}
            placeholder="Escribe aquí tu comentario..."
          />
        </IonItem>
        <IonButton expand="block" onClick={handleEnviarComentario} className="ion-margin-top">
          Enviar Comentario
        </IonButton>

        {/* Alerta de confirmación o error */}
        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={'Comentario'}
          message={alertMessage}
          buttons={['OK']}
        />

      </IonContent>
    </IonPage>
  );
}
