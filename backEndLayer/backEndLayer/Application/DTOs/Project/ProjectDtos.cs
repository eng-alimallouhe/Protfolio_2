using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Project
{
    public class ProjectCreateDto
    {
        [Required]
        [MaxLength(100)]
        public string Title { get; set; } = string.Empty;

        [Required]
        [MaxLength(2000)]
        public string Description { get; set; } = string.Empty;

        [MaxLength(200)]
        public string? GitHubUrl { get; set; }

        [MaxLength(200)]
        public string? DemoUrl { get; set; }

        [MaxLength(500)]
        public string TechnologiesUsed { get; set; } = string.Empty;
    }

    public class ProjectUpdateDto : ProjectCreateDto
    {
        [Required]
        public int Id { get; set; }
    }

    public class ProjectResponseDto : ProjectCreateDto
    {
        public int Id { get; set; }
    }
}
