using backEndLayer.Application.DTOs.Certificate;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class CertificateService : ICertificateService
    {
        private readonly IRepository<Certificate> _repository;

        public CertificateService(IRepository<Certificate> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<CertificateResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<CertificateResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<CertificateResponseDto> CreateAsync(CertificateCreateDto createDto)
        {
            var entity = new Certificate
            {
                Name = createDto.Name,
                Issuer = createDto.Issuer,
                IssueDate = createDto.IssueDate,
                Description = createDto.Description,
                CertificateUrl = createDto.CertificateUrl
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, CertificateUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Certificate with id {id} not found.");
            }

            entity.Name = updateDto.Name;
            entity.Issuer = updateDto.Issuer;
            entity.IssueDate = updateDto.IssueDate;
            entity.Description = updateDto.Description;
            entity.CertificateUrl = updateDto.CertificateUrl;

            await _repository.UpdateAsync(entity);
        }

        public async Task DeleteAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity != null)
            {
                await _repository.DeleteAsync(entity);
            }
        }

        private static CertificateResponseDto MapToDto(Certificate entity)
        {
            return new CertificateResponseDto
            {
                Id = entity.Id,
                Name = entity.Name,
                Issuer = entity.Issuer,
                IssueDate = entity.IssueDate,
                Description = entity.Description,
                CertificateUrl = entity.CertificateUrl
            };
        }
    }
}
