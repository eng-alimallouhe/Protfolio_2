export interface GeneralInfoCreateDto {
    enFullName: string;
    arFullName: string;
    enTitle: string;
    arTitle: string;
    enShortDescription: string;
    arShortDescription: string;
    enLocation?: string;
    arLocation?: string;
}

export interface GeneralInfoUpdateDto extends GeneralInfoCreateDto {
    id: number;
}

export interface GeneralInfoResponseDto extends GeneralInfoCreateDto {
    id: number;
}
