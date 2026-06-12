using EnglishLearning.Application.DTOs;
using EnglishLearning.Domain.Entities;

namespace EnglishLearning.Application.Interfaces;

public interface IAuthService
{
    Task<AuthResponseDto> RegisterAsync(RegisterUserDto request, CancellationToken cancellationToken = default);
    Task<AuthResponseDto> LoginAsync(LoginUserDto request, CancellationToken cancellationToken = default);
    Task<AuthResponseDto> RefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default);
    Task<bool> ValidateTokenAsync(string token, CancellationToken cancellationToken = default);
}
