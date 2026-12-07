import { provideHttpClient } from "@angular/common/http";
import { TestBed } from "@angular/core/testing";
import{ HttpTestingController, provideHttpClientTesting} from "@angular/common/http/testing";
import { GenerosService } from '../generos/generos.service';
import { firstValueFrom } from "rxjs";


describe ('Generos Service' , () => {
    beforeEach(() => {
        TestBed.configureTestingModule({
            providers:[provideHttpClient(), provideHttpClientTesting()]
        });
    });


    it ("Crea el servicio correctamente.", () => {
        const generosService = TestBed.inject(GenerosService);
        expect(generosService).toBeTruthy();
    });
    
    it("Ejecuta una petición Get para Obtener todos los generos",()=>
    {    
       //Preparación
       const httpTesting = TestBed.inject(HttpTestingController);
       const generosService = TestBed.inject(GenerosService);
       const obtenerTodos$ = generosService.obtenerTodos();

       //Prueba
       firstValueFrom(obtenerTodos$);

       //Verificación.
       const peticion = httpTesting.expectOne(req=> req.url.endsWith('/api/generos/todos'),
       'Obtiene todos los generos');

       expect(peticion.request.method).toBe('GET');
    
    });

    it('Debe obtener 2 Géneros y comprobar los nombres recibidos', () => {

      //Preparación
      const httpTesting = TestBed.inject(HttpTestingController);
      const servicio = TestBed.inject(GenerosService);

      //Prueba
      servicio.obtenerTodos().subscribe(respuesta => {

      expect(respuesta.length).toBe(2);

      expect(respuesta[0].nombre).toBe('Acción');

      expect(respuesta[1].nombre).toBe('Terror');

      expect(respuesta.length).toBe(2);

    });

    //Verificación.
    const peticion = httpTesting.expectOne(req => req.url.endsWith('/api/generos/todos'));

    //Inserta los generos de respuesta en la petición simulada. Esto hace que se ejecute el subscribe y
    //se pueda verificar la respuesta.
    peticion.flush([
        { id: 1, nombre: 'Acción' },
        { id: 2, nombre: 'Terror' }
       ]);

   });

   it('Debe obtener 3 Géneros de manera asíncrona y comprobar el primer nombre recibido.', async () => {

       //Preparación
       const httpTesting = TestBed.inject(HttpTestingController);
       const servicio = TestBed.inject(GenerosService);

       //Prueba
       const promesa = firstValueFrom(servicio.obtenerTodos());

       //Verificación.
       const peticion = httpTesting.expectOne(req => req.url.endsWith('/api/generos/todos'));

       peticion.flush
        ([
          { id: 1, nombre: 'Acción' },
          { id: 2, nombre: 'Terror' },
          { id: 3, nombre: 'Comedia' } 
        ]);

     const respuesta = await promesa;

     expect(respuesta.length).toBe(3);
     expect(respuesta[0].nombre).toBe('Acción');

    });

});