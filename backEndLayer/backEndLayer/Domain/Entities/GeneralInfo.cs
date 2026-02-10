using backEndLayer.Domain.Common;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace backEndLayer.Domain.Entities
{
    public class GeneralInfo : BaseEntity
    {
        [Required]
        [MaxLength(100)]
        public string EnFullName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string ArFullName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string EnTitle { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string ArTitle { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "nvarchar(max)")]
        public string EnShortDescription { get; set; } = string.Empty;

        [Required]
        [Column(TypeName = "nvarchar(max)")]
        public string ArShortDescription { get; set; } = string.Empty;

        [MaxLength(200)]
        public string? EnLocation { get; set; }

        [MaxLength(200)]
        public string? ArLocation { get; set; }
    }
}
