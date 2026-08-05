   import { TestBed } from "@angular/core/testing";
   import { IndiceEntidadComponent } from "../indice-entidad/indice-entidad.component";
   import { IServicioCRUD } from "../../interfaces/IServicioCRUD";
   import { of } from "rxjs";
   import { SERVICIO_CRUD_TOKEN } from "../../proveedores/proveedores";
   import { RouterModule } from "@angular/router";
   import { MatPaginatorModule } from "@angular/material/paginator";
   import { HttpHeaders, HttpResponse } from "@angular/common/http";
   import { SweetAlert2Module } from "@sweetalert2/ngx-sweetalert2";


   describe('IndiceEntidadComponent',()=>{


   let mockIServicioCRUD: jasmine.SpyObj<IServicioCRUD<object,object>>;

      
   beforeEach(async ()=>
   {

    mockIServicioCRUD 
               = jasmine.createSpyObj<IServicioCRUD<object,object>>('IServicioCRUD',['obtenerPaginado','borrar']);
   
      //Si mandamos simplemente of(), no ejecuta las instrucciones en la respuesta, de lo contrario,
      //--si las ejecuta. 

      //Entra a Next.
      mockIServicioCRUD.obtenerPaginado.and.returnValue(of(new HttpResponse<Object[]>({ body: [] })));
      
      mockIServicioCRUD.borrar.and.returnValue(of("ok"));

      await TestBed.configureTestingModule
      ({
         imports:[IndiceEntidadComponent,RouterModule.forRoot([]),MatPaginatorModule,SweetAlert2Module.forRoot()],
         providers: [{ provide: SERVICIO_CRUD_TOKEN, useValue: mockIServicioCRUD}]
      }).compileComponents();

   });


   it("Debe crear el componente correctamente" , ()=>{
      const fixture = TestBed.createComponent(IndiceEntidadComponent);
      const componente = fixture.componentInstance;
      expect(componente).toBeTruthy();

   });


   it("Debe colocar la pagina igual a 1 cuando borrar sea llamada" , () =>{
         
      const fixture = TestBed.createComponent(IndiceEntidadComponent);
      const componente = fixture.componentInstance;

      fixture.detectChanges();
   
      const id = 1;
      componente.Paginacion.Pagina = 10;

      componente.borrar(id);

      expect(componente.Paginacion.Pagina).toBe(1);

   });

      it("Debe de mostrar una tabla cuando existan registros cuando cargarRegistros sea llamada" , ()=>{
      const fixture = TestBed.createComponent(IndiceEntidadComponent);
      const componente = fixture.componentInstance;

      const respuesta = new HttpResponse<Object[]>(  
      {
          body:[{id:1,nombre:'Terror'},{id:2,nombre:'Acción'}],
          headers:new HttpHeaders({'cantidadTotalRegistros':'2'})
      });
    
      mockIServicioCRUD.obtenerPaginado.and.returnValue(of(respuesta));

      componente.cargarRegistros();

      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.querySelectorAll('table').length).toBe(1);

   });


   
      it("Debe de no mostrar una tabla cuando no existan registros cuando cargarRegistros sea llamada" , ()=>{
      const fixture = TestBed.createComponent(IndiceEntidadComponent);
      const componente = fixture.componentInstance;

      const respuesta = new HttpResponse<Object[]>(  
      {
          body:[],
          headers:new HttpHeaders({'cantidadTotalRegistros':'0'})
      });
    
      mockIServicioCRUD.obtenerPaginado.and.returnValue(of(respuesta));

      componente.cargarRegistros();

      fixture.detectChanges();

      const compiled = fixture.nativeElement as HTMLElement;
      expect(compiled.querySelectorAll('table').length).toBe(0);

   });

});


      