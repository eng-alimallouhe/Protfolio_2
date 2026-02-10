export interface ExperienceCreateDto {
    companyName: string;
    position: string;
    description: string;
    startDate: string;
    endDate?: string;
    isCurrent: boolean;
}

export interface ExperienceUpdateDto extends ExperienceCreateDto {
    id: number;
}

export interface ExperienceResponseDto extends ExperienceCreateDto {
    id: number;
}
