import { environment } from './../../environments/environment';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, catchError, Observable, of, throwError} from 'rxjs';
import {EquipeModel} from "../../models/equipesModel/equipeModel";

@Injectable({
  providedIn: "root"
})

export class EquipeService {

constructor(private http: HttpClient) {}

urlApi:string = environment.api;

getEquipes():Observable<EquipeModel[]> {
    var url = `${this.urlApi}/Equipe`;

    const headers = new HttpHeaders().set('Content-Type', 'application/json');

    return this.http.get<EquipeModel[]>(url , {headers : headers}).pipe(
      catchError((error => {
        alert(`Erro ao buscar equipes: ${error.message}`);
        return of([]);
      })
    ));
}


getEquipe(id: any):Observable<EquipeModel> {
    var url = `${this.urlApi}/Equipe/${id}`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

        return this.http.get<EquipeModel>(url , {headers : headers}).pipe(
          catchError(error =>{
            alert(`Erro ao buscar equipe: ${error}`);
            return of();
          })
        )
}

postEquipe(equipe:EquipeModel):Observable<EquipeModel> {
    var url = `${this.urlApi}/Equipe`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.post<EquipeModel>(url , equipe, {headers : headers}).pipe(
      catchError((error) => {
        alert(`Erro ao salvar equipe: ${error}`)
        return throwError(() => error);
      })
    )
}

putEquipe(equipe:EquipeModel, id: number):Observable<EquipeModel> {
    var url = `${this.urlApi}/Equipe/${id}`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.put<EquipeModel>(url , equipe, {headers : headers}).pipe(
      catchError((error) => {
        return throwError(() => error);
      })
    )
}

deleteEquipe(id: number):Observable<EquipeModel> {
    var url = `${this.urlApi}/Equipe/${id}`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.delete<EquipeModel>(url, {headers : headers}).pipe(
      catchError((error) => {
        return throwError(() => error);
      })
    )
}

}
