using backEndLayer.Application.Interfaces;
using backEndLayer.Domain.Entities;
using backEndLayer.Domain.Interfaces;
using Microsoft.AspNetCore.Http;

namespace backEndLayer.Application.Services
{
    public class SiteVisitService : ISiteVisitService
    {
        private readonly ISiteVisitRepository _repository;
        private readonly IHttpContextAccessor _httpContextAccessor;

        public SiteVisitService(ISiteVisitRepository repository, IHttpContextAccessor httpContextAccessor)
        {
            _repository = repository;
            _httpContextAccessor = httpContextAccessor;
        }

        public async Task TrackVisitAsync()
        {
            var context = _httpContextAccessor.HttpContext;
            if (context == null) return;

            var ipAddress = context.Connection.RemoteIpAddress?.ToString();
            // Handle localhost IPv6 to IPv4 mapping if needed
            if (ipAddress == "::1") ipAddress = "127.0.0.1";

            if (string.IsNullOrEmpty(ipAddress)) return;

            var userAgent = context.Request.Headers["User-Agent"].ToString();
            
            // Parse User Agent
            var browser = ParseBrowser(userAgent);
            var os = ParseOperatingSystem(userAgent);
            var deviceType = ParseDeviceType(userAgent);
            var isBot = ParseIsBot(userAgent);

            // Check existing
            var existingVisit = await _repository.GetByIpAsync(ipAddress);

            if (existingVisit == null)
            {
                var newVisit = new SiteVisit
                {
                    IpAddress = ipAddress,
                    UserAgent = userAgent,
                    Browser = browser,
                    OperatingSystem = os,
                    DeviceType = deviceType,
                    VisitCount = 1,
                    FirstVisitAt = DateTime.UtcNow,
                    LastVisitAt = DateTime.UtcNow,
                    IsBot = isBot
                };
                await _repository.AddAsync(newVisit);
            }
            else
            {
                // Check if 48 hours have passed since the last visit
                if ((DateTime.UtcNow - existingVisit.LastVisitAt).TotalHours >= 48)
                {
                    existingVisit.VisitCount++;
                    existingVisit.LastVisitAt = DateTime.UtcNow;

                    // Update User-Agent related data if changed
                    if (existingVisit.UserAgent != userAgent)
                    {
                        existingVisit.UserAgent = userAgent;
                        existingVisit.Browser = browser;
                        existingVisit.OperatingSystem = os;
                        existingVisit.DeviceType = deviceType;
                        existingVisit.IsBot = isBot;
                    }

                    await _repository.UpdateAsync(existingVisit);
                }
                // If less than 48 hours, ignore logic as per requirements.
            }
        }

        private string ParseBrowser(string userAgent)
        {
            if (string.IsNullOrEmpty(userAgent)) return "Unknown";
            userAgent = userAgent.ToLower();

            if (userAgent.Contains("edg")) return "Edge";
            if (userAgent.Contains("chrome") && !userAgent.Contains("edg") && !userAgent.Contains("opr")) return "Chrome";
            if (userAgent.Contains("firefox")) return "Firefox";
            if (userAgent.Contains("safari") && !userAgent.Contains("chrome")) return "Safari";
            if (userAgent.Contains("opr") || userAgent.Contains("opera")) return "Opera";
            if (userAgent.Contains("trident") || userAgent.Contains("msie")) return "Internet Explorer";

            return "Other";
        }

        private string ParseOperatingSystem(string userAgent)
        {
            if (string.IsNullOrEmpty(userAgent)) return "Unknown";
            userAgent = userAgent.ToLower();

            if (userAgent.Contains("windows")) return "Windows";
            if (userAgent.Contains("mac os")) return "macOS";
            if (userAgent.Contains("android")) return "Android";
            if (userAgent.Contains("ios") || userAgent.Contains("iphone") || userAgent.Contains("ipad")) return "iOS";
            if (userAgent.Contains("linux")) return "Linux";

            return "Other";
        }

        private string ParseDeviceType(string userAgent)
        {
            if (string.IsNullOrEmpty(userAgent)) return "Unknown";
            userAgent = userAgent.ToLower();

            if (userAgent.Contains("mobile")) return "Mobile";
            if (userAgent.Contains("tablet") || userAgent.Contains("ipad")) return "Tablet";
            
            return "Desktop";
        }

        private bool ParseIsBot(string userAgent)
        {
             if (string.IsNullOrEmpty(userAgent)) return false;
             userAgent = userAgent.ToLower();
             return userAgent.Contains("bot") || userAgent.Contains("crawl") || userAgent.Contains("spider") || userAgent.Contains("slurp") || userAgent.Contains("googlebot") || userAgent.Contains("bingbot");
        }
    }
}
