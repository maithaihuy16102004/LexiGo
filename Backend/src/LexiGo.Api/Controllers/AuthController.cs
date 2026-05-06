using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;
using BCrypt.Net;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AuthController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public AuthController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpPost("login")]
    public async Task<IActionResult> Login([FromBody] LoginRequest request)
    {
        var user = await _context.Users
            .Include(u => u.Profile)
            .FirstOrDefaultAsync(u => u.Email == request.Email);

        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
        {
            return Unauthorized(new { message = "Email hoặc mật khẩu không đúng" });
        }

        // Trong thực tế sẽ trả về JWT Token ở đây. 
        // Hiện tại trả về thông tin user để frontend mockup.
        return Ok(new
        {
            user = new
            {
                user.Id,
                user.Email,
                user.Role,
                FullName = user.Profile?.FullName,
                user.Profile?.AvatarUrl
            },
            token = "dummy-jwt-token" // Sẽ thay thế bằng JWT thật sau
        });
    }
}

public class LoginRequest
{
    public string Email { get; set; } = null!;
    public string Password { get; set; } = null!;
}
