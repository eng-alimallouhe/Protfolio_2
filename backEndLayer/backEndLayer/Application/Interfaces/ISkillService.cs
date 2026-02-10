using backEndLayer.Application.DTOs.Skill;

namespace backEndLayer.Application.Interfaces
{
    public interface ISkillService
    {
        Task<IEnumerable<SkillResponseDto>> GetAllAsync();
        Task<SkillResponseDto?> GetByIdAsync(int id);
        Task<SkillResponseDto> CreateAsync(SkillCreateDto createDto);
        Task UpdateAsync(int id, SkillUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
