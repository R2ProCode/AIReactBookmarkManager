using Microsoft.EntityFrameworkCore;

namespace AIReactBookmarkManager.Data;

public class BookmarkRepository(AIReactBookmarkManagerDataContext context)
{
    public Task<List<Bookmark>> ForUserAsync(int userId) =>
        context.Bookmarks.AsNoTracking().Where(b => b.AppUserId == userId)
            .OrderByDescending(b => b.Id).ToListAsync();

    public Task<List<TopBookmark>> TopAsync() =>
        context.Bookmarks.AsNoTracking().GroupBy(b => b.Url)
            .Select(g => new { Url = g.Key, Count = g.Count() })
            .OrderByDescending(g => g.Count).ThenBy(g => g.Url).Take(5)
            .Select(g => new TopBookmark(g.Url, g.Count)).ToListAsync();

    public async Task AddAsync(Bookmark bookmark)
    {
        context.Bookmarks.Add(bookmark);
        await context.SaveChangesAsync();
    }

    public async Task<bool> UpdateTitleAsync(int id, int userId, string title)
    {
        return await context.Bookmarks.Where(b => b.Id == id && b.AppUserId == userId)
            .ExecuteUpdateAsync(setters => setters.SetProperty(b => b.Title, title)) > 0;
    }

    public async Task<bool> DeleteAsync(int id, int userId)
    {
        return await context.Bookmarks.Where(b => b.Id == id && b.AppUserId == userId)
            .ExecuteDeleteAsync() > 0;
    }
}

public record TopBookmark(string Url, int Count);
