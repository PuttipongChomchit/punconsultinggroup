import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/login.service';
import { Login } from 'src/app/model/login';

@Component({
  selector: 'app-login-admin',
  templateUrl: './login-admin.component.html',
  styleUrls: ['./login-admin.component.css']
})
export class LoginAdminComponent implements OnInit {
  file: Login = new Login();
  logined = '/login/file_login';

  elementRef: ElementRef;
  list: any[] | undefined;
  constructor(private router: Router, @Inject(ElementRef) elementRef: ElementRef, private em: LoginService) {
    this.elementRef = elementRef;
  }

  ngOnInit(): void {
  }

  login() {
    this.em.SignIn(this.file.username, this.file.password).finally(() => {
      this.router.navigate(['index-admin']);
    });

  }

  cute(item: string) {
    let txt = item.replace(/-/g, '');
    return txt;
  }
}
