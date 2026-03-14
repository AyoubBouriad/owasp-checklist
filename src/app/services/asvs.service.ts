import { Injectable, signal } from '@angular/core';
import { Category } from '../models/asvs.model';

@Injectable({
    providedIn: 'root'
})
export class AsvsService {
    private readonly STORAGE_KEY = 'asvs_checklist_state';

    categories = signal<Category[]>(this.loadState() || this.getMockData());

    constructor() {
    }

    getMockData(): Category[] {
        return [
            {
                id: 'V1',
                name: 'V1: Architecture, Design and Threat Modeling',
                controls: [
                    { id: '1.1.1', title: 'SDLC integration', description: 'Verify the use of a secure software development lifecycle.', level: 'L1' },
                    { id: '1.1.2', title: 'Threat modeling', description: 'Verify that threat modeling is used to identify and mitigate risks.', level: 'L2' }
                ]
            },
            {
                id: 'V2',
                name: 'V2: Authentication',
                controls: [
                    { id: '2.1.1', title: 'Password complexity', description: 'Verify that user set passwords are at least 12 characters in length.', level: 'L1' },
                    { id: '2.4.1', title: 'MFA implementation', description: 'Verify that two-factor authentication is available and encouraged.', level: 'L2' },
                    { id: '2.4.5', title: 'MFA resistant to phishing', description: 'Verify that MFA resists phishing (e.g. FIDO U2F / WebAuthn).', level: 'L3' }
                ]
            },
            {
                id: 'V3',
                name: 'V3: Session Management',
                controls: [
                    { id: '3.1.1', title: 'Secure sessions', description: 'Verify that the application never reveals session tokens in URL parameters.', level: 'L1' },
                    { id: '3.3.1', title: 'Logout functionality', description: 'Verify that a logout mechanism exists and terminates the session server-side.', level: 'L1' }
                ]
            },
            {
                id: 'V4',
                name: 'V4: Access Control',
                controls: [
                    { id: '4.1.1', title: 'Principle of least privilege', description: 'Verify that the application enforces access control rules on a trusted service.', level: 'L1' }
                ]
            },
            {
                id: 'V5',
                name: 'V5: Validation, Sanitization and Encoding',
                controls: [
                    { id: '5.1.1', title: 'Input validation', description: 'Verify that input validation is enforced on a trusted service layer.', level: 'L1' },
                    { id: '5.3.1', title: 'Output encoding', description: 'Verify that output encoding is applied before rendering input.', level: 'L1' }
                ]
            }
        ];
    }

    saveState() {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.categories()));
    }

    loadState(): Category[] | null {
        const saved = localStorage.getItem(this.STORAGE_KEY);
        if (saved) {
            try {
                return JSON.parse(saved);
            } catch (e) {
                console.error('Failed to parse saved state', e);
            }
        }
        return null;
    }

    updateControlSelection(categoryId: string, controlId: string, selected: boolean) {
        const categoriesList = this.categories().map(cat => {
            if (cat.id === categoryId) {
                return {
                    ...cat,
                    controls: cat.controls.map(ctrl =>
                        ctrl.id === controlId ? { ...ctrl, selected } : ctrl
                    )
                };
            }
            return cat;
        });

        this.categories.set(categoriesList);
        this.saveState();
    }

    resetProgress() {
        this.categories.set(this.getMockData());
        localStorage.removeItem(this.STORAGE_KEY);
    }

    getScore(): number {
        let total = 0;
        let selected = 0;

        this.categories().forEach(cat => {
            cat.controls.forEach(ctrl => {
                total++;
                if (ctrl.selected) selected++;
            });
        });

        if (total === 0) return 0;
        return Math.round((selected / total) * 100);
    }

    getMissingControlsPayload() {
        const missing: any[] = [];
        this.categories().forEach(cat => {
            cat.controls.forEach(ctrl => {
                if (!ctrl.selected) {
                    missing.push({
                        id: ctrl.id,
                        title: ctrl.title,
                        level: ctrl.level
                    });
                }
            });
        });
        return { missing_controls: missing };
    }
}
