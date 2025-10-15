import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RecipesComponent } from './components/recipes/recipes.component';
import { RecipeDetailComponent } from './components/recipe-detail/recipe-detail.component';

const routes: Routes = [
  { path: '', redirectTo: '/breakfast/all', pathMatch: 'full' },
  { path: 'breakfast/:difficulty', component: RecipesComponent },
  { path: 'lunch/:difficulty', component: RecipesComponent },
  { path: 'dinner/:difficulty', component: RecipesComponent },
  { path: 'recipe/:id', component: RecipeDetailComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }