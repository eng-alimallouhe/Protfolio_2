using backEndLayer.Domain.Common;
using System.ComponentModel.DataAnnotations;

namespace backEndLayer.Domain.Entities
{
    public class SiteVisit
    {
        [Key]
        public int Id { get; set; }

        [Required]
        public string IpAddress { get; set; } = string.Empty;

        public string UserAgent { get; set; } = string.Empty;

        public string Browser { get; set; } = string.Empty;

        public string OperatingSystem { get; set; } = string.Empty;

        public string DeviceType { get; set; } = string.Empty; // Desktop / Mobile / Tablet

        public int VisitCount { get; set; }

        public DateTime FirstVisitAt { get; set; }

        public DateTime LastVisitAt { get; set; }

        // Optional fields
        public string Country { get; set; } = string.Empty;

        public string City { get; set; } = string.Empty;

        public bool IsBot { get; set; }
    }
}
