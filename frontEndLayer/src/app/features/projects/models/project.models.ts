export interface ProjectCreateDto {
    title: string;
    description: string;
    gitHubUrl?: string;
    demoUrl?: string;
    technologiesUsed: string;
}

export interface ProjectUpdateDto extends ProjectCreateDto {
    id: number;
}

export interface ProjectResponseDto extends ProjectCreateDto {
    id: number;
}
