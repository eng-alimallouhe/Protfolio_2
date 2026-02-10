using backEndLayer.Application.DTOs.GeneralInfo;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class GeneralInfoService : IGeneralInfoService
    {
        private readonly IRepository<GeneralInfo> _repository;

        public GeneralInfoService(IRepository<GeneralInfo> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<GeneralInfoResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<GeneralInfoResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<GeneralInfoResponseDto> CreateAsync(GeneralInfoCreateDto createDto)
        {
            var entity = new GeneralInfo
            {
                EnFullName = createDto.EnFullName,
                ArFullName = createDto.ArFullName,
                EnTitle = createDto.EnTitle,
                ArTitle = createDto.ArTitle,
                EnShortDescription = createDto.EnShortDescription,
                ArShortDescription = createDto.ArShortDescription,
                EnLocation = createDto.EnLocation,
                ArLocation = createDto.ArLocation
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, GeneralInfoUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"GeneralInfo with id {id} not found.");
            }

            entity.EnFullName = updateDto.EnFullName;
            entity.ArFullName = updateDto.ArFullName;
            entity.EnTitle = updateDto.EnTitle;
            entity.ArTitle = updateDto.ArTitle;
            entity.EnShortDescription = updateDto.EnShortDescription;
            entity.ArShortDescription = updateDto.ArShortDescription;
            entity.EnLocation = updateDto.EnLocation;
            entity.ArLocation = updateDto.ArLocation;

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

        private static GeneralInfoResponseDto MapToDto(GeneralInfo entity)
        {
            return new GeneralInfoResponseDto
            {
                Id = entity.Id,
                EnFullName = entity.EnFullName,
                ArFullName = entity.ArFullName,
                EnTitle = entity.EnTitle,
                ArTitle = entity.ArTitle,
                EnShortDescription = entity.EnShortDescription,
                ArShortDescription = entity.ArShortDescription,
                EnLocation = entity.EnLocation,
                ArLocation = entity.ArLocation
            };
        }
    }
}
