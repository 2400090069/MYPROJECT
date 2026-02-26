
import 'zone.js';
import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app.component';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';


console.log('Starting Angular bootstrap...');
// window.alert('Starting Angular bootstrap...'); // Debugging

bootstrapApplication(AppComponent, {
  providers: [
    provideAnimations(),
    provideHttpClient()
  ]
}).then(() => {
  console.log('Angular application bootstrapped successfully!');
}).catch(err => {
  console.error('Bootstrap error:', err);
  document.body.innerHTML = `
    <div style="color: red; padding: 20px; font-family: monospace;">
      <h2>Bootstrap Error:</h2>
      <pre>${err.message}\n${err.stack}</pre>
    </div>
  `;
});
