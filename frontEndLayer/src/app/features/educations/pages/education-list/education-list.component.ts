import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { EducationService } from '../../services/education.service';
import { EducationResponseDto, EducationCreateDto, EducationUpdateDto } from '../../models/education.models';

@Component({
    selector: 'app-education-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './education-list.component.html',
    styleUrl: './education-list.component.css'
})
export class EducationListComponent implements OnInit {
    educations: EducationResponseDto[] = [];
    loading = false;
    error: string | null = null;
    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    educationForm: FormGroup;

    constructor(
        private educationService: EducationService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.educationForm = this.fb.group({
            institutionName: ['', [Validators.required, Validators.maxLength(100)]],
            degree: ['', [Validators.required, Validators.maxLength(100)]],
            fieldOfStudy: ['', [Validators.required, Validators.maxLength(100)]],
            startDate: ['', [Validators.required]],
            endDate: ['', [Validators.required]]
        });
    }

    ngOnInit(): void {
        this.loadEducations();
    }

    loadEducations(): void {
        this.loading = true;
        this.educationService.getAll().subscribe({
            next: (data) => {
                this.educations = data;
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load education';
                this.loading = false;
            }
        });
    }

    toggleForm(): void {
        this.showForm = !this.showForm;
        if (!this.showForm) this.resetForm();
    }

    resetForm(): void {
        this.educationForm.reset();
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(edu: EducationResponseDto): void {
        this.isEditing = true;
        this.editingId = edu.id;
        this.showForm = true;

        const formattedStart = edu.startDate ? edu.startDate.split('T')[0] : '';
        const formattedEnd = edu.endDate ? edu.endDate.split('T')[0] : '';

        this.educationForm.patchValue({
            institutionName: edu.institutionName,
            degree: edu.degree,
            fieldOfStudy: edu.fieldOfStudy,
            startDate: formattedStart,
            endDate: formattedEnd
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDelete(id: number): void {
        if (confirm('Delete this education entry?')) {
            this.educationService.delete(id).subscribe({
                next: () => this.educations = this.educations.filter(e => e.id !== id),
                error: () => alert('Delete failed')
            });
        }
    }

    onSubmit(): void {
        if (this.educationForm.invalid) return;

        const data = this.educationForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: EducationUpdateDto = { id: this.editingId, ...data };
            this.educationService.update(this.editingId, updateData).subscribe({
                next: () => { this.loadEducations(); this.toggleForm(); },
                error: () => { this.error = 'Update failed'; this.loading = false; }
            });
        } else {
            this.educationService.create(data).subscribe({
                next: () => { this.loadEducations(); this.toggleForm(); },
                error: () => { this.error = 'Create failed'; this.loading = false; }
            });
        }
    }
}
