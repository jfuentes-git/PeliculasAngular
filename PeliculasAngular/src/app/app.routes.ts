import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { IndiceCinesComponent } from './cines/indice-cines/indice-cines.component';
import { CrearCineComponent } from './cines/crear-cine/crear-cine.component';
import { IndiceActoresComponent } from './actores/indice-actores/indice-actores.component';
import { CrearActorComponent } from './actores/crear-actor/crear-actor.component';
import { IndiceGenerosComponent } from './generos/indice-generos/indice-generos.component';
import { CrearGenerosComponent } from './generos/crear-generos/crear-generos.component';
import { CrearPeliculaComponent } from './peliculas/crear-pelicula/crear-pelicula.component';
import { EditarGeneroComponent } from './generos/editar-genero/editar-genero.component';
import { EditarCineComponent } from './cines/editar-cine/editar-cine.component';
import { EditarPeliculaComponent } from './peliculas/editar-pelicula/editar-pelicula.component';
import { EditarActorComponent } from './actores/editar-actor/editar-actor.component';
import { FiltroPeliculasComponent } from './peliculas/filtro-peliculas/filtro-peliculas.component';
import { DetallePeliculaComponent } from './peliculas/detalle-pelicula/detalle-pelicula.component';
import { esAdminGuard } from './compartidos/guards/es-admin-guard';
import { LoginComponent } from './seguridad/login/login.component';
import { RegistroComponent } from './seguridad/registro/registro.component';
import { IndiceUsuariosComponent } from './seguridad/indice-usuarios/indice-usuarios.component';

export const routes: Routes = 
[
    {path: '', component:LandingPageComponent},
     
    {path: 'generos/indice-generos', component:IndiceGenerosComponent, canActivate: [esAdminGuard]},
    {path: 'generos/crear-generos', component: CrearGenerosComponent,canActivate: [esAdminGuard]},
    {path: 'generos/editar/:id', component: EditarGeneroComponent,canActivate: [esAdminGuard]},

    {path: 'actores/indice-actores', component:IndiceActoresComponent,canActivate: [esAdminGuard]},
    {path: 'actores/crear-actor', component: CrearActorComponent,canActivate: [esAdminGuard]},
    {path: 'actores/editar/:id', component: EditarActorComponent,canActivate: [esAdminGuard]},

    {path: 'cines/indice-cines', component:IndiceCinesComponent,canActivate: [esAdminGuard]},
    {path: 'cines/crear-cine', component: CrearCineComponent,canActivate: [esAdminGuard]},
    {path: 'cines/editar/:id', component: EditarCineComponent,canActivate: [esAdminGuard]},

    {path: 'peliculas/crear-pelicula', component: CrearPeliculaComponent,canActivate: [esAdminGuard]},
    {path: 'peliculas/editar/:id', component: EditarPeliculaComponent,canActivate: [esAdminGuard]},

    {path: 'peliculas/filtrar', component: FiltroPeliculasComponent},
    {path: 'pelicula/detalle/:id',  component:DetallePeliculaComponent},

    {path: 'login',  component:LoginComponent},
    {path: 'registrar',  component:RegistroComponent},

    {path: 'usuarios',  component:IndiceUsuariosComponent,canActivate: [esAdminGuard]},

    {path: '**', redirectTo: ''},

];
