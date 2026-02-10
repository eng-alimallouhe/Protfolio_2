using backEndLayer.Application.DTOs.Service;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class ServiceService : IServiceService
    {
        private readonly IServiceRepository _repository;

        public ServiceService(IServiceRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<ServiceResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<ServiceResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<ServiceResponseDto> CreateAsync(ServiceCreateDto createDto)
        {
            var entity = new Service
            {
                EnName = createDto.EnName,
                ArName = createDto.ArName,
                Icon = createDto.Icon
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, ServiceUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Service with id {id} not found.");
            }

            entity.EnName = updateDto.EnName;
            entity.ArName = updateDto.ArName;
            entity.Icon = updateDto.Icon;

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

        private static ServiceResponseDto MapToDto(Service entity)
        {
            return new ServiceResponseDto
            {
                Id = entity.Id,
                EnName = entity.EnName,
                ArName = entity.ArName,
                Icon = entity.Icon
            };
        }
    }
}
