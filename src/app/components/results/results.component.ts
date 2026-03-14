import { Component, inject, OnInit, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AsvsService } from '../../services/asvs.service';
import { ApiService } from '../../services/api.service';

import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-results',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatListModule
  ],
  templateUrl: './results.component.html',
  styleUrl: './results.component.scss'
})
export class ResultsComponent implements OnInit {
  private asvsService = inject(AsvsService);
  private apiService = inject(ApiService);
  private router = inject(Router);

  loading = signal(true);
  recommendations = signal<string[]>([]);
  score = computed(() => this.asvsService.getScore());

  ngOnInit() {
    const payload = this.asvsService.getMissingControlsPayload();
    this.apiService.analyzeCompliance(payload).subscribe({
      next: (res) => {
        this.recommendations.set(res.recommendations);
        this.loading.set(false);
      },
      error: (err) => {
        console.error('Failed to get recommendations', err);
        this.recommendations.set(['Une erreur est survenue lors de l\'analyse des contrôles manquants.']);
        this.loading.set(false);
      }
    });
  }

  goBack() {
    this.router.navigate(['/']);
  }
}
