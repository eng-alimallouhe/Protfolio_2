using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Skill
{
    public class SkillCreateDto
    {
        [Required]
        [MaxLength(50)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        public string Level { get; set; } = string.Empty;
    }

    public class SkillUpdateDto : SkillCreateDto
    {
        [Required]
        public int Id { get; set; }
    }

    public class SkillResponseDto : SkillCreateDto
    {
        public int Id { get; set; }
    }
}
