namespace backEndLayer.Application.Interfaces
{
    public interface IEmailService
    {
        Task SendEmailAsync(string to, string subject, string body);
        Task SendContactMessageAsync(string fromName, string fromEmail, string message);
    }
}
