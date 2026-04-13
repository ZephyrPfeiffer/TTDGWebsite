import { ApplicationConfig, provideZoneChangeDetection, provideAppInitializer, inject } from '@angular/core';
import { provideRouter } from '@angular/router';
import {DataService} from '../main'

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), 
    provideRouter(routes),
    
    provideAppInitializer(async () => { 
      let eventService = inject(DataService);
      await eventService.initialize ()
    }),
  ]
};
