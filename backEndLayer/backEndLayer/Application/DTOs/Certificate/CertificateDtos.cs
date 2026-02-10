using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Certificate
{
    public class CertificateCreateDto
    {
        [Required]
        [MaxLength(100)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Issuer { get; set; } = string.Empty;

        public DateTime IssueDate { get; set; }

        [MaxLength(500)]
        public string? Description { get; set; }

        [MaxLength(500)]
        public string? CertificateUrl { get; set; }
    }

    public class CertificateUpdateDto : CertificateCreateDto
    {
        [Required]
        public int Id { get; set; }
    }

    public class CertificateResponseDto : CertificateCreateDto
    {
        public int Id { get; set; }
    }
}
