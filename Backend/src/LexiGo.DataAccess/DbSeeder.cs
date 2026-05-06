using LexiGo.DataAccess.Context;
using LexiGo.DataAccess.Entities;
using BCrypt.Net;

namespace LexiGo.DataAccess;

public static class DbSeeder
{
    public static async Task SeedAsync(LexiGoDbContext context)
    {
        if (!context.Users.Any())
        {
            var adminId = Guid.NewGuid();
            var admin = new User
            {
                Id = adminId,
                Email = "admin@lexigo.com",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("Password123"),
                Role = "super_admin"
            };

            var profile = new UserProfile
            {
                UserId = adminId,
                FullName = "LexiGo Super Admin",
                AvatarUrl = "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"
            };

            var stats = new UserStats
            {
                UserId = adminId,
                Level = "C2",
                XP = 9999,
                Coin = 9999,
                Streak = 1
            };

            await context.Users.AddAsync(admin);
            await context.UserProfiles.AddAsync(profile);
            await context.UserStats.AddAsync(stats);
            await context.SaveChangesAsync();
        }
    }
}
