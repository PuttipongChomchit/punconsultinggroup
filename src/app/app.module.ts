import { NgModule } from '@angular/core';
import { NgOptimizedImage } from '@angular/common'
import { BrowserModule } from '@angular/platform-browser';

import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { RouterModule } from '@angular/router';

import { AppRoutingModule } from './app-routing.module';

//database
import { environment } from '../environments/environment';
import { AngularFireModule } from '@angular/fire/compat';
import { AngularFireDatabaseModule } from '@angular/fire/compat/database';
import { AngularFireStorageModule } from '@angular/fire/compat/storage';
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { AngularFireAuthModule } from '@angular/fire/compat/auth';

//th
import { AppComponent } from './app.component';
import { MainComponent } from './th/main/main.component';
import { NewsComponent } from './th/news/news.component';
import { ProjectsComponent } from './th/projects/projects.component';
import { AddProjectComponent } from './admin/add-project/add-project.component';
import { ContractComponent } from './th/contract/contract.component';
import { ProjectDetailComponent } from './th/project-detail/project-detail.component';
import { ViewProjectComponent } from './th/view-project/view-project.component';
import { MenuComponent } from './th/menu/menu.component';
import { FooterComponent } from './th/footer/footer.component';

//Admin
import { LoginAdminComponent } from './admin/login-admin/login-admin.component';
import { IndexAdminComponent } from './admin/index-admin/index-admin.component';
import { MenuAdminComponent } from './admin/menu-admin/menu-admin.component';
import { AdminProjectsComponent } from './admin/admin-projects/admin-projects.component';
import { ImageLoaderComponent } from './image-loader/image-loader.component';
import { SlideMainComponent } from './slide-main/slide-main.component';

//Login
import { LoginService } from './login.service';
import { GoogleMapComponent } from './google-map/google-map.component';

@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    NewsComponent,
    ProjectsComponent,
    AddProjectComponent,
    ContractComponent,
    ProjectDetailComponent,
    ViewProjectComponent,
    LoginAdminComponent,
    MenuComponent,
    FooterComponent,
    IndexAdminComponent,
    MenuAdminComponent,
    AdminProjectsComponent,
    ImageLoaderComponent,
    SlideMainComponent,
    GoogleMapComponent,
  ],
  imports: [
    NgOptimizedImage,

    AngularFireModule.initializeApp(environment.firebase),
    AngularFireDatabaseModule,
    AngularFireStorageModule,
    AppRoutingModule,
    AngularFirestoreModule,
    AngularFireAuthModule,

    FormsModule,
    BrowserModule,
    HttpClientModule,
    AppRoutingModule,
    RouterModule.forRoot([
      { path: 'th/main', component: MainComponent },
      { path: 'th/project-detail', component: ProjectDetailComponent },
      { path: 'th/view-project', component: ViewProjectComponent },
      { path: 'th/contact', component: ContractComponent },
      { path: 'th/news', component: NewsComponent },

      { path: 'login-admin', component: LoginAdminComponent },
      { path: 'admin/addProject', component: AddProjectComponent, canActivate: [LoginService] },
      { path: 'admin/projects', component: AdminProjectsComponent, canActivate: [LoginService] },
      { path: 'index-admin', component: IndexAdminComponent, canActivate: [LoginService] },

      { path: '**', redirectTo: 'th/main', pathMatch: 'full' }
    ])
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
