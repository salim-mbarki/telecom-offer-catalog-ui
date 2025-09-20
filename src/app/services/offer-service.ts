import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Offer } from '../models/offer';

@Injectable({ providedIn: 'root' })
export class OfferService {
  private apiUrl = 'http://localhost:8080/api/offers'; // later replace with deployed URL

  constructor(private http: HttpClient) {}

  getOffers(): Observable<Offer[]> { return this.http.get<Offer[]>(this.apiUrl); }
  getOffer(id: number): Observable<Offer> { return this.http.get<Offer>(`${this.apiUrl}/${id}`); }
  addOffer(offer: Offer): Observable<Offer> { return this.http.post<Offer>(this.apiUrl, offer); }
  updateOffer(id: number, offer: Offer): Observable<Offer> {
    return this.http.put<Offer>(`${this.apiUrl}/${id}`, offer);
  }
  deleteOffer(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
