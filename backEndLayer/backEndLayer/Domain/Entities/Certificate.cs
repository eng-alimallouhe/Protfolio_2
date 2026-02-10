using backEndLayer.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Domain.Entities
{
    public class Certificate : BaseEntity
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
}
