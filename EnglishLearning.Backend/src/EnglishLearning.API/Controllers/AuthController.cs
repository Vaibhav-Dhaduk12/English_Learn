using EnglishLearning.Application.DTOs;
using EnglishLearning.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EnglishLearning.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public sealed class AuthController(IAuthService authService) : ControllerBase
{
    [HttpPost("register")]
    public async Task<ActionResult<ApiResponse<AuthResponseDto>>> Register([FromBody] RegisterUserDto request, CancellationToken cancellationToken)
    {
        try
        {
            var result = await authService.RegisterAsync(request, cancellationToken);
            return Ok(ApiResponse<AuthResponseDto>.Ok(result));
        }
        catch (InvalidOperationException ex)
        {
            return Conflict(ApiResponse<AuthResponseDto>.Error(ex.Message));
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ApiResponse<AuthResponseDto>.Error(ex.Message));
        }
    }

    [HttpPost("login")]
    [AllowAnonymous]
    public async Task<ActionResult<ApiResponse<AuthResponseDto>>> Login([FromBody] LoginUserDto request, CancellationToken cancellationToken)
    {
        try
        {
            var result = await authService.LoginAsync(request, cancellationToken);
            return Ok(ApiResponse<AuthResponseDto>.Ok(result));
        }
        catch (UnauthorizedAccessException ex)
        {
            return Unauthorized(ApiResponse<AuthResponseDto>.Error(ex.Message));
        }
        catch (ArgumentException ex)
        {
            return BadRequest(ApiResponse<AuthResponseDto>.Error(ex.Message));
        }
    }

    [HttpPost("refresh-token")]
    [AllowAnonymous]
    public async Task<ActionResult<ApiResponse<AuthResponseDto>>> RefreshToken([FromBody] RefreshTokenDto request, CancellationToken cancellationToken)
    {
        try
        {
            var result = await authService.RefreshTokenAsync(request.RefreshToken, cancellationToken);
            return Ok(ApiResponse<AuthResponseDto>.Ok(result));
        }
        catch (NotImplementedException)
        {
            return StatusCode(501, ApiResponse<AuthResponseDto>.Error("Refresh token not implemented"));
        }
    }

    [HttpGet("validate")]
    [AllowAnonymous]
    public async Task<ActionResult<ApiResponse<bool>>> ValidateToken([FromQuery] string token, CancellationToken cancellationToken)
    {
        var isValid = await authService.ValidateTokenAsync(token, cancellationToken);
        return Ok(ApiResponse<bool>.Ok(isValid));
    }
}

public sealed class RefreshTokenDto
{
    public string RefreshToken { get; set; } = string.Empty;
}
