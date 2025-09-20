import {Component, OnInit, inject, ChangeDetectionStrategy, ChangeDetectorRef} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Offer } from '../../models/offer';
import { OfferService } from '../../services/offer-service';
import {CurrencyPipe} from '@angular/common';
import {RouterLink} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-admin-dashboard',
  imports: [FormsModule, CurrencyPipe, RouterLink],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AdminDashboard implements OnInit {

  offers: Offer[] = [];
  selected: Offer = this.emptyOffer();

  constructor(private offerService: OfferService, private cdr: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.loadOffers();
    this.cdr.markForCheck();
  }

  private emptyOffer(): Offer {
    // @ts-ignore
    return { offerId: null, offerName: '', offerPrice: null, offerDetails: '', offerValidityDays: null };
  }

  loadOffers(): void {
    this.offerService.getOffers().subscribe(data => {
      this.offers = [...data];
      this.cdr.markForCheck();
    });
  }

  edit(offer: Offer): void {
    this.selected = { ...offer };
  }

  save(): void {
    if (this.selected.offerId) {
      this.offerService.updateOffer(this.selected.offerId, this.selected).subscribe(() => {
        this.loadOffers();
        this.selected = this.emptyOffer();
      });
    } else {
      this.offerService.addOffer(this.selected).subscribe(() => {
        this.loadOffers();
        this.selected = this.emptyOffer();
      });
    }
  }

  remove(id: number | undefined): void {
    if (!id) return;
    this.offerService.deleteOffer(id).subscribe(() => this.loadOffers());
  }

  cancel(): void {
    this.selected = this.emptyOffer();
  }
}
