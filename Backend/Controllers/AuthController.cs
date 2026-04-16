using Microsoft.AspNetCore.Mvc;
using Comweb2.Data;
using Comweb2.Models;
using Microsoft.EntityFrameworkCore;

namespace Comweb2.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class AuthController : ControllerBase
	{
		private readonly AppDbContext _context;

		public AuthController(AppDbContext context)
		{
			_context = context;
		}

		// REGISTER API
		[HttpPost("register")]
		public async Task<IActionResult> Register(User user)
		{
			var existingUser = await _context.Users
				.FirstOrDefaultAsync(x => x.Email == user.Email);

			if (existingUser != null)
			{
				return BadRequest(new { message = "Email already exists" });
			}

			_context.Users.Add(user);
			await _context.SaveChangesAsync();

			return Ok(new { message = "User registered successfully" });
		}

		[HttpPost("login")]
		public async Task<IActionResult> Login([FromBody] User loginUser)
		{
			var user = await _context.Users
				.FirstOrDefaultAsync(x => x.Email == loginUser.Email);

			if (user == null || user.Password != loginUser.Password)
			{
				return Unauthorized(new { message = "Invalid email or password" });
			}

			return Ok(new
			{
				message = "Login successful",
				userId = user.Id,
				name = user.Name,
				email = user.Email
			});
		}
	}
}