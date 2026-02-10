using backEndLayer.Application.DTOs.GeneralInfo;

namespace backEndLayer.Application.Interfaces
{
    public interface IGeneralInfoService
    {
        Task<IEnumerable<GeneralInfoResponseDto>> GetAllAsync();
        Task<GeneralInfoResponseDto?> GetByIdAsync(int id);
        Task<GeneralInfoResponseDto> CreateAsync(GeneralInfoCreateDto createDto);
        Task UpdateAsync(int id, GeneralInfoUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
