// Modelo que define la estructura de un curso
export interface Curso {
  nombre: string;
  duracion: number;
  nivel: string;
  estado: boolean; // true = Activo, false = Inactivo
}