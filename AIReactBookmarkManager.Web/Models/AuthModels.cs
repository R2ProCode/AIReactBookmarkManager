using System.ComponentModel.DataAnnotations;
using AIReactBookmarkManager.Data;

namespace AIReactBookmarkManager.Web.Models;

public class SignUpRequest
{
    [Required, StringLength(100)] public string FirstName { get; set; }
    [Required, StringLength(100)] public string LastName { get; set; }
    [Required, EmailAddress, StringLength(254)] public string Email { get; set; }
    [Required, MinLength(8), StringLength(72)] public string Password { get; set; }
}

public class SignInRequest
{
    [Required, EmailAddress, StringLength(254)] public string Email { get; set; }
    [Required, StringLength(72)] public string Password { get; set; }
}

public record UserResponse(int Id, string FirstName, string LastName, string Email)
{
    public static UserResponse From(AppUser user) =>
        new(user.Id, user.FirstName, user.LastName, user.Email);
}
