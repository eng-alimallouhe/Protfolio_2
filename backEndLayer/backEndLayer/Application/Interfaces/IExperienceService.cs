using backEndLayer.Application.DTOs.Experience;

namespace backEndLayer.Application.Interfaces
{
    public interface IExperienceService
    {
        Task<IEnumerable<ExperienceResponseDto>> GetAllAsync();
        Task<ExperienceResponseDto?> GetByIdAsync(int id);
        Task<ExperienceResponseDto> CreateAsync(ExperienceCreateDto createDto);
        Task UpdateAsync(int id, ExperienceUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
