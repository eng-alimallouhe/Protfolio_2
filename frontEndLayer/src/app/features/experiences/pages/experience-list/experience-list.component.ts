import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ExperienceService } from '../../services/experience.service';
import { ExperienceResponseDto, ExperienceCreateDto, ExperienceUpdateDto } from '../../models/experience.models';

@Component({
    selector: 'app-experience-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './experience-list.component.html',
    styleUrl: './experience-list.component.css'
})
export class ExperienceListComponent implements OnInit {
    experiences: ExperienceResponseDto[] = [];
    loading = false;
    error: string | null = null;
    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    experienceForm: FormGroup;

    constructor(
        private experienceService: ExperienceService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.experienceForm = this.fb.group({
            companyName: ['', [Validators.required, Validators.maxLength(100)]],
            position: ['', [Validators.required, Validators.maxLength(100)]],
            description: ['', [Validators.required, Validators.maxLength(1000)]],
            startDate: ['', [Validators.required]],
            endDate: [''],
            isCurrent: [false]
        });

        // Toggle endDate requirement based on isCurrent
        this.experienceForm.get('isCurrent')?.valueChanges.subscribe(isCurrent => {
            const endDateControl = this.experienceForm.get('endDate');
            if (isCurrent) {
                endDateControl?.clearValidators();
            } else {
                endDateControl?.setValidators([Validators.required]);
            }
            endDateControl?.updateValueAndValidity();
        });
    }

    ngOnInit(): void {
        this.loadExperiences();
    }

    loadExperiences(): void {
        this.loading = true;
        this.experienceService.getAll().subscribe({
            next: (data) => {
                this.experiences = data;
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load experiences';
                this.loading = false;
            }
        });
    }

    toggleForm(): void {
        this.showForm = !this.showForm;
        if (!this.showForm) this.resetForm();
    }

    resetForm(): void {
        this.experienceForm.reset({ isCurrent: false });
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(exp: ExperienceResponseDto): void {
        this.isEditing = true;
        this.editingId = exp.id;
        this.showForm = true;

        // Format dates for input[type="date"] (yyyy-MM-dd)
        const formattedStart = exp.startDate ? exp.startDate.split('T')[0] : '';
        const formattedEnd = exp.endDate ? exp.endDate.split('T')[0] : '';

        this.experienceForm.patchValue({
            companyName: exp.companyName,
            position: exp.position,
            description: exp.description,
            startDate: formattedStart,
            endDate: formattedEnd,
            isCurrent: exp.isCurrent
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDelete(id: number): void {
        if (confirm('Delete this experience?')) {
            this.experienceService.delete(id).subscribe({
                next: () => this.experiences = this.experiences.filter(e => e.id !== id),
                error: () => alert('Delete failed')
            });
        }
    }

    onSubmit(): void {
        if (this.experienceForm.invalid) return;

        const data = this.experienceForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: ExperienceUpdateDto = { id: this.editingId, ...data };
            this.experienceService.update(this.editingId, updateData).subscribe({
                next: () => { this.loadExperiences(); this.toggleForm(); },
                error: () => { this.error = 'Update failed'; this.loading = false; }
            });
        } else {
            this.experienceService.create(data).subscribe({
                next: () => { this.loadExperiences(); this.toggleForm(); },
                error: () => { this.error = 'Create failed'; this.loading = false; }
            });
        }
    }
}
