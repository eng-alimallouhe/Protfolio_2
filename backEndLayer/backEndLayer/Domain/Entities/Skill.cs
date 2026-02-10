using backEndLayer.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Domain.Entities
{
    public class Skill : BaseEntity
    {
        [Required]
        [MaxLength(50)]
        public string Name { get; set; } = string.Empty;

        [Required]
        [MaxLength(20)]
        public string Level { get; set; } = string.Empty;
    }
}
