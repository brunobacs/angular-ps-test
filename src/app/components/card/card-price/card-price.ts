import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card-price',
  imports: [],
  templateUrl: './card-price.html',
  styleUrl: './card-price.css',
})
export class CardPrice {
  @Input()
  gameType:string="Digital PS4"

  @Input()
  gamePricing:string="399,90"
}
