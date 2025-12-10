import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Contract, Customer } from '../types/api.types';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
   private baseUrl = 'http://localhost:3000/api';

   constructor(private http: HttpClient) {}

   getContracts() {
     return this.http.get<Contract[]>(`${this.baseUrl}/contracts`);
   }

   getCustomers() {
     return this.http.get<Customer[]>(`${this.baseUrl}/customers`);
   }
  
}
