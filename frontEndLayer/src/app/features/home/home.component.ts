import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { HttpClientModule } from '@angular/common/http';
import { finalize } from 'rxjs/operators';
import { forkJoin } from 'rxjs';
import { TranslateService, TranslateModule } from '@ngx-translate/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ContactService, ContactRequest } from './services/contact.service';

// Services
import { GeneralInfoService } from '../../features/general-info/services/general-info.service';
import { ProjectService } from '../../features/projects/services/project.service';
import { SkillService } from '../../features/skills/services/skill.service';
import { AuthService } from '../../features/auth/services/auth.service';
import { ServiceService } from '../../features/services/services/service.service';

// Models
import { GeneralInfoResponseDto } from '../../features/general-info/models/general-info.models';
import { ProjectResponseDto } from '../../features/projects/models/project.models';
import { SkillResponseDto } from '../../features/skills/models/skill.models';
import { ServiceResponseDto } from '../../features/services/models/service.model';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule, HttpClientModule, TranslateModule, ReactiveFormsModule],
    templateUrl: './home.component.html',
    styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
    generalInfo: GeneralInfoResponseDto | null = null;
    projects: ProjectResponseDto[] = [];
    skills: SkillResponseDto[] = [];
    services: ServiceResponseDto[] = [];

    isLoading = true;
    isLoggedIn = false;
    currentLang: string = 'en';

    contactForm: FormGroup;
    isSending = false;

    constructor(
        private generalInfoService: GeneralInfoService,
        private projectService: ProjectService,
        private skillService: SkillService,
        private serviceService: ServiceService,
        private authService: AuthService,
        private contactService: ContactService,
        private fb: FormBuilder,
        private router: Router,
        private translate: TranslateService
    ) {
        this.currentLang = localStorage.getItem('lang') || 'en';
        this.translate.use(this.currentLang);
        this.updateDirection();

        this.contactForm = this.fb.group({
            name: ['', [Validators.required, Validators.maxLength(100)]],
            email: ['', [Validators.required, Validators.email, Validators.maxLength(100)]],
            message: ['', [Validators.required, Validators.maxLength(2000)]]
        });
    }

    ngOnInit(): void {
        this.checkLoginStatus();
        this.loadData();
    }

    checkLoginStatus(): void {
        this.isLoggedIn = this.authService.isAuthenticated();
    }

    loadData(): void {
        this.isLoading = true;

        // ForkJoin to load all data in parallel
        forkJoin({
            generalInfos: this.generalInfoService.getAll(),
            projects: this.projectService.getAll(),
            skills: this.skillService.getAll(),
            services: this.serviceService.getAll()
        }).pipe(
            finalize(() => this.isLoading = false)
        ).subscribe({
            next: (results) => {
                // Assume we take the first general info record if multiple exist
                if (results.generalInfos && results.generalInfos.length > 0) {
                    this.generalInfo = results.generalInfos[0];
                } else {
                    // Fallback for demo if no data exists
                    this.generalInfo = {
                        id: 0,
                        enFullName: 'Ali Mallouhe',
                        arFullName: 'علي ملوحة',
                        enTitle: 'Full Stack Developer',
                        arTitle: 'مطور برمجيات شامل',
                        enShortDescription: 'I am a passionate software engineer with expertise in ASP.NET and Angular. I love creating dynamic and responsive web applications.',
                        arShortDescription: 'أنا مهندس برمجيات شغوف لدي خبرة في ASP.NET و Angular. أحب إنشاء تطبيقات ويب ديناميكية وسريعة الاستجابة.',
                        enLocation: 'Remote',
                        arLocation: 'عن بعد'
                    };
                }

                this.projects = results.projects || [];
                this.skills = results.skills || [];
                this.services = results.services || [];
            },
            error: (err) => {
                console.error('Error loading home data', err);
                // Fallback or error handling UI could be added here
            }
        });
    }

    scrollTo(sectionId: string): void {
        const element = document.getElementById(sectionId);
        if (element) {
            const headerOffset = 100; // Adjust based on your fixed header height
            const elementPosition = element.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    }

    logout(): void {
        this.authService.logout();
        this.isLoggedIn = false;
    }

    sendMessage(): void {
        if (this.contactForm.invalid || this.isSending) {
            return;
        }

        this.isSending = true;
        const request: ContactRequest = this.contactForm.value;

        this.contactService.sendMessage(request).subscribe({
            next: (response) => {
                alert(this.currentLang === 'ar' ? 'تم إرسال الرسالة بنجاح!' : 'Message sent successfully!');
                this.contactForm.reset();
                this.isSending = false;
            },
            error: (err) => {
                console.error('Error sending message', err);
                alert(this.currentLang === 'ar' ? 'فشل في إرسال الرسالة. حاول مرة أخرى.' : 'Failed to send message. Please try again.');
                this.isSending = false;
            }
        });
    }

    switchLanguage(): void {
        this.currentLang = this.currentLang === 'en' ? 'ar' : 'en';
        this.translate.use(this.currentLang);
        localStorage.setItem('lang', this.currentLang);
        this.updateDirection();
    }

    private updateDirection(): void {
        const dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
        document.documentElement.setAttribute('dir', dir);
        document.documentElement.setAttribute('lang', this.currentLang);
    }
}
