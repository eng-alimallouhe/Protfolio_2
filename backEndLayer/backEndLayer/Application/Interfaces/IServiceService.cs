using backEndLayer.Application.DTOs.Service;

namespace backEndLayer.Application.Interfaces
{
    public interface IServiceService
    {
        Task<IEnumerable<ServiceResponseDto>> GetAllAsync();
        Task<ServiceResponseDto?> GetByIdAsync(int id);
        Task<ServiceResponseDto> CreateAsync(ServiceCreateDto createDto);
        Task UpdateAsync(int id, ServiceUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
