using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Education
{
    public class EducationCreateDto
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

    public class EducationUpdateDto : EducationCreateDto
    {
        [Required]
        public int Id { get; set; }
    }

    public class EducationResponseDto : EducationCreateDto
    {
        public int Id { get; set; }
    }
}
