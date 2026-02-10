using backEndLayer.Domain.Interfaces;
using backEndLayer.Infrastructure.Persistence;
using backEndLayer.Infrastructure.Repositories;
using backEndLayer.Infrastructure.Email;
using backEndLayer.Application.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace backEndLayer.Infrastructure
{
    public static class InfrastructureServiceRegistration
    {
        public static IServiceCollection AddInfrastructureServices(this IServiceCollection services, IConfiguration configuration)
        {
            services.AddDbContext<AppDbContext>(options =>
                options.UseSqlServer(configuration.GetConnectionString("DefaultConnection")));

            services.AddScoped(typeof(IRepository<>), typeof(RepositoryBase<>));
            services.AddScoped<ISiteVisitRepository, SiteVisitRepository>();
            services.AddScoped<IServiceRepository, ServiceRepository>();
            services.AddScoped<IEmailService, EmailService>();

            return services;
        }
    }
}
