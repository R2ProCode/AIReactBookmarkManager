using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace AIReactBookmarkManager.Data;

public class AppUser
{
    public int Id { get; set; }
    [Required] public string FirstName { get; set; }
    [Required] public string LastName { get; set; }
    [Required] public string Email { get; set; }
    [Required, JsonIgnore] public string PasswordHash { get; set; }
    public ICollection<Bookmark> Bookmarks { get; set; } = new List<Bookmark>();
}
