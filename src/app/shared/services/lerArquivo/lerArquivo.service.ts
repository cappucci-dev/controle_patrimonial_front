import { environment } from './../../environments/environment';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, catchError, Observable, throwError} from 'rxjs';
import {EquipeModel} from "../../models/equipesModel/equipeModel";

@Injectable({
  providedIn: "root"
})

export class LerArquivoService {

  constructor(private http: HttpClient) {}

  urlApi:string = environment.api;

  postArquivo(dados: any): Observable<any> {
    var url = `${this.urlApi}/LerPlanilha/upload-excel`;
    const headers = new HttpHeaders().set('Content-Type', 'application/json');
    return this.http.post<any>(url, dados, {headers: headers}).pipe(
      catchError((error) => {
        return throwError(error);
      })
    );
  }

}
