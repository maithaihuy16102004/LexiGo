using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class DashboardController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public DashboardController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpGet("stats")]
    public async Task<IActionResult> GetStats()
    {
        var totalUsers = await _context.Users.CountAsync();
        var totalRevenue = await _context.Payments.Where(p => p.Status == "completed").SumAsync(p => p.Amount);
        var activeSubscriptions = await _context.Subscriptions.CountAsync(s => s.Status == "active");
        var completedLessons = await _context.UserProgress.CountAsync(p => p.Status == "completed");

        return Ok(new
        {
            totalUsers,
            totalRevenue,
            activeSubscriptions,
            completedLessons,
            growth = 12.5 // Mock growth percentage
        });
    }

    [HttpGet("recent-activity")]
    public async Task<IActionResult> GetRecentActivity()
    {
        var activities = await _context.UserEvents
            .Include(e => e.User)
            .OrderByDescending(e => e.CreatedAt)
            .Take(10)
            .Select(e => new
            {
                e.Id,
                e.User.Email,
                e.EventType,
                e.Value,
                e.CreatedAt
            })
            .ToListAsync();

        return Ok(activities);
    }
}
