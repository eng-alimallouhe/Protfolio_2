using backEndLayer.Application.DTOs.Education;

namespace backEndLayer.Application.Interfaces
{
    public interface IEducationService
    {
        Task<IEnumerable<EducationResponseDto>> GetAllAsync();
        Task<EducationResponseDto?> GetByIdAsync(int id);
        Task<EducationResponseDto> CreateAsync(EducationCreateDto createDto);
        Task UpdateAsync(int id, EducationUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
