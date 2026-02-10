using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Experience
{
    public class ExperienceCreateDto
    {
        [Required]
        [MaxLength(100)]
        public string CompanyName { get; set; } = string.Empty;

        [Required]
        [MaxLength(100)]
        public string Position { get; set; } = string.Empty;

        [Required]
        [MaxLength(2000)]
        public string Description { get; set; } = string.Empty;

        public DateTime StartDate { get; set; }

        public DateTime? EndDate { get; set; }

        public bool IsCurrent { get; set; }
    }

    public class ExperienceUpdateDto : ExperienceCreateDto
    {
        [Required]
        public int Id { get; set; }
    }

    public class ExperienceResponseDto : ExperienceCreateDto
    {
        public int Id { get; set; }
    }
}
