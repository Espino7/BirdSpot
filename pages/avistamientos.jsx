import { IonButtons, IonContent, IonHeader, IonMenuButton, IonPage, IonTitle, IonToolbar } from "@ionic/react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import './avistamientos.css';

export default function Avistamientos() {
    const [aves, setAves] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        const avesGuardadas = localStorage.getItem('aves');
        if (avesGuardadas) {
            setAves(JSON.parse(avesGuardadas));
        }
    }, []);

    return (
        <IonPage>
            <IonHeader>
                <IonToolbar>
                    <IonButtons slot="start">
                        <IonMenuButton/>
                    </IonButtons>
                    <IonTitle>Avistamientos</IonTitle>
                </IonToolbar>
            </IonHeader>
            <IonContent>
                <div className="mosaico">
                    {aves.length === 0 ? (
                        <p style={{ textAlign: "center" }}>No hay avistamientos registrados aún.</p>
                    ) : (
                        aves.map((ave, index) => (
                            <div
                                key={index}
                                className="item"
                                onClick={() => navigate(`/detalle-ave/${index}`)}
                                style={{ cursor: "pointer" }}
                            >
                                <img src={ave.foto} alt={`foto-${ave.nombreAve}`} />
                            </div>
                        ))
                    )}
                </div>
            </IonContent>
        </IonPage>
    );
}
