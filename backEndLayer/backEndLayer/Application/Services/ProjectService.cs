using backEndLayer.Application.DTOs.Project;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;

namespace backEndLayer.Application.Services
{
    public class ProjectService : IProjectService
    {
        private readonly IRepository<Project> _repository;

        public ProjectService(IRepository<Project> repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<ProjectResponseDto>> GetAllAsync()
        {
            var entities = await _repository.GetAllAsync();
            return entities.Select(MapToDto);
        }

        public async Task<ProjectResponseDto?> GetByIdAsync(int id)
        {
            var entity = await _repository.GetByIdAsync(id);
            return entity == null ? null : MapToDto(entity);
        }

        public async Task<ProjectResponseDto> CreateAsync(ProjectCreateDto createDto)
        {
            var entity = new Project
            {
                Title = createDto.Title,
                Description = createDto.Description,
                GitHubUrl = createDto.GitHubUrl,
                DemoUrl = createDto.DemoUrl,
                TechnologiesUsed = createDto.TechnologiesUsed
            };

            var createdEntity = await _repository.AddAsync(entity);
            return MapToDto(createdEntity);
        }

        public async Task UpdateAsync(int id, ProjectUpdateDto updateDto)
        {
            var entity = await _repository.GetByIdAsync(id);
            if (entity == null)
            {
                throw new KeyNotFoundException($"Project with id {id} not found.");
            }

            entity.Title = updateDto.Title;
            entity.Description = updateDto.Description;
            entity.GitHubUrl = updateDto.GitHubUrl;
            entity.DemoUrl = updateDto.DemoUrl;
            entity.TechnologiesUsed = updateDto.TechnologiesUsed;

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

        private static ProjectResponseDto MapToDto(Project entity)
        {
            return new ProjectResponseDto
            {
                Id = entity.Id,
                Title = entity.Title,
                Description = entity.Description,
                GitHubUrl = entity.GitHubUrl,
                DemoUrl = entity.DemoUrl,
                TechnologiesUsed = entity.TechnologiesUsed
            };
        }
    }
}
