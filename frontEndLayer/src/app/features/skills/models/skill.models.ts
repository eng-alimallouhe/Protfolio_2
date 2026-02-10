export interface SkillCreateDto {
    name: string;
    level: string;
}

export interface SkillUpdateDto extends SkillCreateDto {
    id: number;
}

export interface SkillResponseDto extends SkillCreateDto {
    id: number;
}
