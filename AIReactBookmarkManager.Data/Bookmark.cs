using System.ComponentModel.DataAnnotations;

namespace AIReactBookmarkManager.Data;

public class Bookmark
{
    public int Id { get; set; }
    [Required] public string Title { get; set; }
    [Required] public string Url { get; set; }
    public int AppUserId { get; set; }
    public AppUser AppUser { get; set; }
}
