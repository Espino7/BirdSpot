import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonLabel,
  IonIcon,
  IonRouterOutlet
} from '@ionic/react';
import { Routes, Route, Navigate } from 'react-router-dom';

import Bienvenida from './Bienvenida';
import Acerca from './Acerca';
import Avistamientos from './avistamientos';


import { home, informationCircle, leaf } from 'ionicons/icons';


export default function Tabs() {
  return (
    <IonTabs>
      <IonRouterOutlet>
        <Routes>
          <Route path="bienvenida" element={<Bienvenida />} />
          <Route path='avistamientos' element={<Avistamientos/>}/>
          <Route path="acerca" element={<Acerca />} />

          <Route path="*" element={<Navigate to="bienvenida" />} />
        </Routes>
      </IonRouterOutlet>

      <IonTabBar slot="bottom">
        <IonTabButton tab="bienvenida" href="/tabs/bienvenida">
          <IonIcon icon={home} />
          <IonLabel>Inicio</IonLabel>
        </IonTabButton>

        <IonTabButton tab="avistamientos" href="/tabs/avistamientos">
          <IonIcon icon={leaf} />
          <IonLabel>Avistamientos</IonLabel>
        </IonTabButton>

        <IonTabButton tab="acerca" href="/tabs/acerca">
          <IonIcon icon={informationCircle} />
          <IonLabel>Acerca</IonLabel>
        </IonTabButton>
      </IonTabBar>
    </IonTabs>
  );
}
