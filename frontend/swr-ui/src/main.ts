import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';

bootstrapApplication(App, appConfig)
  .catch((err: unknown) => {
    console.error('Application failed to start:', err);

    const root = document.getElementById('app-root') ?? document.body;
    root.innerHTML = `
      <div style="display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;">
        <div style="text-align:center;max-width:480px;padding:2rem;">
          <h1 style="color:#d32f2f;">Application Error</h1>
          <p>The application failed to load. Please refresh the page or contact support if the problem persists.</p>
        </div>
      </div>
    `;
  });
