import { Component, Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search-field',
  imports: [CommonModule,FormsModule],
  templateUrl: './search-field.component.html',
  styleUrl: './search-field.component.css'
})
export class SearchFieldComponent {

  @Output() setSearchText = new EventEmitter<string>();


   onChangeInput(event: Event){

      this.setSearchText.emit((event.target as HTMLInputElement).value);

  }


}
