using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.GeneralInfo
{
    public class GeneralInfoUpdateDto : GeneralInfoCreateDto
    {
        [Required]
        public int Id { get; set; }
    }
}
