using Microsoft.EntityFrameworkCore.Design;
using Microsoft.Extensions.Configuration;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace AIReactBookmarkManager.Data;

public class AIReactBookmarkManagerDataContextFactory : IDesignTimeDbContextFactory<AIReactBookmarkManagerDataContext>
{
    public AIReactBookmarkManagerDataContext CreateDbContext(string[] args)
    {
        var config = new ConfigurationBuilder()
           .SetBasePath(Path.Combine(Directory.GetCurrentDirectory(), 
           $"..{Path.DirectorySeparatorChar}AIReactBookmarkManager.Web"))
           .AddJsonFile("appsettings.json")
           .AddJsonFile("appsettings.local.json", optional: true, reloadOnChange: true).Build();

        return new AIReactBookmarkManagerDataContext(config.GetConnectionString("ConStr"));
    }
}