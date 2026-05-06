using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;
using LexiGo.DataAccess.Entities;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentsController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public PaymentsController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetHistory()
    {
        var history = await _context.Payments
            .Include(p => p.User)
            .OrderByDescending(p => p.CreatedAt)
            .ToListAsync();
        return Ok(history);
    }

    [HttpPost]
    public async Task<IActionResult> Create(Payment payment)
    {
        payment.Status = "pending";
        _context.Payments.Add(payment);
        await _context.SaveChangesAsync();
        return Ok(payment);
    }
}
