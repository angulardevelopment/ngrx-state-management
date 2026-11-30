import { enableProdMode, importProvidersFrom, isDevMode } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';

import { environment } from './environments/environment';
import { AppComponent } from './app/app.component';
import { AppRoutingModule } from './app/app-routing.module';
import { counterReducer } from './app/basic/counter.reducer';
import { rootReducer } from './app/api-call/store/reducer';
import { RootEffects } from './app/api-call/store/effects';
import { favoriteReducer } from './app/product/reducer';
import { customerFeatureKey, reducer as customerReducer } from './app/customer/store/reducer/customer.reducer';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
  providers: [
    importProvidersFrom(AppRoutingModule),
    provideHttpClient(),
    provideAnimations(),
    provideStore({
      count: counterReducer,
      rootState: rootReducer,
      favorite: favoriteReducer,
      [customerFeatureKey]: customerReducer,
    }),
    provideEffects([RootEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
  ],
}).catch(err => console.error(err));

