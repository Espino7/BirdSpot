import {
  IonApp,
  IonSplitPane,
  IonMenu,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonList,
  IonItem,
  IonRouterOutlet,
  setupIonicReact
} from '@ionic/react';

import { Routes, Route, Navigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

/* Core CSS required for Ionic components to work properly */
import '@ionic/react/css/core.css';

/* Basic CSS for apps built with Ionic */
import '@ionic/react/css/normalize.css';
import '@ionic/react/css/structure.css';
import '@ionic/react/css/typography.css';

/* Optional CSS utils */
import '@ionic/react/css/padding.css';
import '@ionic/react/css/float-elements.css';
import '@ionic/react/css/text-alignment.css';
import '@ionic/react/css/text-transformation.css';
import '@ionic/react/css/flex-utils.css';
import '@ionic/react/css/display.css';

/* Ionic Dark Mode (opcional) */
// import '@ionic/react/css/palettes/dark.always.css';
// import '@ionic/react/css/palettes/dark.class.css';
// import '@ionic/react/css/palettes/dark.system.css';

/* Theme variables */
// import './theme/variables.css';

import Tabs from './pages/Tabs';
import Contacto from './pages/Contacto';
import RegistrarAve from './pages/registrarave';
import ListaAves from './pages/mis-fotos';
import DetalleAve from './pages/detalleAve';
setupIonicReact();

export default function App() {
    const [aves, setAves] = useState([]);

  // Cargar datos al iniciar

  useEffect(()=> {
    const avesGuardadas = localStorage.getItem('aves');
    if (avesGuardadas) {
      setAves(JSON.parse(avesGuardadas));
    }
  },[]);

  // Guardar datos cuando cambian

  useEffect(() =>{
    localStorage.setItem('aves', JSON.stringify(aves));
  },[aves])

  // Función para agregar

  const agregarAve = (nuevaAve) => {
    setAves([...aves, nuevaAve]);
  };

  // Función para eliminar

  const eliminarAve = (index) =>{
    const nuevasAves = aves.filter((_, i)=> i !== index);
    setAves(nuevasAves);
  };
  
  return (
    <IonApp>
      <IonSplitPane contentId="main-content">
        <IonMenu contentId="main-content">
          <IonHeader>
            <IonToolbar>
              <IonTitle>BirdSpot</IonTitle>
            </IonToolbar>
          </IonHeader>
          <IonContent>
            <IonList>
              <IonItem routerLink="/tabs" routerDirection="none">Inicio</IonItem>
              <IonItem routerLink="/contacto" routerDirection="none">Contacto</IonItem>
              <IonItem routerLink='/mis-fotos' routerDirection='none'>Mis fotos</IonItem>
            </IonList>
          </IonContent>
        </IonMenu>

        <IonRouterOutlet id="main-content">
          <Routes>
            <Route path="/" element={<Navigate to="/tabs/bienvenida" />} />
            <Route path="/tabs/*" element={<Tabs />} />
            <Route path="/contacto" element={<Contacto />} />
            <Route path='/agregarAve' element={<RegistrarAve onAdd={agregarAve}/>}/>
            <Route
              path='mis-fotos'
              element={<ListaAves aves={aves} onDelete={eliminarAve}/>}
            />
            <Route path="/detalle-ave/:index" element={<DetalleAve />} />
          </Routes>
          
        </IonRouterOutlet>
      </IonSplitPane>
    </IonApp>
  );
}
