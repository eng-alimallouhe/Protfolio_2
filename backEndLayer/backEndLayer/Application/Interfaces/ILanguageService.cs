using backEndLayer.Application.DTOs.Language;

namespace backEndLayer.Application.Interfaces
{
    public interface ILanguageService
    {
        Task<IEnumerable<LanguageResponseDto>> GetAllAsync();
        Task<LanguageResponseDto?> GetByIdAsync(int id);
        Task<LanguageResponseDto> CreateAsync(LanguageCreateDto createDto);
        Task UpdateAsync(int id, LanguageUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
