import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimations } from '@angular/platform-browser/animations';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideAnimations()
  ]
};


// provaiderZoneChangeDetection significa que cuando se detecte un cambio en la zona de detección de cambios, se ejecutará la función de detección de cambios.
// eventCoalescing significa que se coalescerán los eventos de detección de cambios en una sola llamada de detección de cambios.
// provideRouter significa que se proveerá un router con las rutas definidas en routes.
//provideAnimationsAsync significa que se proveerán animaciones asíncronas.

