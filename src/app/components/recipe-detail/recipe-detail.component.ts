import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Recipe } from '../../models/recipe.interface';
import { RecipeService } from '../../services/recipe.service';

@Component({
  selector: 'app-recipe-detail',
  templateUrl: './recipe-detail.component.html',
  styleUrls: ['./recipe-detail.component.css']
})
export class RecipeDetailComponent implements OnInit {
  recipe: Recipe | null = null;
  moreRecipes: Recipe[] = [];
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private recipeService: RecipeService
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.loadRecipe(id);
    }
  }

  loadRecipe(id: number): void {
    this.recipeService.getRecipeById(id).subscribe({
      next: (recipe) => {
        this.recipe = recipe;
        this.loadMoreRecipes();
        this.loading = false;
      },
      error: (error) => {
        console.error('Error loading recipe:', error);
        this.loading = false;
      }
    });
  }

  loadMoreRecipes(): void {
    this.recipeService.getRecipes().subscribe(recipes => {
      this.moreRecipes = recipes.slice(0, 6);
    });
  }

  viewRecipe(recipe: Recipe): void {
    this.router.navigate(['/recipe', recipe.id]);
  }

  goBack(): void {
    this.router.navigate(['/breakfast/all']);
  }
}