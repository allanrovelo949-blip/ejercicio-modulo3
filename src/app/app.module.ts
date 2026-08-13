import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule, Routes } from '@angular/router';

import { AppComponent } from './app.component';
import { LoginComponent } from './components/login.component';
import { PanelComponent } from './components/panel.component';
import { AuthGuard } from './guards/auth.guard';
import { APP_CONFIG, LoggerBase, LoggerConcreto, LoggerExistente } from './services/inyeccion';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'panel', component: PanelComponent, canActivate: [AuthGuard] }
];

@NgModule({
  declarations: [
    AppComponent,
    LoginComponent,
    PanelComponent
  ],
  imports: [
    BrowserModule,
    HttpClientModule,
    RouterModule.forRoot(routes)
  ],
  providers: [
    { provide: APP_CONFIG, useValue: 'PROD_URL_API_V1' },
    { provide: LoggerBase, useClass: LoggerConcreto },
    { provide: LoggerConcreto, useExisting: LoggerExistente }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
