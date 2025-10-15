import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Recipe } from '../../models/recipe.interface';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipes',
  templateUrl: './recipes.component.html',
  styleUrls: ['./recipes.component.css']
})
export class RecipesComponent implements OnInit {
  recipes: Recipe[] = [];
  filteredRecipes: Recipe[] = [];
  currentCategory: string = 'breakfast';
  currentDifficulty: string = 'all';

  categories = [
    { name: 'Breakfast', route: 'breakfast' },
    { name: 'Lunch', route: 'lunch' },
    { name: 'Dinner', route: 'dinner' }
  ];

  difficulties = [
    { name: 'All', value: 'all' },
    { name: 'Easy', value: 'easy' },
    { name: 'Medium', value: 'medium' }
  ];

  constructor(
    private recipeService: RecipeService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => {
      this.currentCategory = this.route.snapshot.url[0]?.path || 'breakfast';
      this.currentDifficulty = params['difficulty'] || 'all';
      this.loadRecipes();
    });
  }

  loadRecipes(): void {
    this.recipeService.getRecipes().subscribe(recipes => {
      this.recipes = recipes;
      this.filterRecipes();
    });
  }

  filterRecipes(): void {
    let filtered = this.recipeService.filterByCategory(this.recipes, this.currentCategory);
    filtered = this.recipeService.filterByDifficulty(filtered, this.currentDifficulty);
    this.filteredRecipes = filtered;
  }

  onCategoryChange(category: string): void {
    this.router.navigate([`/${category}`, this.currentDifficulty]);
  }

  onDifficultyChange(difficulty: string): void {
    this.router.navigate([`/${this.currentCategory}`, difficulty]);
  }

  viewRecipe(recipe: Recipe): void {
    this.router.navigate(['/recipe', recipe.id]);
  }
}