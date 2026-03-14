import { Component, inject, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AsvsService } from '../../services/asvs.service';
import { ApiService } from '../../services/api.service';

import { MatExpansionModule } from '@angular/material/expansion';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-checklist',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatExpansionModule,
    MatCheckboxModule,
    MatProgressBarModule,
    MatButtonModule,
    MatCardModule,
    MatInputModule,
    MatFormFieldModule,
    MatIconModule,
    MatSelectModule
  ],
  templateUrl: './checklist.component.html',
  styleUrl: './checklist.component.scss'
})
export class ChecklistComponent {
  private asvsService = inject(AsvsService);
  private router = inject(Router);

  categories = this.asvsService.categories;
  score = computed(() => this.asvsService.getScore());

  searchTerm = signal('');
  selectedLevel = signal<string>('ALL');

  levels = ['ALL', 'L1', 'L2', 'L3'];

  filteredCategories = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const level = this.selectedLevel();

    return this.categories()
      .map(cat => {
        const filteredControls = cat.controls.filter(ctrl => {
          const matchSearch = ctrl.title.toLowerCase().includes(term) || ctrl.description.toLowerCase().includes(term) || ctrl.id.toLowerCase().includes(term);
          const matchLevel = level === 'ALL' || ctrl.level === level;
          return matchSearch && matchLevel;
        });
        return { ...cat, controls: filteredControls };
      })
      .filter(cat => cat.controls.length > 0);
  });

  getScoreColor(score: number): 'primary' | 'accent' | 'warn' {
    if (score < 50) return 'warn';
    if (score < 80) return 'accent';
    return 'primary';
  }

  toggleControl(categoryId: string, controlId: string, event: boolean) {
    this.asvsService.updateControlSelection(categoryId, controlId, event);
  }

  analyze() {
    this.router.navigate(['/results']);
  }

  resetProgress() {
    if (confirm('Are you sure you want to reset all progress?')) {
      this.asvsService.resetProgress();
    }
  }
}
