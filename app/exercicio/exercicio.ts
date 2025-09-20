import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';


export interface Noticia {
  titulo: string;
  autor: string;
  data: string;
  conteudo: string;
  curtidas: number;
  like: boolean;
  comentarios: string;
}

@Component({
  selector: 'app-exercicio',
  imports: [FormsModule],
  templateUrl: './exercicio.html',
  styleUrl: './exercicio.css'
})

export class Exercicio {

  noticias: Noticia[] = [
    {
      titulo: 'NASA Contratará mais brasileiros em 2026',
      autor: 'João Silva',
      data: '2025-09-19',
      conteudo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      curtidas: 0,
      like: false,
      comentarios: ''
    },
    {
      titulo: 'Death Stranding 2 ganha o prêmio Game of the Year',
      autor: 'Hideo Kojima',
      data: '2025-09-18',
      conteudo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      curtidas: 0,
      like: false,
      comentarios: ''
    },
    {
      titulo: 'Empresa chinesa cria tecnologia 10G',
      autor: 'Jailson Mendes',
      data: '2025-09-17',
      conteudo: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.',
      curtidas: 0,
      like: false,
      comentarios: ''
    }
  ];

  incrementar($index: number) {
    this.noticias[$index].curtidas++;
  }

  comentarios: string[] = [];
  adicionarItem(index: number) {
    const comentario = this.noticias[index].comentarios.trim();
    if (comentario) {
      this.comentarios.push(comentario);
      this.noticias[index].comentarios = '';
    }
  }

}
