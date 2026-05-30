import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Med {
// apiUrl = 'http://127.0.0.1:5000/medicine';

//   constructor(private http: HttpClient) { }

//   searchMedicine(name: string): Observable<any> {

//     return this.http.get(`${this.apiUrl}?name=${name}` );

//   }

  constructor(
    private http: HttpClient
  ) { }

  searchMedicine(name: string) {

    return this.http.get(
      `http://127.0.0.1:5000/medicine?name=[${name}]`
    );

  }

}