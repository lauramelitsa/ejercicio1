import { Component } from '@angular/core';
import { CursoService } from '../../services/curso.service';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-curso-form',
  templateUrl: './curso-form.component.html'
})
export class CursoFormComponent {

  nuevoCurso: Curso = {
    nombre: '',
    duracion: 0,
    nivel: 'Básico',
    estado: true
  };

  constructor(private cursoService: CursoService) {}

  registrarCurso() {
    if (this.nuevoCurso.nombre.trim() === '') {
      return;
    }

    this.cursoService.agregarCurso({ ...this.nuevoCurso });

    // Reset formulario
    this.nuevoCurso = {
      nombre: '',
      duracion: 0,
      nivel: 'Básico',
      estado: true
    };
  }
}
