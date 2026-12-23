using System.Security.Claims;
using System.Text;
using AIReactBookmarkManager.Data;
using AIReactBookmarkManager.Web.Models;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace AIReactBookmarkManager.Web.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AppUserRepository users) : ControllerBase
{
    [HttpPost("signup")]
    public async Task<ActionResult<UserResponse>> SignUp(SignUpRequest request)
    {
        if (Encoding.UTF8.GetByteCount(request.Password) > 72)
            return BadRequest(new { message = "Password must be at most 72 UTF-8 bytes." });
        var email = request.Email.Trim().ToLowerInvariant();
        if (await users.FindByEmailAsync(email) != null)
            return Conflict(new { message = "An account with this email already exists." });

        var user = new AppUser
        {
            FirstName = request.FirstName.Trim(),
            LastName = request.LastName.Trim(),
            Email = email,
            PasswordHash = BCrypt.Net.BCrypt.HashPassword(request.Password)
        };
        try
        {
            await users.AddAsync(user);
        }
        catch (DbUpdateException ex) when (ex.InnerException is SqlException sql && sql.Number is 2601 or 2627)
        {
            return Conflict(new { message = "An account with this email already exists." });
        }
        return StatusCode(StatusCodes.Status201Created, UserResponse.From(user));
    }

    [HttpPost("signin")]
    public async Task<ActionResult<UserResponse>> SignIn(SignInRequest request)
    {
        if (Encoding.UTF8.GetByteCount(request.Password) > 72)
            return Unauthorized(new { message = "Invalid email or password." });
        var user = await users.FindByEmailAsync(request.Email.Trim().ToLowerInvariant());
        if (user == null || !BCrypt.Net.BCrypt.Verify(request.Password, user.PasswordHash))
            return Unauthorized(new { message = "Invalid email or password." });

        var identity = new ClaimsIdentity(
            new[] { new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()) },
            CookieAuthenticationDefaults.AuthenticationScheme);
        await HttpContext.SignInAsync(CookieAuthenticationDefaults.AuthenticationScheme,
            new ClaimsPrincipal(identity));
        return UserResponse.From(user);
    }

    [Authorize]
    [HttpGet("me")]
    public async Task<ActionResult<UserResponse>> Me()
    {
        if (!int.TryParse(User.FindFirstValue(ClaimTypes.NameIdentifier), out var id))
            return Unauthorized();
        var user = await users.FindByIdAsync(id);
        return user == null ? Unauthorized() : UserResponse.From(user);
    }

    [HttpPost("logout")]
    public async Task<IActionResult> Logout()
    {
        await HttpContext.SignOutAsync(CookieAuthenticationDefaults.AuthenticationScheme);
        return NoContent();
    }
}
