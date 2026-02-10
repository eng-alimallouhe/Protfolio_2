export interface LanguageCreateDto {
    name: string;
    level: string;
}

export interface LanguageUpdateDto extends LanguageCreateDto {
    id: number;
}

export interface LanguageResponseDto extends LanguageCreateDto {
    id: number;
}
