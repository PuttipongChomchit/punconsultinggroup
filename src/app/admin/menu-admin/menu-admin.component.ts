import { Component, OnInit } from '@angular/core';
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/login.service';

@Component({
  selector: 'app-menu-admin',
  templateUrl: './menu-admin.component.html',
  styleUrls: ['./menu-admin.component.css']
})
export class MenuAdminComponent implements OnInit {

  logined = '/login/file_login';
  user: any | undefined;
  constructor(private router: Router, private em: LoginService, private auth: AngularFireAuth) {

  }

  ngOnInit(): void {
    this.auth.user.subscribe(userInfo => {
      this.user = userInfo?.uid;
    })
  }

  logout() {
    this.em.logout();
    this.router.navigate(['/']);
  }

}
