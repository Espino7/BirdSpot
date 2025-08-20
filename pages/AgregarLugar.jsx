import { useState } from 'react';
import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonInput,
    IonTextarea,
    IonImg,
    IonAlert,
    IonButtons,
    IonMenuButton
} from '@ionic/react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { useNavigate } from 'react-router-dom';

export default function AgregarLugar({ onAdd }) {
    const navigate = useNavigate();
    const [foto, setFoto] = useState(null);
    const [nombre, setNombre] = useState('');
    const [descripcion, setDescripcion] = useState('');
    const [showAlert, setShowAlert] = useState(false);

    const tomarFoto = async () => {
        try {
            const imagen = await Camera.getPhoto({
                resultType: CameraResultType.DataUrl,
                quality: 90,
                allowEditing: false
            });
            setFoto(imagen.dataUrl);
        } catch (error) {
            console.error('Error al tomar foto:', error);
            setShowAlert(true);
        }
    };

    const guardar = () => {
        if (!foto || !nombre || !descripcion) {
            setShowAlert(true);
            return;
        }

        onAdd({
            nombre,
            descripcion,
            foto: foto.startsWith('data:image') ? foto : `data:image/jpeg;base64,${foto}`
        });

        setFoto(null);
        setNombre('');
        setDescripcion('');
        navigate('/lista');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot='start'>
                        <IonMenuButton/>
                    </IonButtons>
                    <IonTitle>Agregar Lugar</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding"> {/* Quitamos scrollY={false} y el div contenedor para que IonContent maneje el scroll */}
                <IonButton expand="block" onClick={tomarFoto}>
                    Tomar Foto
                </IonButton>

                {foto && (
                    <div style={styles.imagenContenedor}>
                        <IonImg
                            src={foto}
                            style={styles.imagen}
                        />
                    </div>
                )}
                <IonInput
                    placeholder="Nombre del lugar"
                    value={nombre}
                    onIonChange={(e) => setNombre(e.detail.value ?? '')}
                    className="ion-margin-top"
                />
                <IonTextarea
                    placeholder="Descripción"
                    value={descripcion}
                    onIonChange={(e) => setDescripcion(e.detail.value ?? '')}
                    rows={5}
                    className="ion-margin-top"
                />
                
            </IonContent>
            {/* El botón de guardar se saca del IonContent para que no se mueva */}
            <IonButton
                expand="block"
                onClick={guardar}
                className="ion-padding"
            >
                Guardar
            </IonButton>
            <IonAlert
                isOpen={showAlert}
                onDidDismiss={() => setShowAlert(false)}
                header="Error"
                message={!foto || !nombre || !descripcion ? 'Debes tomar una foto y completar todos los campos' : 'Ha ocurrido un error al tomar la foto'}
                buttons={['OK']}
            />
        </IonPage>
    );
}

// Estilos
const styles = {
    imagenContenedor: {
        width: '100%',
        height: '200px',
        margin: '10px auto',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        borderRadius: '8px',
        overflow: 'hidden',
    },
    imagen: {
        width: '100%',
        height: '100%',
        objectFit: 'cover' // Asegura que la imagen se ajuste sin distorsionarse
    }
};