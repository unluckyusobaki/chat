import { ApplicationConfig } from '@angular/core';
import { provideHttpClient } from '@angular/common/http'; // Вместо HttpModule
import { SocketService } from './socket';

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(),
    SocketService // Вот мы добавили сервис, как просили в уроке
  ]
};