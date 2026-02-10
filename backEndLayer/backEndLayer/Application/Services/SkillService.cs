using backEndLayer.Application.DTOs.Skill;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class SkillService : ISkillService
    {
        private readonly IRepository<Skill> _repository;

        public SkillService(IRepository<Skill> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<SkillResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<SkillResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<SkillResponseDto> CreateAsync(SkillCreateDto createDto)
        {
            var entity = new Skill
            {
                Name = createDto.Name,
                Level = createDto.Level
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, SkillUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Skill with id {id} not found.");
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

        private static SkillResponseDto MapToDto(Skill entity)
        {
            return new SkillResponseDto
            {
                Id = entity.Id,
                Name = entity.Name,
                Level = entity.Level
            };
        }
    }
}
