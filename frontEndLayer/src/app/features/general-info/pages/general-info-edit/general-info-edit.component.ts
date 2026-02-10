import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { TranslateModule, TranslateService } from '@ngx-translate/core';
import { GeneralInfoService } from '../../services/general-info.service';
import { GeneralInfoResponseDto, GeneralInfoUpdateDto } from '../../models/general-info.models';

@Component({
    selector: 'app-general-info-edit',
    standalone: true,
    imports: [CommonModule, FormsModule, ReactiveFormsModule, RouterModule, TranslateModule],
    templateUrl: './general-info-edit.component.html',
    styleUrl: './general-info-edit.component.css'
})
export class GeneralInfoEditComponent implements OnInit {
    infoForm: FormGroup;
    loading = false;
    error: string | null = null;
    originalId: number | null = null;

    constructor(
        private infoService: GeneralInfoService,
        private fb: FormBuilder,
        private translate: TranslateService
    ) {
        this.infoForm = this.fb.group({
            enFullName: ['', [Validators.required]],
            arFullName: ['', [Validators.required]],
            enTitle: ['', [Validators.required]],
            arTitle: ['', [Validators.required]],
            enShortDescription: ['', [Validators.required]],
            arShortDescription: ['', [Validators.required]],
            enLocation: [''],
            arLocation: ['']
        });
    }

    ngOnInit(): void {
        this.loadInfo();
    }

    loadInfo(): void {
        this.loading = true;
        this.infoService.getAll().subscribe({
            next: (data: GeneralInfoResponseDto[]) => {
                if (data && data.length > 0) {
                    const firstInfo = data[0];
                    this.originalId = firstInfo.id;
                    this.infoForm.patchValue(firstInfo);
                }
                this.loading = false;
            },
            error: () => {
                this.error = 'Failed to load info';
                this.loading = false;
            }
        });
    }

    onSubmit(): void {
        if (this.infoForm.invalid || !this.originalId) return;

        this.loading = true;
        const updateData: GeneralInfoUpdateDto = { id: this.originalId, ...this.infoForm.value };

        this.infoService.update(this.originalId, updateData).subscribe({
            next: () => {
                alert('Profile updated successfully!');
                this.loading = false;
                this.loadInfo();
            },
            error: () => {
                this.error = 'Update failed';
                this.loading = false;
            }
        });
    }
}
