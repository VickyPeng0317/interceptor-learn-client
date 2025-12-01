import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { loggingInterceptor } from './interceptor/logging-interceptor';
import { ApiKeyInterceptor } from './interceptor/api-key-interceptor';
import { ErrorStatusAlertInterceptor } from './interceptor/error-status-alert-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes),
    provideHttpClient(
      withInterceptors([loggingInterceptor, ApiKeyInterceptor, ErrorStatusAlertInterceptor])
    )
  ]
};
