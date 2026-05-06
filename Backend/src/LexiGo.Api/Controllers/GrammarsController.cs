using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using LexiGo.DataAccess.Context;
using LexiGo.DataAccess.Entities;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
public class GrammarsController : ControllerBase
{
    private readonly LexiGoDbContext _context;

    public GrammarsController(LexiGoDbContext context)
    {
        _context = context;
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        return Ok(await _context.Grammars.ToListAsync());
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var grammar = await _context.Grammars.FindAsync(id);
        if (grammar == null) return NotFound();
        return Ok(grammar);
    }

    [HttpPost]
    public async Task<IActionResult> Create(Grammar grammar)
    {
        _context.Grammars.Add(grammar);
        await _context.SaveChangesAsync();
        return CreatedAtAction(nameof(GetById), new { id = grammar.Id }, grammar);
    }
}
