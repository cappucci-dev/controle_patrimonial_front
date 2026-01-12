import { environment } from './../../environments/environment';
import { HttpClient, HttpErrorResponse, HttpHeaders } from "@angular/common/http";
import { Injectable } from "@angular/core";
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: "root"
})

export class DashboardService {

  constructor(private http: HttpClient) {}

  urlApi:string = environment.api;

  getGraficoQuantidades() {
    try {
      var url = `${this.urlApi}/Dashboard`;

      const headers = new HttpHeaders().set('Content-Type', 'application/json');

      return this.http.get(url , {headers : headers})

    } catch (e) {
      throw e
    }
  }



}
