namespace backEndLayer.Application.DTOs
{
    public class DashboardStatsDto
    {
        public int TotalVisits { get; set; }
        public int UniqueVisitors { get; set; }
        public DateTime? LastVisitDate { get; set; }
        public int TotalSkills { get; set; }
        public int TotalProjects { get; set; }
        public int TotalExperiences { get; set; }
        public int TotalEducations { get; set; }
        public int TotalCertificates { get; set; }
        public int TotalLanguages { get; set; }
        public int TotalUsers { get; set; }
        public int TotalServices { get; set; }
    }
}