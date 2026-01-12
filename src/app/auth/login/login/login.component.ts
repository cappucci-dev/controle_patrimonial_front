import { Component } from '@angular/core';
import {AuthService} from "../../../core/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
username: string = '';
password: string = '';

constructor(private authService: AuthService, private router: Router) {}

async login(){
  let retorno = await this.authService.login(this.username, this.password);
  if(retorno)
  {
    this.router.navigate(['/dashboard']);
  } else {
    alert("Nome de usuário ou senha inválidos")
  }
}

}
