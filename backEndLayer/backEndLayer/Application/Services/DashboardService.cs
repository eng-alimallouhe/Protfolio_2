using backEndLayer.Application.DTOs;
using backEndLayer.Application.Interfaces;
using backEndLayer.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace backEndLayer.Application.Services
{
    public class DashboardService : IDashboardService
    {
        private readonly AppDbContext _context;

        public DashboardService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardStatsDto> GetDashboardStatsAsync()
        {
            var stats = new DashboardStatsDto
            {
                TotalVisits = await _context.SiteVisits.SumAsync(v => v.VisitCount),
                UniqueVisitors = await _context.SiteVisits.CountAsync(), // Assuming each record is a unique IP as per logic
                LastVisitDate = await _context.SiteVisits.OrderByDescending(v => v.LastVisitAt).Select(v => v.LastVisitAt).FirstOrDefaultAsync(),
                
                TotalSkills = await _context.Skills.CountAsync(),
                TotalProjects = await _context.Projects.CountAsync(),
                TotalExperiences = await _context.Experiences.CountAsync(),
                TotalEducations = await _context.Educations.CountAsync(),
                TotalCertificates = await _context.Certificates.CountAsync(),
                TotalLanguages = await _context.Languages.CountAsync(),
                TotalUsers = await _context.Users.CountAsync(),
                TotalServices = await _context.Services.CountAsync()
            };

            // If no visits, LastVisitDate will be default(DateTime), but we made it nullable in DTO. 
            // FirstOrDefaultAsync returns default(DateTime) for value types if empty, which is 0001-01-01.
            // Let's fix that if strictly needed, but DTO allows null.
            if (stats.LastVisitDate == default(DateTime))
            {
                stats.LastVisitDate = null;
            }

            return stats;
        }
    }
}
