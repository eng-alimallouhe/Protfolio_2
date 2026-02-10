using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.GeneralInfo
{
    public class GeneralInfoCreateDto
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
        [MaxLength(500)]
        public string EnShortDescription { get; set; } = string.Empty;

        [Required]
        [MaxLength(500)]
        public string ArShortDescription { get; set; } = string.Empty;

        [MaxLength(200)]
        public string? EnLocation { get; set; }

        [MaxLength(200)]
        public string? ArLocation { get; set; }
    }
}
