import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { SkillService } from '../../services/skill.service';
import { SkillResponseDto, SkillCreateDto, SkillUpdateDto } from '../../models/skill.models';

@Component({
    selector: 'app-skill-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './skill-list.component.html',
    styleUrl: './skill-list.component.css'
})
export class SkillListComponent implements OnInit {
    skills: SkillResponseDto[] = [];
    loading = false;
    error: string | null = null;

    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    skillForm: FormGroup;

    levels = ['Beginner', 'Intermediate', 'Advanced', 'Expert'];

    constructor(
        private skillService: SkillService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.skillForm = this.fb.group({
            name: ['', [Validators.required, Validators.maxLength(100)]],
            level: ['Intermediate', [Validators.required]]
        });
    }

    ngOnInit(): void {
        this.loadSkills();
    }

    loadSkills(): void {
        this.loading = true;
        this.skillService.getAll().subscribe({
            next: (data) => {
                this.skills = data;
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load skills';
                this.loading = false;
            }
        });
    }

    toggleForm(): void {
        this.showForm = !this.showForm;
        if (!this.showForm) {
            this.resetForm();
        }
    }

    resetForm(): void {
        this.skillForm.reset({ level: 'Intermediate' });
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(skill: SkillResponseDto): void {
        this.isEditing = true;
        this.editingId = skill.id;
        this.showForm = true;
        this.skillForm.patchValue({
            name: skill.name,
            level: skill.level
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDelete(id: number): void {
        const confirmMsg = this.translate.instant('SERVICES.DELETE_CONFIRM') || 'Are you sure you want to delete this skill?';
        if (confirm(confirmMsg)) {
            this.skillService.delete(id).subscribe({
                next: () => {
                    this.skills = this.skills.filter(s => s.id !== id);
                },
                error: (err) => {
                    alert('Delete failed');
                }
            });
        }
    }

    onSubmit(): void {
        if (this.skillForm.invalid) return;

        const skillData = this.skillForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: SkillUpdateDto = { id: this.editingId, ...skillData };
            this.skillService.update(this.editingId, updateData).subscribe({
                next: () => {
                    this.loadSkills();
                    this.toggleForm();
                },
                error: () => {
                    this.error = 'Update failed';
                    this.loading = false;
                }
            });
        } else {
            const createData: SkillCreateDto = skillData;
            this.skillService.create(createData).subscribe({
                next: () => {
                    this.loadSkills();
                    this.toggleForm();
                },
                error: () => {
                    this.error = 'Create failed';
                    this.loading = false;
                }
            });
        }
    }
}
