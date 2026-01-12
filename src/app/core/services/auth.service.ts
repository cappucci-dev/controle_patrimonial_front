import {Injectable} from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {environment} from "../../shared/environments/environment";
import {firstValueFrom} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor(private http: HttpClient) {
  }

  urlApi: string = environment.api;

  async login(username: string, password: string): Promise<boolean> {
    const toPost = {Username: username, Password: password};
    const url = `${this.urlApi}/auth/login`;
    const headers = new HttpHeaders({'Content-Type': 'application/json'});

    try {
      const response = await firstValueFrom(this.http.post<any>(url, toPost, {headers: headers}));

      const token = response.token;
      environment.token = token;
      localStorage.setItem('token', token);
      return true;
    } catch(e) {
      console.error('Erro no login:', e);
      return false;
    }
  }

  logout()
    :
    void {
    localStorage.removeItem('token');
  }

  isAuthenticated()
    :
    boolean {
    const token = localStorage.getItem('token');
    return !!token; // Retorna true se o token existir, false caso contrário
  }
}
