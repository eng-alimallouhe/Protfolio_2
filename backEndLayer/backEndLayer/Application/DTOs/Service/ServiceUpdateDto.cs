using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Application.DTOs.Service
{
    public class ServiceUpdateDto : ServiceCreateDto
    {
        [Required]
        public int Id { get; set; }
    }
}
