import { Component,Input } from '@angular/core';

@Component({
  selector: 'app-card-radio',
  imports: [],
  templateUrl: './card-radio.component.html',
  styleUrl: './card-radio.component.css'
})
export class CardRadioComponent {

  @Input() radio: any|null = null;
}
