import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { config } from './app/app.config.server';

// Нужно экспортировать по умолчанию функцию, которая возвращает результат bootstrapApplication
export default () => bootstrapApplication(AppComponent, config);