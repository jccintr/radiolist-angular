import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class RadiosService {

  private readonly BASE_API = 'https://radios-api-production.up.railway.app';

constructor(private http: HttpClient) {

}

getRadios(): Observable<any> {

    return this.http.get(`${this.BASE_API}/radios/all`, {
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    });
    
  }
  
}
