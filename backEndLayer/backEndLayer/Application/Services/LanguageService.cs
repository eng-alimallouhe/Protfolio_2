using backEndLayer.Application.DTOs.Language;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class LanguageService : ILanguageService
    {
        private readonly IRepository<Language> _repository;

        public LanguageService(IRepository<Language> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<LanguageResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<LanguageResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<LanguageResponseDto> CreateAsync(LanguageCreateDto createDto)
        {
            var entity = new Language
            {
                Name = createDto.Name,
                Level = createDto.Level
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, LanguageUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Language with id {id} not found.");
            }

            entity.Name = updateDto.Name;
            entity.Level = updateDto.Level;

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

        private static LanguageResponseDto MapToDto(Language entity)
        {
            return new LanguageResponseDto
            {
                Id = entity.Id,
                Name = entity.Name,
                Level = entity.Level
            };
        }
    }
}
