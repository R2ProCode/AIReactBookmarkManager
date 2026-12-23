using System.ComponentModel.DataAnnotations;

namespace AIReactBookmarkManager.Web.Models;

public class AddBookmarkRequest
{
    [Required, StringLength(200)] public string Title { get; set; }
    [Required, StringLength(2000)] public string Url { get; set; }
}

public class UpdateTitleRequest
{
    [Required, StringLength(200)] public string Title { get; set; }
}

public record BookmarkResponse(int Id, string Title, string Url);
