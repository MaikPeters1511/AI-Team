using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace App.Api.Controllers;

[Authorize]
[ApiController]
[Route("api/[controller]")]
public class [Name]Controller : ControllerBase
{
    [HttpGet]
    public IActionResult Get() => Ok();
}
