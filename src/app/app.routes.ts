import { Routes } from '@angular/router';
import { ChecklistComponent } from './components/checklist/checklist.component';
import { ResultsComponent } from './components/results/results.component';

export const routes: Routes = [
    { path: '', component: ChecklistComponent, title: 'ASVS Checklist' },
    { path: 'results', component: ResultsComponent, title: 'ASVS Results' },
    { path: '**', redirectTo: '' }
];
