using backEndLayer.Application.DTOs.Education;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class EducationService : IEducationService
    {
        private readonly IRepository<Education> _repository;

        public EducationService(IRepository<Education> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<EducationResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<EducationResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<EducationResponseDto> CreateAsync(EducationCreateDto createDto)
        {
            var entity = new Education
            {
                InstitutionName = createDto.InstitutionName,
                Degree = createDto.Degree,
                FieldOfStudy = createDto.FieldOfStudy,
                StartDate = createDto.StartDate,
                EndDate = createDto.EndDate
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, EducationUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Education with id {id} not found.");
            }

            entity.InstitutionName = updateDto.InstitutionName;
            entity.Degree = updateDto.Degree;
            entity.FieldOfStudy = updateDto.FieldOfStudy;
            entity.StartDate = updateDto.StartDate;
            entity.EndDate = updateDto.EndDate;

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

        private static EducationResponseDto MapToDto(Education entity)
        {
            return new EducationResponseDto
            {
                Id = entity.Id,
                InstitutionName = entity.InstitutionName,
                Degree = entity.Degree,
                FieldOfStudy = entity.FieldOfStudy,
                StartDate = entity.StartDate,
                EndDate = entity.EndDate
            };
        }
    }
}
