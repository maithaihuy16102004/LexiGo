using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;
using LexiGo.DataAccess.Entities;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class UserProgressController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public UserProgressController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpGet("{userId}")]
    public async Task<IActionResult> GetProgress(Guid userId)
    {
        var progress = await _context.UserProgress
            .Where(p => p.UserId == userId)
            .Include(p => p.Lesson)
            .ToListAsync();
        return Ok(progress);
    }

    [HttpPost("complete-lesson")]
    public async Task<IActionResult> CompleteLesson(UserProgress progress)
    {
        progress.Status = "completed";
        _context.UserProgress.Add(progress);
        
        // Cập nhật XP/Coins vào UserStats
        var stats = await _context.UserStats.FirstOrDefaultAsync(s => s.UserId == progress.UserId);
        if (stats != null)
        {
            stats.XP += 10;
            stats.Coin += 5;
        }

        await _context.SaveChangesAsync();
        return Ok(new { progress, stats });
    }
}
