import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';

@Component({
  selector: 'app-curso-list',
  templateUrl: './curso-list.component.html'
})
export class CursoListComponent {

  constructor(public cursoService: CursoService) {}

  cambiarEstado(index: number) {
    this.cursoService.cambiarEstado(index);
  }

  eliminarCurso(index: number) {
    this.cursoService.eliminarCurso(index);
  }
}