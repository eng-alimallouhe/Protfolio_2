using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;
using backEndLayer.Infrastructure.Persistence;

namespace backEndLayer.Infrastructure.Repositories
{
    public class ServiceRepository : RepositoryBase<Service>, IServiceRepository
    {
        public ServiceRepository(AppDbContext dbContext) : base(dbContext)
        {
        }
    }
}
