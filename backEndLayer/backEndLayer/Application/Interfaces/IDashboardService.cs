using backEndLayer.Application.DTOs;

namespace backEndLayer.Application.Interfaces
{
    public interface IDashboardService
    {
        Task<DashboardStatsDto> GetDashboardStatsAsync();
    }
}
