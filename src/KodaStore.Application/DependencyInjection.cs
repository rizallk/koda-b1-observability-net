using Microsoft.Extensions.DependencyInjection;

using KodaStore.Application.Services;

namespace KodaStore.Application;

public static class DependencyInjection
{
  public static IServiceCollection AddApplication(this IServiceCollection services)
  {
    // Business/Application Service
    services.AddScoped<IProductService, ProductService>();
    services.AddScoped<IOrderService, OrderService>();
    // services.Services.AddScoped<IProductImageStorage, LocalProductImageStorage>();
    services.AddScoped<IProductQueryService, ProductQueryService>();
    services.AddScoped<ICategoryService, CategoryService>();

    return services;
  }
}