using backEndLayer.Application.DTOs.Project;

namespace backEndLayer.Application.Interfaces
{
    public interface IProjectService
    {
        Task<IEnumerable<ProjectResponseDto>> GetAllAsync();
        Task<ProjectResponseDto?> GetByIdAsync(int id);
        Task<ProjectResponseDto> CreateAsync(ProjectCreateDto createDto);
        Task UpdateAsync(int id, ProjectUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
