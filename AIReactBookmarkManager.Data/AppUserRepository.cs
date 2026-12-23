using Microsoft.EntityFrameworkCore;

namespace AIReactBookmarkManager.Data;

public class AppUserRepository(AIReactBookmarkManagerDataContext context)
{
    public Task<AppUser> FindByEmailAsync(string email) =>
        context.Users.AsNoTracking().SingleOrDefaultAsync(user => user.Email == email);

    public Task<AppUser> FindByIdAsync(int id) =>
        context.Users.AsNoTracking().SingleOrDefaultAsync(user => user.Id == id);

    public async Task AddAsync(AppUser user)
    {
        context.Users.Add(user);
        await context.SaveChangesAsync();
    }
}
