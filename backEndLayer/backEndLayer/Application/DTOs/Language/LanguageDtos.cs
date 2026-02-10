using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Language
{
    public class LanguageCreateDto
    {
        [Required]
        [MaxLength(50)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        public string Level { get; set; } = string.Empty;
    }

    public class LanguageUpdateDto : LanguageCreateDto
    {
        [Required]
        public int Id { get; set; }
    }

    public class LanguageResponseDto : LanguageCreateDto
    {
        public int Id { get; set; }
    }
}
