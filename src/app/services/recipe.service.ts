import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Recipe } from '../models/recipe.interface';

@Injectable({
  providedIn: 'root'
})
export class RecipeService {
  private apiUrl = 'https://dummyjson.com/recipes?limit=50';

  constructor(private http: HttpClient) {}

  getRecipes(): Observable<Recipe[]> {
    return this.http.get<{recipes: Recipe[]}>(this.apiUrl).pipe(
      map(response => response.recipes)
    );
  }

  getRecipeById(id: number): Observable<Recipe> {
    return this.http.get<Recipe>(`https://dummyjson.com/recipes/${id}`);
  }

  filterByCategory(recipes: Recipe[], category: string): Recipe[] {
    if (category === 'all') return recipes;
    return recipes.filter(recipe => 
      recipe.mealType?.some(meal => 
        meal.toLowerCase().includes(category.toLowerCase())
      )
    );
  }

  filterByDifficulty(recipes: Recipe[], difficulty: string): Recipe[] {
    if (difficulty === 'all') return recipes;
    return recipes.filter(recipe => 
      recipe.difficulty.toLowerCase() === difficulty.toLowerCase()
    );
  }
}