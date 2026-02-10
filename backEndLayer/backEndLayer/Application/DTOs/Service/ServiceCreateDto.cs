using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Service
{
    public class ServiceCreateDto
    {
        [Required]
        [MaxLength(100)]
        public string EnName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string ArName { get; set; } = string.Empty;

        [Required]
        public string Icon { get; set; } = string.Empty;
    }
}
