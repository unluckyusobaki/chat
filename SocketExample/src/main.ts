import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app'; // Проверь, что путь и имя такие

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));