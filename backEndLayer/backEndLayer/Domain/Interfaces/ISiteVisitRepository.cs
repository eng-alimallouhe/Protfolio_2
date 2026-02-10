using backEndLayer.Domain.Entities;

namespace backEndLayer.Domain.Interfaces
{
    public interface ISiteVisitRepository
    {
        Task<SiteVisit?> GetByIpAsync(string ipAddress);
        Task AddAsync(SiteVisit siteVisit);
        Task UpdateAsync(SiteVisit siteVisit);
    }
}
