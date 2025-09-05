import { Component,Input } from '@angular/core';
import { CardRadioComponent } from "../cards/card-radio/card-radio.component";

@Component({
  selector: 'app-grid-radios',
  imports: [CardRadioComponent],
  templateUrl: './grid-radios.component.html',
  styleUrl: './grid-radios.component.css'
})
export class GridRadiosComponent {

  @Input() radios: any[] = [];
  

}
