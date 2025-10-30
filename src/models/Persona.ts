import type { Direccion } from "./Direccion";

export class Persona {
    rut: string = '';
    nombre: string = '';
    apellido: string = '';
    fechaNacimiento: any = '';
    direccion?: Direccion;

}