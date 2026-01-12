import {CanActivate, CanActivateFn, Router} from '@angular/router';
import {inject, Injectable} from "@angular/core";
import {AuthService} from "../services/auth.service";

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  console.log('AuthGuard chamado!');

  if(!authService.isAuthenticated()) {
    console.log('Usuário não autenticado, redirecionando para /auth/login');
    router.navigate(['/auth/login'])
    return false;
  } else {
    console.log('Usuário autenticado, permitindo acesso.');
    return true;
  }
}
