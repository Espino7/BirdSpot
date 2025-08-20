import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonMenuButton,
    IonText,
    IonImg
} from '@ionic/react';
import React from 'react';
import './Acerca.css';

export default function Acerca() {
    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton />
                    </IonButtons>
                    <IonTitle>Acerca de Birdspot</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                {/* Sección principal de introducción */}
                <div className="about-section">
                    <IonText color="dark">
                        <h1 className="about-heading">Birdspot</h1>
                        <p className="about-paragraph">
                            <strong>Birdspot</strong> es tu herramienta personal para documentar y compartir el fascinante mundo de las aves. Nuestra misión es simple: crear una comunidad de amantes de las aves, desde aficionados hasta expertos, para registrar y compartir avistamientos.
                        </p>
                        <p className="about-paragraph">
                            Cada vez que tomas una foto de un ave y la subes, contribuyes a un catálogo colaborativo en tiempo real. En cada registro, puedes ver la especie, su nombre científico, quién la subió y la ubicación exacta de la foto.
                        </p>
                    </IonText>
                    <IonImg
                        src="/silent-sparrow.png"
                        alt="Icono de un ave"
                        className="about-image"
                    />
                </div>

                {/* Sección de "Cómo funciona" */}
                <div className="about-section">
                    <IonText color="dark">
                        <h2 className="about-subHeading">¿Cómo funciona?</h2>
                        <ul className="about-list">
                            <li>
                                <strong>Captura y Registra:</strong> Usa la cámara de tu dispositivo para fotografiar cualquier ave que encuentres.
                            </li>
                            <li>
                                <strong>Añade Detalles:</strong> Ingresa información clave como el nombre común, el nombre científico y la ubicación del avistamiento.
                            </li>
                            <li>
                                <strong>Explora y Aprende:</strong> Navega por los avistamientos de otros usuarios para descubrir nuevas especies cerca de ti o en cualquier parte del mundo.
                            </li>
                        </ul>
                    </IonText>
                </div>

                {/* Sección de "Nuestro Objetivo" */}
                <div className="about-section">
                    <IonText color="dark">
                        <h2 className="about-subHeading">Nuestro Objetivo</h2>
                        <p className="about-paragraph">
                            Creemos que la observación de aves es una actividad que nos conecta con la naturaleza. Con <strong>Birdspot</strong>, cada avistamiento se convierte en un dato valioso que ayuda a la comunidad a entender mejor la distribución y la diversidad de las especies de aves en nuestra región.
                        </p>
                        <p className="about-paragraph">
                            ¡Gracias por ser parte de esta comunidad y por ayudarnos a documentar la belleza alada que nos rodea! 🐦
                        </p>
                    </IonText>
                </div>
            </IonContent>
        </IonPage>
    );
}

