import {Injectable} from "@angular/core";
import {Subject} from "rxjs";

@Injectable({providedIn: 'root'})
export class ComunicacaoService {
  private eventSource = new Subject<any>();
  event$ = this.eventSource.asObservable();

  emitEvent(data:any) {
    this.eventSource.next(data);
  }
}
