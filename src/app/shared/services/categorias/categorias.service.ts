import { environment } from './../../environments/environment';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import {BehaviorSubject, catchError, Observable, of} from 'rxjs';
import {CategoriasModel} from "../../models/equipamentosModel/categoriasModel";

@Injectable({
  providedIn: "root"
})

export class CategoriaService {

constructor(private http: HttpClient) {}

urlApi:string = environment.api;

getCategorias():Observable<CategoriasModel[]> {
    var url = `${this.urlApi}/Categoria`;

    const headers = new HttpHeaders().set('Content-Type', 'application/json');

        return this.http.get<CategoriasModel[]>(url , {headers : headers}).pipe(catchError(error=> {
          alert(`Não foi possível carregar as categorias: ${error.message}`);
          return of();
        }))

}

postCategoria(categoria:CategoriasModel) {
  try {
    var url = `${this.urlApi}/Categoria`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.post(url , categoria, {headers : headers}).pipe(catchError(error => {
      alert(`${error.message}`)
      return of();
    }))

  } catch (e) {
    throw e
  }
}

deleteCategoria(id: any) {
  try {
    var url = `${this.urlApi}/Categoria/${id}`;

    var headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${environment.token}`,
    });

    return this.http.delete(url, {headers : headers})

  } catch (e) {
    throw e
  }
}

}
