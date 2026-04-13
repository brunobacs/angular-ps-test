import { Component, Input } from '@angular/core';
import { CardLabel } from './card-label/card-label';
import { CardPrice } from './card-price/card-price';

@Component({
  selector: 'app-card',
  imports: [CardLabel, CardPrice],
  templateUrl: './card.html',
  styleUrl: './card.css',
})
export class Card {
  @Input()
  gameCover:string=""

  @Input() gameLabel:string=""

  @Input()
  gameType:string=""

  @Input()
  gamePricing:string=""
}
