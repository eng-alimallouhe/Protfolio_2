using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;
using backEndLayer.Infrastructure.Persistence;
using Microsoft.EntityFrameworkCore;

namespace backEndLayer.Infrastructure.Repositories
{
    public class SiteVisitRepository : ISiteVisitRepository
    {
        private readonly AppDbContext _context;

        public SiteVisitRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<SiteVisit?> GetByIpAsync(string ipAddress)
        {
            return await _context.SiteVisits.FirstOrDefaultAsync(v => v.IpAddress == ipAddress);
        }

        public async Task AddAsync(SiteVisit siteVisit)
        {
            await _context.SiteVisits.AddAsync(siteVisit);
            await _context.SaveChangesAsync();
        }

        public async Task UpdateAsync(SiteVisit siteVisit)
        {
            _context.SiteVisits.Update(siteVisit);
            await _context.SaveChangesAsync();
        }
    }
}
