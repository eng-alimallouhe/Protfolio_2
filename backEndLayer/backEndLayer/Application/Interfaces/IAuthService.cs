using backEndLayer.Application.DTOs.Auth;

namespace backEndLayer.Application.Interfaces
{
    public interface IAuthService
    {
        Task<AuthResponseDto?> LoginAsync(LoginRequestDto request);
    }
}
