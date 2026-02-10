import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ProjectService } from '../../services/project.service';
import { ProjectResponseDto, ProjectCreateDto, ProjectUpdateDto } from '../../models/project.models';

@Component({
    selector: 'app-project-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './project-list.component.html',
    styleUrl: './project-list.component.css'
})
export class ProjectListComponent implements OnInit {
    projects: ProjectResponseDto[] = [];
    loading = false;
    error: string | null = null;

    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    projectForm: FormGroup;

    constructor(
        private projectService: ProjectService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.projectForm = this.fb.group({
            title: ['', [Validators.required, Validators.maxLength(100)]],
            description: ['', [Validators.required, Validators.maxLength(500)]],
            gitHubUrl: ['', [Validators.maxLength(255)]],
            demoUrl: ['', [Validators.maxLength(255)]],
            technologiesUsed: ['', [Validators.required, Validators.maxLength(200)]]
        });
    }

    ngOnInit(): void {
        this.loadProjects();
    }

    loadProjects(): void {
        this.loading = true;
        this.projectService.getAll().subscribe({
            next: (data) => {
                this.projects = data;
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load projects';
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
        this.projectForm.reset();
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(project: ProjectResponseDto): void {
        this.isEditing = true;
        this.editingId = project.id;
        this.showForm = true;
        this.projectForm.patchValue({
            title: project.title,
            description: project.description,
            gitHubUrl: project.gitHubUrl,
            demoUrl: project.demoUrl,
            technologiesUsed: project.technologiesUsed
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDelete(id: number): void {
        if (confirm('Are you sure you want to delete this project?')) {
            this.projectService.delete(id).subscribe({
                next: () => {
                    this.projects = this.projects.filter(p => p.id !== id);
                },
                error: (err) => {
                    alert('Delete failed');
                }
            });
        }
    }

    onSubmit(): void {
        if (this.projectForm.invalid) return;

        const projectData = this.projectForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: ProjectUpdateDto = { id: this.editingId, ...projectData };
            this.projectService.update(this.editingId, updateData).subscribe({
                next: () => {
                    this.loadProjects();
                    this.toggleForm();
                },
                error: () => {
                    this.error = 'Update failed';
                    this.loading = false;
                }
            });
        } else {
            const createData: ProjectCreateDto = projectData;
            this.projectService.create(createData).subscribe({
                next: () => {
                    this.loadProjects();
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
