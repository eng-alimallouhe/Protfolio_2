import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { LanguageService } from '../../services/language.service';
import { LanguageResponseDto, LanguageCreateDto, LanguageUpdateDto } from '../../models/language.models';

@Component({
    selector: 'app-language-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './language-list.component.html',
    styleUrl: './language-list.component.css'
})
export class LanguageListComponent implements OnInit {
    languages: LanguageResponseDto[] = [];
    loading = false;
    error: string | null = null;
    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    languageForm: FormGroup;

    levels = ['Native', 'Fluent', 'Intermediate', 'Beginner'];

    constructor(
        private languageService: LanguageService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.languageForm = this.fb.group({
            name: ['', [Validators.required, Validators.maxLength(50)]],
            level: ['Fluent', [Validators.required]]
        });
    }

    ngOnInit(): void {
        this.loadLanguages();
    }

    loadLanguages(): void {
        this.loading = true;
        this.languageService.getAll().subscribe({
            next: (data) => {
                this.languages = data;
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load languages';
                this.loading = false;
            }
        });
    }

    toggleForm(): void {
        this.showForm = !this.showForm;
        if (!this.showForm) this.resetForm();
    }

    resetForm(): void {
        this.languageForm.reset({ level: 'Fluent' });
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(lang: LanguageResponseDto): void {
        this.isEditing = true;
        this.editingId = lang.id;
        this.showForm = true;
        this.languageForm.patchValue({
            name: lang.name,
            level: lang.level
        });
    }

    onDelete(id: number): void {
        if (confirm('Delete this language?')) {
            this.languageService.delete(id).subscribe({
                next: () => this.languages = this.languages.filter(l => l.id !== id),
                error: () => alert('Delete failed')
            });
        }
    }

    onSubmit(): void {
        if (this.languageForm.invalid) return;

        const data = this.languageForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: LanguageUpdateDto = { id: this.editingId, ...data };
            this.languageService.update(this.editingId, updateData).subscribe({
                next: () => { this.loadLanguages(); this.toggleForm(); },
                error: () => { this.error = 'Update failed'; this.loading = false; }
            });
        } else {
            this.languageService.create(data).subscribe({
                next: () => { this.loadLanguages(); this.toggleForm(); },
                error: () => { this.error = 'Create failed'; this.loading = false; }
            });
        }
    }
}
