import {ChangeDetectionStrategy, ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {Offer} from '../../models/offer';
import {OfferService} from '../../services/offer-service';
import {CurrencyPipe} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-offer-list',
  imports: [
    CurrencyPipe,
    RouterLink
  ],
  templateUrl: './offer-list.html',
  styleUrls: ['./offer-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class OfferList implements OnInit {
  offers: Offer[] = [];
  constructor(private offerService: OfferService, private cdr: ChangeDetectorRef) {}
  ngOnInit() {
    this.offerService.getOffers().subscribe(data => {
      this.offers = [...data]
      this.cdr.markForCheck();
    });
  }
}
