import { Component, signal } from '@angular/core';
import { DadesComponent } from '../dades/dades.component';

@Component({
  selector: 'app-formulari',
  standalone: true,
  imports: [DadesComponent],
  templateUrl: './formulari.component.html',
  //styleUrl: './formulari.component.css'
})
export class FormulariComponent {

  nomPokemon = signal('');
  tipusPokemon = signal('');
  hpPokemon = signal(0);

  mostrarPokemon(pokemon: {nom: string, tipus: string, hp: number}) {
    alert(
      'Nom: ' + pokemon.nom +
      '\nTipus: ' + pokemon.tipus +
      '\nHP: ' + pokemon.hp
    );
  }
}