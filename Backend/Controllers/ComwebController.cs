using Microsoft.AspNetCore.Mvc;
using Comweb2.Models;
using Comweb2.Data;
using Microsoft.EntityFrameworkCore;

namespace Comweb2.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class ProductsController : ControllerBase
	{
		private readonly AppDbContext _context;

		public ProductsController(AppDbContext context)
		{
			_context = context;
		}

		[HttpGet]
		public async Task<IActionResult> GetAll()
		{
			var products = await _context.Products.ToListAsync();
			return Ok(products);
		}

		[HttpGet("{id}")]
		public async Task<IActionResult> GetById(int id)
		{
			var product = await _context.Products.FindAsync(id);

			if (product == null)
				return NotFound();

			return Ok(product);
		}

		[HttpPost]
		public async Task<IActionResult> Create(Product product)
		{
			_context.Products.Add(product);
			await _context.SaveChangesAsync();

			return Ok(product);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> Delete(int id)
		{
			var product = await _context.Products.FindAsync(id);

			if (product == null)
				return NotFound();

			_context.Products.Remove(product);
			await _context.SaveChangesAsync();

			return Ok();
		}
	}
}
