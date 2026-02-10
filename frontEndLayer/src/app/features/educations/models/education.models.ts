export interface EducationCreateDto {
    institutionName: string;
    degree: string;
    fieldOfStudy: string;
    startDate: string;
    endDate: string;
}

export interface EducationUpdateDto extends EducationCreateDto {
    id: number;
}

export interface EducationResponseDto extends EducationCreateDto {
    id: number;
}
