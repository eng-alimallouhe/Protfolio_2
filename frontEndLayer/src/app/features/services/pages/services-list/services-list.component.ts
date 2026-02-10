import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { ServiceService } from '../../services/service.service';
import { ServiceResponseDto, ServiceCreateDto, ServiceUpdateDto } from '../../models/service.model';

@Component({
    selector: 'app-services-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './services-list.component.html',
    styleUrl: './services-list.component.css'
})
export class ServicesListComponent implements OnInit {
    services: ServiceResponseDto[] = [];
    loading = false;
    error: string | null = null;

    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    serviceForm: FormGroup;

    constructor(
        private serviceService: ServiceService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.serviceForm = this.fb.group({
            enName: ['', [Validators.required, Validators.maxLength(100)]],
            arName: ['', [Validators.required, Validators.maxLength(100)]],
            icon: ['', [Validators.required, Validators.maxLength(50)]]
        });
    }

    ngOnInit(): void {
        this.loadServices();
    }

    loadServices(): void {
        this.loading = true;
        this.serviceService.getAll().subscribe({
            next: (data) => {
                this.services = data;
                this.loading = false;
            },
            error: (err) => {
                this.error = 'Failed to load services';
                this.loading = false;
                console.error(err);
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
        this.serviceForm.reset();
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(service: ServiceResponseDto): void {
        this.isEditing = true;
        this.editingId = service.id;
        this.showForm = true;
        this.serviceForm.patchValue({
            enName: service.enName,
            arName: service.arName,
            icon: service.icon
        });
        // Scroll to form
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDelete(id: number): void {
        if (confirm('Are you sure you want to delete this service?')) {
            this.serviceService.delete(id).subscribe({
                next: () => {
                    this.services = this.services.filter(s => s.id !== id);
                },
                error: (err) => {
                    console.error('Delete failed', err);
                    alert('Delete failed');
                }
            });
        }
    }

    onSubmit(): void {
        if (this.serviceForm.invalid) {
            return;
        }

        const serviceData = this.serviceForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: ServiceUpdateDto = { id: this.editingId, ...serviceData };
            this.serviceService.update(this.editingId, updateData).subscribe({
                next: () => {
                    this.loadServices();
                    this.toggleForm();
                },
                error: (err) => {
                    this.error = 'Update failed';
                    this.loading = false;
                }
            });
        } else {
            const createData: ServiceCreateDto = serviceData;
            this.serviceService.create(createData).subscribe({
                next: () => {
                    this.loadServices();
                    this.toggleForm();
                },
                error: (err) => {
                    this.error = 'Create failed';
                    this.loading = false;
                }
            });
        }
    }
}
