using backEndLayer.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Domain.Entities
{
    public class Service : BaseEntity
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
