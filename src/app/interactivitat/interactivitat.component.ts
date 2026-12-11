import { Component } from '@angular/core';
import { FormulariComponent } from '../formulari/formulari.component';
import { CardsComponent } from '../cards/cards.component';


@Component({
  imports: [FormulariComponent, CardsComponent],
  selector: 'app-interactivitat',
  //styleUrl: './inici.component.css',
  templateUrl: './interactivitat.component.html',
})
export class InteractivitatComponent {}
