using backEndLayer.Application.Interfaces;
using Microsoft.Extensions.Configuration;
using System.Net;
using System.Net.Mail;

namespace backEndLayer.Infrastructure.Email
{
    public class EmailService : IEmailService
    {
        private readonly IConfiguration _configuration;

        public EmailService(IConfiguration configuration)
        {
            _configuration = configuration;
        }

        public async Task SendEmailAsync(string to, string subject, string body)
        {
            // Note: In a real production environment, you would use a service like SendGrid, Mailgun, or a proper SMTP server.
            // For now, we provide the structure. The user should configure SMTP in appsettings.json or use a Mock for local dev.
            
            var smtpHost = _configuration["EmailSettings:Host"] ?? "smtp.gmail.com";
            var smtpPort = int.Parse(_configuration["EmailSettings:Port"] ?? "587");
            var smtpUser = _configuration["EmailSettings:Username"];
            var smtpPass = _configuration["EmailSettings:Password"];
            var fromEmail = _configuration["EmailSettings:FromEmail"] ?? smtpUser;

            if (string.IsNullOrEmpty(smtpUser) || string.IsNullOrEmpty(smtpPass))
            {
                 // Log warning: Email not configured
                 Console.WriteLine("WARNING: Email service is called but not configured in appsettings.json.");
                 return;
            }

            using (var client = new SmtpClient(smtpHost, smtpPort))
            {
                client.EnableSsl = true;
                client.Credentials = new NetworkCredential(smtpUser, smtpPass);

                var mailMessage = new MailMessage
                {
                    From = new MailAddress(fromEmail!),
                    Subject = subject,
                    Body = body,
                    IsBodyHtml = true
                };
                mailMessage.To.Add(to);

                await client.SendMailAsync(mailMessage);
            }
        }

        public async Task SendContactMessageAsync(string fromName, string fromEmail, string message)
        {
            string recipient = "engalimallouhe@gmail.com";
            string subject = $"New Portfolio Message from {fromName}";
            string body = $@"
                <div style='font-family: sans-serif; padding: 20px; border: 1px solid #eee; border-radius: 10px;'>
                    <h2 style='color: #27ae60;'>New Message!</h2>
                    <p><strong>Name:</strong> {fromName}</p>
                    <p><strong>Email:</strong> {fromEmail}</p>
                    <hr>
                    <p><strong>Message:</strong></p>
                    <p style='white-space: pre-wrap;'>{message}</p>
                    <hr>
                    <p style='font-size: 0.8em; color: #888;'>This email was sent from your portfolio website.</p>
                </div>";

            await SendEmailAsync(recipient, subject, body);
        }
    }
}
