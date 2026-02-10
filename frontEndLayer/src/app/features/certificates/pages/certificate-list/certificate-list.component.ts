import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { CertificateService } from '../../services/certificate.service';
import { CertificateResponseDto, CertificateCreateDto, CertificateUpdateDto } from '../../models/certificate.models';

@Component({
    selector: 'app-certificate-list',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './certificate-list.component.html',
    styleUrl: './certificate-list.component.css'
})
export class CertificateListComponent implements OnInit {
    certificates: CertificateResponseDto[] = [];
    loading = false;
    error: string | null = null;
    showForm = false;
    isEditing = false;
    editingId: number | null = null;
    certificateForm: FormGroup;

    constructor(
        private certificateService: CertificateService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.certificateForm = this.fb.group({
            name: ['', [Validators.required, Validators.maxLength(100)]],
            issuer: ['', [Validators.required, Validators.maxLength(100)]],
            issueDate: ['', [Validators.required]],
            description: ['', [Validators.maxLength(500)]],
            certificateUrl: ['', [Validators.maxLength(255)]]
        });
    }

    ngOnInit(): void {
        this.loadCertificates();
    }

    loadCertificates(): void {
        this.loading = true;
        this.certificateService.getAll().subscribe({
            next: (data) => {
                this.certificates = data;
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load certificates';
                this.loading = false;
            }
        });
    }

    toggleForm(): void {
        this.showForm = !this.showForm;
        if (!this.showForm) this.resetForm();
    }

    resetForm(): void {
        this.certificateForm.reset();
        this.isEditing = false;
        this.editingId = null;
    }

    onEdit(cert: CertificateResponseDto): void {
        this.isEditing = true;
        this.editingId = cert.id;
        this.showForm = true;

        const formattedDate = cert.issueDate ? cert.issueDate.split('T')[0] : '';

        this.certificateForm.patchValue({
            name: cert.name,
            issuer: cert.issuer,
            issueDate: formattedDate,
            description: cert.description,
            certificateUrl: cert.certificateUrl
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    onDelete(id: number): void {
        if (confirm('Delete this certificate?')) {
            this.certificateService.delete(id).subscribe({
                next: () => this.certificates = this.certificates.filter(c => c.id !== id),
                error: () => alert('Delete failed')
            });
        }
    }

    onSubmit(): void {
        if (this.certificateForm.invalid) return;

        const data = this.certificateForm.value;
        this.loading = true;

        if (this.isEditing && this.editingId) {
            const updateData: CertificateUpdateDto = { id: this.editingId, ...data };
            this.certificateService.update(this.editingId, updateData).subscribe({
                next: () => { this.loadCertificates(); this.toggleForm(); },
                error: () => { this.error = 'Update failed'; this.loading = false; }
            });
        } else {
            this.certificateService.create(data).subscribe({
                next: () => { this.loadCertificates(); this.toggleForm(); },
                error: () => { this.error = 'Create failed'; this.loading = false; }
            });
        }
    }
}
