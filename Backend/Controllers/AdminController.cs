using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Comweb2.Data;
using Comweb2.Models;

namespace Comweb2.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class AdminController : ControllerBase
	{
		private readonly AppDbContext _context;

		public AdminController(AppDbContext context)
		{
			_context = context;
		}

		// ADMIN LOGIN
		[HttpPost("login")]
		public async Task<IActionResult> Login([FromBody] Admin loginAdmin)
		{
			if (loginAdmin == null)
			{
				return BadRequest(new { message = "Invalid request body" });
			}

			var admin = await _context.Admins
				.FirstOrDefaultAsync(a => a.Email == loginAdmin.Email);

			if (admin == null || admin.Password != loginAdmin.Password)
			{
				return Unauthorized(new { message = "Invalid email or password" });
			}

			return Ok(new
			{
				message = "Admin login successful",
				adminId = admin.Id,
				name = admin.Name,
				email = admin.Email
			});
		}

		// ADD PRODUCT
		[HttpPost("add-product")]
		public async Task<IActionResult> AddProduct([FromBody] Product product)
		{
			_context.Products.Add(product);
			await _context.SaveChangesAsync();

			return Ok(new { message = "Product added successfully" });
		}
	}
}