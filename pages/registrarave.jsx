import { useState } from 'react';
import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButton,
    IonInput,
    IonImg,
    IonAlert,
    IonButtons,
    IonMenuButton
} from '@ionic/react';
import { Camera, CameraResultType } from '@capacitor/camera';
import { useNavigate } from 'react-router-dom';

export default function RegistrarAve({ onAdd }) {
    const navigate = useNavigate();
    const [foto, setFoto] = useState(null);
    const [nombreAve, setNombreAve] = useState('');
    const [nombreCientifico, setNombreCientifico] = useState('');
    const [lugarAvistado, setLugarAvistado] = useState('');
    const [registrante, setRegistrante] = useState('');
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
        if (!foto || !nombreAve || !nombreCientifico || !lugarAvistado || !registrante) {
            setShowAlert(true);
            return;
        }

        onAdd({
            nombreAve,
            nombreCientifico,
            lugarAvistado,
            registrante,
            foto: foto.startsWith('data:image') ? foto : `data:image/jpeg;base64,${foto}`
        });

        // limpiar
        setFoto(null);
        setNombreAve('');
        setNombreCientifico('');
        setLugarAvistado('');
        setRegistrante('');
        navigate('/mis-fotos');
    };

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot='start'>
                        <IonMenuButton/>
                    </IonButtons>
                    <IonTitle>Registrar Ave</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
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
                    placeholder="Nombre del ave"
                    value={nombreAve}
                    onIonInput={(e) => setNombreAve(e.detail.value ?? '')}
                    className="ion-margin-top"
                />
                <IonInput
                    placeholder="Nombre científico"
                    value={nombreCientifico}
                    onIonInput={(e) => setNombreCientifico(e.detail.value ?? '')}
                    className="ion-margin-top"
                />
                <IonInput
                    placeholder="Lugar donde se avistó"
                    value={lugarAvistado}
                    onIonInput={(e) => setLugarAvistado(e.detail.value ?? '')}
                    className="ion-margin-top"
                />
                <IonInput
                    placeholder="Nombre del registrante"
                    value={registrante}
                    onIonInput={(e) => setRegistrante(e.detail.value ?? '')}
                    className="ion-margin-top"
                />
            </IonContent>
            {/* Botón Guardar fuera del IonContent para que no se mueva */}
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
                message="Debes completar todos los campos y tomar una foto"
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