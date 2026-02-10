export interface ServiceCreateDto {
    enName: string;
    arName: string;
    icon: string;
}

export interface ServiceUpdateDto extends ServiceCreateDto {
    id: number;
}

export interface ServiceResponseDto extends ServiceCreateDto {
    id: number;
}
