using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("api/mobiles")]
public class MobileController : ControllerBase
{
    static List<Mobile> mobiles = new();
    static int nextId = 1;

    [HttpGet]
    public IActionResult Get()
    {
        return Ok(mobiles);
    }

    [HttpPost]
    public IActionResult Add([FromBody] Mobile mobile)
    {
        mobile.Id = nextId++;
        mobiles.Add(mobile);
        return Ok("Added Successfully");
    }

    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var m = mobiles.FirstOrDefault(x => x.Id == id);
        if (m == null) return NotFound("Not Found");
        mobiles.Remove(m);
        return Ok("Deleted Successfully");
    }
}
