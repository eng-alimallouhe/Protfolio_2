using backEndLayer.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Domain.Entities
{
    public class Education : BaseEntity
    {
        [Required]
        [MaxLength(100)]
        public string InstitutionName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Degree { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string FieldOfStudy { get; set; } = string.Empty;

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }
    }
}
