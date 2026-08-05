import { inject, Injectable } from '@angular/core';
import {
  CredencialesUsuarioDTO,
  RespuestaAutenticacionDTO,
  UsuarioDTO
} from './seguridad';

import {
  HttpClient,
  HttpResponse
} from '@angular/common/http';

import { environment } from '../../environments/environment';
import { BehaviorSubject, Observable, tap } from 'rxjs';

import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';
import { PaginacionDTO } from '../compartidos/modelos/PaginacionDTO';

@Injectable({
  providedIn: 'root',
})
export class SeguridadService {

  private http = inject(HttpClient);
  private urlBase = environment.URL + "/usuarios";

  private readonly llaveToken = 'token';
  private readonly llaveExpiracion = "token-expiracion";

  // Estado reactivo de login para configurar botones de hacer admin.
  private logueadoSubject = new BehaviorSubject<boolean>(false);
  public logueado$ = this.logueadoSubject.asObservable();

  constructor() {
    //  sincroniza estado inicial real
    this.logueadoSubject.next(this.tieneToken());
  }

  public obtenerUsuariosPaginado(
    paginacion: PaginacionDTO
  ): Observable<HttpResponse<UsuarioDTO[]>> {

    const queryParams = construirQueryParams(paginacion);

    return this.http.get<UsuarioDTO[]>(
      `${this.urlBase}/ListadoUsuarios`,
      { params: queryParams, observe: 'response' }
    );
  }

  HacerAdmin(email: UsuarioDTO): Observable<any> {
    return this.http.post<any>(`${this.urlBase}/HacerAdmin`, { email });
  }

  RemoverAdmin(email: UsuarioDTO): Observable<any> {
    return this.http.post<any>(`${this.urlBase}/RemoverAdmin`, { email });
  }

  obtenerToken(): string | null {
    return localStorage.getItem(this.llaveToken);
  }

  tieneToken(): boolean {
    const token = localStorage.getItem(this.llaveToken);
    return !!token && token.trim() !== "";
  }


  estaLogueado(): boolean {

    const token = localStorage.getItem(this.llaveToken);

    if (!token) {
      return false;
    }

    const expiracion = localStorage.getItem(this.llaveExpiracion);

    if (!expiracion) {
      return false;
    }

    const expiracionFecha = new Date(expiracion);

    if (expiracionFecha <= new Date()) {
      this.logout();
      return false;
    }

    return true;
  }

  logout(): void 
  {
    localStorage.removeItem(this.llaveToken);
    localStorage.removeItem(this.llaveExpiracion);

    this.logueadoSubject.next(false);
  }


  registrar(credenciales: CredencialesUsuarioDTO): Observable<RespuestaAutenticacionDTO> {
    return this.http.post<RespuestaAutenticacionDTO>(
      `${this.urlBase}/registrar`,
      credenciales
    ).pipe(
      tap(res => this.guardarToken(res))
    );
  }

  login(usuario: CredencialesUsuarioDTO): Observable<RespuestaAutenticacionDTO> {
    return this.http.post<RespuestaAutenticacionDTO>(
      `${this.urlBase}/login`,
      usuario
    ).pipe(
      tap(res => this.guardarToken(res))
    );
  }

  guardarToken(respuesta: RespuestaAutenticacionDTO): void {

    localStorage.setItem(this.llaveToken, respuesta.token);
    localStorage.setItem(this.llaveExpiracion, respuesta.expiracion.toString());

    this.logueadoSubject.next(true);
  }


  obtenerCampoJWT(campo: string): string {

    const token = localStorage.getItem(this.llaveToken);

    if (!token)
          return '';

    //Convertimos la parte del token que contiene la información en un objeto JSON
   //Viene con datos codificados en base64, por lo que primero decodificamos y luego parseamos a JSON

    const dataToken = JSON.parse(atob(token.split('.')[1]));

    return dataToken[campo];
  }

  obtenerRol(): string {

    const rol = this.obtenerCampoJWT(
      "http://schemas.microsoft.com/ws/2008/06/identity/claims/role"
    );

    return rol === "admin" ? "admin" : "";
  }
}