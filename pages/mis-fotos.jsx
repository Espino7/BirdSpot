import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent,
    IonImg,
    IonButton,
    IonGrid,
    IonButtons,
    IonMenuButton
} from '@ionic/react';

export default function ListaAves({ aves, onDelete }) {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot='start'>
                        <IonMenuButton/>
                    </IonButtons>
                    <IonTitle>Mis Fotos</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                {aves.length === 0 ? (
                    <p style={{ textAlign: 'center' }}>No has registrado aves aún.</p>
                ) : (
                    <IonGrid>
                        {aves.map((ave, index) => (
                            <IonCard key={index} style={{ margin: '10px 0' }}>
                                {/* Imagen con tamaño fijo */}
                                <div
                                    style={{
                                        width: '100%',
                                        height: '160px',
                                        overflow: 'hidden',
                                        display: 'flex',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        backgroundColor: '#f5f5f5'
                                    }}
                                >
                                    <IonImg
                                        src={ave.foto}
                                        alt={ave.nombreAve}
                                        style={{
                                            width: '100%',
                                            height: 'auto',
                                            objectFit: 'cover'
                                        }}
                                    />
                                </div>
                                <IonCardHeader>
                                    <IonCardTitle>{ave.nombreAve}</IonCardTitle>
                                </IonCardHeader>
                                <IonCardContent>
                                    <p><strong>Nombre científico:</strong> {ave.nombreCientifico}</p>
                                    <p><strong>Lugar:</strong> {ave.lugarAvistado}</p>
                                    <p><strong>Registrado por:</strong> {ave.registrante}</p>

                                    {/* Botón de eliminar */}
                                    <IonButton
                                        color="danger"
                                        size="small"
                                        onClick={() => onDelete(index)}
                                        style={{
                                            marginTop: '10px',
                                            width: '100%',
                                            maxWidth: '150px'
                                        }}
                                    >
                                        Eliminar
                                    </IonButton>
                                </IonCardContent>
                            </IonCard>
                        ))}
                    </IonGrid>
                )}
            </IonContent>
        </IonPage>
    );
}
