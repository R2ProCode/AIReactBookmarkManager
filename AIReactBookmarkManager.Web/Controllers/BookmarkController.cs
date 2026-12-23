using System.Security.Claims;
using AIReactBookmarkManager.Data;
using AIReactBookmarkManager.Web.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace AIReactBookmarkManager.Web.Controllers;

[ApiController]
[Route("api/bookmarks")]
public class BookmarkController(BookmarkRepository bookmarks) : ControllerBase
{
    private int UserId => int.Parse(User.FindFirstValue(ClaimTypes.NameIdentifier)!);

    [HttpGet("top")]
    public async Task<IActionResult> Top() => Ok(await bookmarks.TopAsync());

    [Authorize]
    [HttpGet]
    public async Task<IActionResult> Mine() =>
        Ok((await bookmarks.ForUserAsync(UserId)).Select(ToResponse));

    [Authorize]
    [HttpPost]
    public async Task<ActionResult<BookmarkResponse>> Add(AddBookmarkRequest request)
    {
        if (!Uri.TryCreate(request.Url.Trim(), UriKind.Absolute, out var uri) ||
            (uri.Scheme != Uri.UriSchemeHttp && uri.Scheme != Uri.UriSchemeHttps) ||
            string.IsNullOrEmpty(uri.Host) || !string.IsNullOrEmpty(uri.UserInfo))
            return BadRequest(new { message = "Enter a valid HTTP or HTTPS URL." });

        var bookmark = new Bookmark
        {
            Title = request.Title.Trim(),
            Url = request.Url.Trim(),
            AppUserId = UserId
        };
        await bookmarks.AddAsync(bookmark);
        return StatusCode(StatusCodes.Status201Created, ToResponse(bookmark));
    }

    [Authorize]
    [HttpPut("{id:int}/title")]
    public async Task<IActionResult> UpdateTitle(int id, UpdateTitleRequest request) =>
        await bookmarks.UpdateTitleAsync(id, UserId, request.Title.Trim()) ? NoContent() : NotFound();

    [Authorize]
    [HttpDelete("{id:int}")]
    public async Task<IActionResult> Delete(int id) =>
        await bookmarks.DeleteAsync(id, UserId) ? NoContent() : NotFound();

    private static BookmarkResponse ToResponse(Bookmark bookmark) =>
        new(bookmark.Id, bookmark.Title, bookmark.Url);
}
