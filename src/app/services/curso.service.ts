import { Injectable } from '@angular/core';
import { Curso } from '../models/curso';

@Injectable({
  providedIn: 'root'
})
export class CursoService {

  // Fuente central de información
  private cursos: Curso[] = [];

  constructor() {}

  // Obtener todos los cursos
  getCursos(): Curso[] {
    return this.cursos;
  }

  // Agregar curso
  agregarCurso(curso: Curso): void {
    console.log("Curso agregado:", curso); // DEBUG
    this.cursos.push(curso);
  }

  // Cambiar estado
  cambiarEstado(index: number): void {
    this.cursos[index].estado = !this.cursos[index].estado;
  }

  // Eliminar curso
  eliminarCurso(index: number): void {
    this.cursos.splice(index, 1);
  }
}