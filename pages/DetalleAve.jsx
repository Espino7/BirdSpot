import {
    IonPage,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonButtons,
    IonMenuButton,
    IonImg,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardContent
} from "@ionic/react";
import { useParams } from "react-router-dom";
import React, { useEffect, useState } from "react";

export default function DetalleAve() {
    const { index } = useParams();
    const [ave, setAve] = useState(null);

    useEffect(() => {
        const avesGuardadas = localStorage.getItem("aves");
        if (avesGuardadas) {
            const lista = JSON.parse(avesGuardadas);
            setAve(lista[index]);
        }
    }, [index]);

    if (!ave) {
        return (
            <IonPage>
                <IonHeader>
                    <IonToolbar>
                        <IonButtons slot="start">
                            <IonMenuButton/>
                        </IonButtons>
                        <IonTitle>Detalle</IonTitle>
                    </IonToolbar>
                </IonHeader>
                <IonContent className="ion-padding">
                    <p>No se encontró el registro.</p>
                </IonContent>
            </IonPage>
        );
    }

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton/>
                    </IonButtons>
                    <IonTitle>{ave.nombreAve}</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent className="ion-padding">
                <IonCard>
                    <IonImg src={ave.foto} />
                    <IonCardHeader>
                        <IonCardTitle>{ave.nombreAve}</IonCardTitle>
                    </IonCardHeader>
                    <IonCardContent>
                        <p><strong>Nombre científico:</strong> {ave.nombreCientifico}</p>
                        <p><strong>Lugar:</strong> {ave.lugarAvistado}</p>
                        <p><strong>Registrado por:</strong> {ave.registrante}</p>
                    </IonCardContent>
                </IonCard>
            </IonContent>
        </IonPage>
    );
}
