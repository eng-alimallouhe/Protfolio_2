using backEndLayer.Application.DTOs;
using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace backEndLayer.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly IRepository<ContactMessage> _repository;
        private readonly IEmailService _emailService;

        public ContactController(IRepository<ContactMessage> repository, IEmailService emailService)
        {
            _repository = repository;
            _emailService = emailService;
        }

        [HttpPost]
        public async Task<IActionResult> SendMessage(ContactRequestDto request)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // 1. Save to Database
            var message = new ContactMessage
            {
                Name = request.Name,
                Email = request.Email,
                Message = request.Message,
                SentAt = DateTime.UtcNow
            };

            await _repository.AddAsync(message);

            // 2. Send Email
            try
            {
                await _emailService.SendContactMessageAsync(request.Name, request.Email, request.Message);
            }
            catch (Exception ex)
            {
                // We log the error but still return OK because the message was saved to DB.
                // In a production app, use a proper logger.
                Console.WriteLine($"Error sending email: {ex.Message}");
            }

            return Ok(new { message = "Message sent successfully!" });
        }
    }
}
