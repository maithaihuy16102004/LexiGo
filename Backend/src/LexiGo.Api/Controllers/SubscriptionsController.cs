using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;
using LexiGo.DataAccess.Entities;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class SubscriptionsController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public SubscriptionsController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetUserSubscription(Guid userId)
    {
        var sub = await _context.Subscriptions
            .OrderByDescending(s => s.EndDate)
            .FirstOrDefaultAsync(s => s.UserId == userId);
        return Ok(sub);
    }

    [HttpPost]
    public async Task<IActionResult> Create(Subscription sub)
    {
        _context.Subscriptions.Add(sub);
        await _context.SaveChangesAsync();
        return Ok(sub);
    }
}
