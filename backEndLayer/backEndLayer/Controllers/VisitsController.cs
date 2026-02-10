using backEndLayer.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace backEndLayer.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VisitsController : ControllerBase
    {
        private readonly ISiteVisitService _siteVisitService;

        public VisitsController(ISiteVisitService siteVisitService)
        {
            _siteVisitService = siteVisitService;
        }

        [HttpPost("track")]
        public async Task<IActionResult> TrackVisit()
        {
            try
            {
                await _siteVisitService.TrackVisitAsync();
                return Ok(new { message = "Visit tracked successfully" });
            }
            catch (Exception)
            {
                // In a real app we'd log this exception
                // Return Ok or Accepted to not disrupt frontend if tracking fails
                return Accepted(new { message = "Visit tracking request received" });
            }
        }
    }
}
