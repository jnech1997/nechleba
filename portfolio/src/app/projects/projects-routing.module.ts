import { NgModule } from "@angular/core";
import { RouterModule, Routes } from "@angular/router";
import { LoginComponent } from "./login/login.component";
import { PokemonTeamBuilderComponent } from "./pokemon/pokemon-team-builder.component";
import { ProfileComponent } from "./profile/profile.component";
import { SandboxComponent } from "./sandbox/sandbox.component";
import { ProjectsComponent } from "./projects.component";
import { MandelbrotComponent } from "./mandelbrot/mandelbrot.component";
import { PokemonTeamListComponent } from "./pokemon/pokemon-team-list/pokemon-team-list.component";
import { AuthGuard } from "../services/auth.guard";

const routes: Routes = [
  {
    path: "",
    component: ProjectsComponent,
    data: { breadcrumb: "MENU.PROJECTS" },
    children: [
      {
        path: "mandelbrot",
        component: MandelbrotComponent,
        data: { breadcrumb: "BREADCRUMB.MANDELBROT" },
      },
      {
        path: "sandbox",
        component: SandboxComponent,
        data: { breadcrumb: "BREADCRUMB.SANDBOX" },
        children: [
          {
            path: "pokemonteam",
            component: PokemonTeamListComponent,
            canActivate: [AuthGuard],
            data: {
              breadcrumb: "BREADCRUMB.POKEMON_TEAMS",
            },
          },
          {
            path: "pokemonteam/new",
            component: PokemonTeamBuilderComponent,
            data: {
              breadcrumb: "BREADCRUMB.POKEMON_BUILDER",
            },
          },
          {
            path: "pokemonteam/:id/edit",
            component: PokemonTeamBuilderComponent,
            canActivate: [AuthGuard],
            data: {
              breadcrumb: "BREADCRUMB.POKEMON_BUILDER",
            },
          },
          {
            path: "signup",
            component: LoginComponent,
            data: { signup: true, breadcrumb: "LOGIN.SIGN_UP" },
          },
          {
            path: "login",
            component: LoginComponent,
            data: { signup: false, breadcrumb: "LOGIN.LOGIN" },
          },
          {
            path: "profile",
            component: ProfileComponent,
            canActivate: [AuthGuard],
            data: { breadcrumb: "PROFILE.HEADER_PROFILE" },
          },
        ],
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ProjectsRoutingModule {}
