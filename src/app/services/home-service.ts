import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environments';

@Injectable({
  providedIn: 'root'
})
export class HomeService {
  private http = inject(HttpClient);

 public getHomeImage(): Observable<any> {
    return this.http.get(`${environment.apiUrl}/home/image`);
  }

}
