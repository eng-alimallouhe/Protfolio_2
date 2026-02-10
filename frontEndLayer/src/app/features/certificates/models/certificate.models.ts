export interface CertificateCreateDto {
    name: string;
    issuer: string;
    issueDate: string;
    description?: string;
    certificateUrl?: string;
}

export interface CertificateUpdateDto extends CertificateCreateDto {
    id: number;
}

export interface CertificateResponseDto extends CertificateCreateDto {
    id: number;
}
