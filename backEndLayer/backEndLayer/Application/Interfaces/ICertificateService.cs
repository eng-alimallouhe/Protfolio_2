using backEndLayer.Application.DTOs.Certificate;

namespace backEndLayer.Application.Interfaces
{
    public interface ICertificateService
    {
        Task<IEnumerable<CertificateResponseDto>> GetAllAsync();
        Task<CertificateResponseDto?> GetByIdAsync(int id);
        Task<CertificateResponseDto> CreateAsync(CertificateCreateDto createDto);
        Task UpdateAsync(int id, CertificateUpdateDto updateDto);
        Task DeleteAsync(int id);
    }
}
