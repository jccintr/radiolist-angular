import { Component, OnInit,OnDestroy,signal,effect } from '@angular/core';
import { SearchFieldComponent } from "./components/search-field/search-field.component";
import { GridRadiosComponent } from "./components/grid-radios/grid-radios.component";
import { RadiosService } from './services/radios.service';
import { Subscription } from 'rxjs';
import { FooterComponent } from "./components/footer/footer.component";
//import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [SearchFieldComponent, GridRadiosComponent, FooterComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit,OnDestroy {

  termoPesquisa = signal('');
  radios: any[] = [];
  filteredRadios: any[] = [];
  private subscription: Subscription = new Subscription();
  

  constructor(private radiosService: RadiosService) {
    effect(() => {
      const termo = this.termoPesquisa().toLowerCase();
      this.filteredRadios = this.radios.filter((radio) =>
        radio.name.toLowerCase().includes(termo)
      );
      console.log('Rádios filtradas:', this.filteredRadios);
    });
  }

  ngOnInit(): void {
    
    this.subscription = this.radiosService.getRadios().subscribe({
      next: (response) => {
        this.radios = response;
        this.filteredRadios = response;
        console.log('Rádios carregadas:', this.radios);
      },
      error: (error) => {
        console.error('Erro ao carregar rádios:', error);
      },
    });
    
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  /*
  setSearchText(text:string) {
     // this.termoPesquisa.set(text);
  }*/
}
