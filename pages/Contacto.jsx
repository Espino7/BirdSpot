import { useState } from 'react';
import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonTextarea,
  IonButton,
  IonAlert
} from '@ionic/react';

export default function FormularioContacto() {
  const [nombre, setNombre] = useState('');
  const [comentario, setComentario] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertHeader, setAlertHeader] = useState('');
  const [alertMessage, setAlertMessage] = useState('');

  const handleEnviar = () => {
    if (nombre.trim() === '' || comentario.trim() === '') {
      // Caso error: campos vacíos
      setAlertHeader('Error');
      setAlertMessage('Por favor, completa todos los campos.');
      setShowAlert(true);
      return;
    }

    // Caso éxito: mensaje enviado
    setAlertHeader('¡Gracias!');
    setAlertMessage('Gracias por tu comentario!');
    setShowAlert(true);

    // Limpiar campos
    setNombre('');
    setComentario('');
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Formulario de Contacto</IonTitle>
        </IonToolbar>
      </IonHeader>
      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="floating">Tu Nombre</IonLabel>
          <IonInput
            value={nombre}
            onIonChange={(e) => setNombre(e.detail.value || '')}
          />
        </IonItem>
        <IonItem className="ion-margin-top">
          <IonLabel position="floating">Comentario o Reporte</IonLabel>
          <IonTextarea
            value={comentario}
            onIonChange={(e) => setComentario(e.detail.value || '')}
            rows={4}
          />
        </IonItem>
        <IonButton expand="block" onClick={handleEnviar} className="ion-margin-top">
          Enviar
        </IonButton>

        <IonAlert
          isOpen={showAlert}
          onDidDismiss={() => setShowAlert(false)}
          header={alertHeader}
          message={alertMessage}
          buttons={['OK']}
        />
      </IonContent>
    </IonPage>
  );
}
