import { EventEmitter } from "@angular/core";

export interface FormularioBase<T = any>
 {
  modelo?: T;
  posteoFormulario: EventEmitter<T>;
}