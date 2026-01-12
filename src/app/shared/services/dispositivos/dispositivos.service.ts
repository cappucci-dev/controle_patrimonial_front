import { environment } from './../../environments/environment';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, catchError, Observable, of, throwError} from 'rxjs';
import {EquipamentosModel} from "../../models/equipamentosModel/equipamentosModel";
import {StatusModel} from "../../models/equipamentosModel/statusModel";

@Injectable({
  providedIn: "root"
})

export class DispositivoService {

constructor(private http: HttpClient) {}

urlApi:string = environment.api;

getDispositivos():Observable<EquipamentosModel[]> {
    var url = `${this.urlApi}/Dispositivo`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

        return this.http.get<EquipamentosModel[]>(url , {headers : headers}).pipe(catchError(error => {
          alert(`Erro ao buscar dispositivos: ${error.message}`)
          return of();
        })
        )
}

getDispositivo(id: any):Observable<EquipamentosModel> {
  try {
    var url = `${this.urlApi}/Dispositivo/${id}`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.get<EquipamentosModel>(url , {headers : headers}).pipe(catchError(error => {
        alert(`Erro ao buscar dispositivos: ${error.message}`)
        return of();
      })
    )

  } catch (e) {
    throw e
  }
}

  VerifyRegister(matricula: string) {
    try {
      var url = `${this.urlApi}/Dispositivo/verificarMatricula?matricula=${matricula}`;

      var headers = new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${environment.token}`,
      });

      return this.http.get(url , {headers : headers})

    } catch (e) {
      throw e
    }
  }

postDispositivo(dispositivo:any) {
  try {
    var url = `${this.urlApi}/Dispositivo`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.post(url , dispositivo, {headers : headers}).pipe(
      catchError(err => {
        return throwError(() => err);
      })
    )

  } catch (e) {
    throw e
  }
}

putDispositivo(dispositivo:any, id: any) {
  try {
    var url = `${this.urlApi}/Dispositivo/${id}`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.put(url , dispositivo, {headers : headers})

  } catch (e) {
    throw e
  }
}

deleteDispositivo(id: any) {
  try {
    var url = `${this.urlApi}/Dispositivo/${id}`;

    const headers = new HttpHeaders().set('Content-Type', 'application/json');

    return this.http.delete(url, {headers : headers}).pipe(
      catchError(err => {
        console.log(err);
        return throwError(() => err);
      })
    )

  } catch (e) {
    throw e
  }
}

  getStatus():Observable<StatusModel[]> {
    var url = `${this.urlApi}/Dispositivo/Status`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.get<StatusModel[]>(url , {headers : headers}).pipe(catchError(error => {
        alert(`Erro ao buscar lista de status: ${error.message}`)
        return of();
      })
    )
  }

}
