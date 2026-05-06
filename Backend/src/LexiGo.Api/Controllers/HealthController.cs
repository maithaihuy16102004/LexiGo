using Microsoft.AspNetCore.Mvc;

namespace LexiGo.Api.Controllers;

[ApiController]
[Route("api")]
public class HealthController : ControllerBase
{
    [HttpGet]
    public IActionResult Get()
    {
        return Ok(new { status = "LexiGo API is running", version = "1.0.0" });
    }
}
