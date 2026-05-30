import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})

export class Demo {

  constructor(
    private http: HttpClient
  ) { }

  searchMedicine(name: string) {

    return this.http.get(
      `http://127.0.0.1:5000/medicine?name=[${name}]`
    );

  }

}