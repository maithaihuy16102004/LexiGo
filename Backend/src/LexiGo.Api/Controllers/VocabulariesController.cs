using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;
using LexiGo.DataAccess.Entities;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VocabulariesController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public VocabulariesController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetList([FromQuery] string? search, [FromQuery] string? level)
    {
        var query = _context.Vocabularies.AsQueryable();
        if (!string.IsNullOrEmpty(search)) query = query.Where(v => v.Word.Contains(search));
        if (!string.IsNullOrEmpty(level)) query = query.Where(v => v.Level == level);
        
        return Ok(await query.ToListAsync());
    }

    [HttpPost]
    public async Task<IActionResult> Create(Vocabulary vocab)
    {
        _context.Vocabularies.Add(vocab);
        await _context.SaveChangesAsync();
        return Ok(vocab);
    }
}
