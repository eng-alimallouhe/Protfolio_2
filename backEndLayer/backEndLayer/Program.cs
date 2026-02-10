
using backEndLayer.Infrastructure;

namespace backEndLayer
{
    public class Program
    {
        public static void Main(string[] args)
        {
            var builder = WebApplication.CreateBuilder(args);

            // Add services to the container.

            builder.Services.AddControllers();
            builder.Services.AddInfrastructureServices(builder.Configuration);

            // Register Auth Service
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IAuthService, backEndLayer.Infrastructure.Authentication.AuthService>();

            // Register Application Services
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IGeneralInfoService, backEndLayer.Application.Services.GeneralInfoService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.ILanguageService, backEndLayer.Application.Services.LanguageService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.ISkillService, backEndLayer.Application.Services.SkillService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IProjectService, backEndLayer.Application.Services.ProjectService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IExperienceService, backEndLayer.Application.Services.ExperienceService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IEducationService, backEndLayer.Application.Services.EducationService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.ICertificateService, backEndLayer.Application.Services.CertificateService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.ISiteVisitService, backEndLayer.Application.Services.SiteVisitService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IDashboardService, backEndLayer.Application.Services.DashboardService>();
            builder.Services.AddScoped<backEndLayer.Application.Interfaces.IServiceService, backEndLayer.Application.Services.ServiceService>();

            builder.Services.AddHttpContextAccessor(); // Required for extracting IP and User-Agent


            // Configure JWT Authentication
            builder.Services.AddAuthentication(options =>
            {
                options.DefaultAuthenticateScheme = Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme;
                options.DefaultChallengeScheme = Microsoft.AspNetCore.Authentication.JwtBearer.JwtBearerDefaults.AuthenticationScheme;
            })
            .AddJwtBearer(options =>
            {
                options.TokenValidationParameters = new Microsoft.IdentityModel.Tokens.TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = builder.Configuration["JwtSettings:Issuer"],
                    ValidAudience = builder.Configuration["JwtSettings:Audience"],
                    IssuerSigningKey = new Microsoft.IdentityModel.Tokens.SymmetricSecurityKey(System.Text.Encoding.UTF8.GetBytes(builder.Configuration["JwtSettings:Secret"]!))
                };
            });

            // Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
            builder.Services.AddOpenApi();

            builder.Services.AddCors(options =>
            {
                options.AddPolicy("AllowAngularApp",
                    policy => policy
                        .WithOrigins("http://localhost:4200")
                        .AllowAnyHeader()
                        .AllowAnyMethod()
                        .AllowCredentials()
                );
            });

            var app = builder.Build();

            app.UseCors("AllowAngularApp");


            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.MapOpenApi();
            }

            app.UseHttpsRedirection();

            app.UseAuthentication();
            app.UseAuthorization();


            app.MapControllers();

            app.Run();
        }
    }
}
