import { TestBed } from "@angular/core/testing";
import { MostrarErroresComponent } from "../mostrar-errores/mostrar-errores.component";


describe('MostrarErroresComponent', () => {
        beforeEach(async () => {
            await TestBed.configureTestingModule({
                 imports: [MostrarErroresComponent],
    }).compileComponents();
  });

it('Debe crear el componente correctamente.', () => 
 {
    const fixture = TestBed.createComponent(MostrarErroresComponent);
    const componente = fixture.componentInstance;
    expect(componente).toBeTruthy();
    

  });


  it('Debe mostrar el total de errores enviados al componente.', () => {

    const fixture = TestBed.createComponent(MostrarErroresComponent);

    const componente = fixture.componentInstance;
    componente.Errores =        
                [
                    {campo:'Nombre',errores:["Error en la longitud del nombre.","Error de componente"]},
                    {campo:'Fecha',errores:["Error en el formato de Fecha."]}
                ];

   fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelectorAll('li').length).toBe(3);

  });

});