using backEndLayer.Application.DTOs.Experience;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class ExperienceService : IExperienceService
    {
        private readonly IRepository<Experience> _repository;

        public ExperienceService(IRepository<Experience> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<ExperienceResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<ExperienceResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<ExperienceResponseDto> CreateAsync(ExperienceCreateDto createDto)
        {
            var entity = new Experience
            {
                CompanyName = createDto.CompanyName,
                Position = createDto.Position,
                Description = createDto.Description,
                StartDate = createDto.StartDate,
                EndDate = createDto.EndDate,
                IsCurrent = createDto.IsCurrent
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, ExperienceUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Experience with id {id} not found.");
            }

            entity.CompanyName = updateDto.CompanyName;
            entity.Position = updateDto.Position;
            entity.Description = updateDto.Description;
            entity.StartDate = updateDto.StartDate;
            entity.EndDate = updateDto.EndDate;
            entity.IsCurrent = updateDto.IsCurrent;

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

        private static ExperienceResponseDto MapToDto(Experience entity)
        {
            return new ExperienceResponseDto
            {
                Id = entity.Id,
                CompanyName = entity.CompanyName,
                Position = entity.Position,
                Description = entity.Description,
                StartDate = entity.StartDate,
                EndDate = entity.EndDate,
                IsCurrent = entity.IsCurrent
            };
        }
    }
}
