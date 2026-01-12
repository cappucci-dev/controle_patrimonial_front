import { environment } from './../../environments/environment';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, catchError, Observable, of, throwError} from 'rxjs';
import {UsuarioModel} from "../../models/usuariosModel/UsuarioModel";

@Injectable({
  providedIn: "root"
})

export class UsuarioService {

constructor(private http: HttpClient) {}

urlApi:string = environment.api;

getUsuarios(): Observable<UsuarioModel[]> {
    var url = `${this.urlApi}/Usuario`;

    const headers = new HttpHeaders().set('Content-Type', 'application/json');

        return this.http.get<UsuarioModel[]>(url , {headers : headers}).pipe(
          catchError(error=> {
            alert(`Erro ao buscar usuario: ${error.message}`)
            return of();
          })
        )
}

getUsuario(id: any):Observable<UsuarioModel> {
    var url = `${this.urlApi}/Usuario/${id}`;

    var headers = new HttpHeaders()
        headers.append('Content-Type', 'application/json');

        return this.http.get<UsuarioModel>(url , {headers : headers}).pipe(
          catchError(error=> {
            alert(`Erro ao buscar usuario: ${error.message}`)
            return of();
          })
        )


}

postUsuario(usuario:any) {
  try {
    var url = `${this.urlApi}/Usuario`;

    return this.http.post(url , usuario).pipe(
      catchError(err => {
        return throwError(() => err);
      })
    )

  } catch (e) {
    throw e
  }
}

putUsuario(usuario:any, id: any) {
  try {
    var url = `${this.urlApi}/Usuario/${id}`;

    return this.http.put(url , usuario)

  } catch (e) {
    throw e
  }
}

deleteUsuario(id: any) {
  try {
    var url = `${this.urlApi}/Usuario/${id}`;

    return this.http.delete(url, id)

  } catch (e) {
    throw e
  }
}

}
