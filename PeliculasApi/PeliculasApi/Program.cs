using AutoMapper;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using NetTopologySuite;
using NetTopologySuite.Geometries;
using PeliculasApi;
using PeliculasApi.Servicios;
using PeliculasApi.Utilidades;
using System.Text;



var builder = WebApplication.CreateBuilder(args);
// Add services to the container.
builder.Services.AddControllers();

//builder.Services.AddAutoMapper(cfg => { }, AppDomain.CurrentDomain.GetAssemblies());
builder.Services.AddSingleton(provider =>
{
    var geometryFactory = provider.GetRequiredService<GeometryFactory>();
    var loggerFactory = provider.GetRequiredService<ILoggerFactory>();

    return new MapperConfiguration(cfg =>
    {
        cfg.AddProfile(new AutomapperProfiles(geometryFactory));
    
    }, loggerFactory);

});


builder.Services.AddIdentityCore<IdentityUser>()
    .AddRoles<IdentityRole>()
    .AddEntityFrameworkStores<ApplicationDbContext>()
    .AddSignInManager()
    .AddDefaultTokenProviders();

//builder.Services.AddScoped<UserManager<IdentityUser>> ();
//builder.Services.AddScoped<SignInManager<IdentityUser>> ();

var opciones = new JwtBearerOptions();
opciones.MapInboundClaims = false;

opciones.TokenValidationParameters = new TokenValidationParameters
{
    ValidateIssuer = false,
    ValidateAudience = false,
    ValidateLifetime = true,
    ValidateIssuerSigningKey = true,
    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(builder.Configuration["llavejwt"]!)),
    ClockSkew = TimeSpan.Zero
};


builder.Services.AddAuthentication().AddJwtBearer(options =>
{
    options.MapInboundClaims = false;

    options.TokenValidationParameters = new TokenValidationParameters
    {
        ValidateIssuer = false,
        ValidateAudience = false,
        ValidateLifetime = true,
        ValidateIssuerSigningKey = true,
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(builder.Configuration["llavejwt"]!)
        ),
        ClockSkew = TimeSpan.Zero
    };

});



//builder.Services.AddAuthorization(opciones =>
//{
//    opciones.AddPolicy("esadmin", politica => politica.RequireClaim("esadmin"));
//});


builder.Services.AddAuthorization();

builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddSingleton<IMapper>(provider =>
{
    var config = provider.GetRequiredService<MapperConfiguration>();
    return config.CreateMapper();
});

//// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
//builder.Services.AddOpenApi();


var cadena = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<ApplicationDbContext>(options =>
{
        options.UseSqlServer
        (
            cadena ,
            sqlServer =>
            {
                sqlServer.UseNetTopologySuite();
                sqlServer.EnableRetryOnFailure(5, TimeSpan.FromSeconds(5), null);
            }
        );
});

Console.WriteLine(cadena);

// Para trabajar con coordenadas en el planeta tierra.

builder.Services.AddSingleton<GeometryFactory>(NtsGeometryServices.Instance.CreateGeometryFactory(srid:4326));

//builder.Services.AddSingleton<RepositorioEnMemoria>();
//builder.Services.AddSingleton<RepositorioEnMemoria2>();

//builder.Services.AddSingleton<Func<string, IRepositorioenMemoria>>(sp => key =>
//{
//    return key switch
//    {
//        "repo1" => sp.GetRequiredService<RepositorioEnMemoria>(),
//        "repo2" => sp.GetRequiredService<RepositorioEnMemoria2>(),
//        _ => throw new KeyNotFoundException()
//    };
//});

//Cuanto tiempo va a durar almacenada la cache.

builder.Services.AddOutputCache
(
    opciones => opciones.DefaultExpirationTimeSpan = TimeSpan.FromSeconds(30)
);


var OrigenesPermitidos = builder.Configuration.GetValue<string>("OrigenesPermitidos")!.Split(",");

builder.Services.AddCors(opciones =>
{
    opciones.AddDefaultPolicy(opcionesCORS =>
    {
        opcionesCORS
        .WithOrigins(OrigenesPermitidos)
        .AllowAnyHeader()
        .WithExposedHeaders("cantidad-total-registros")
        .AllowAnyMethod();
    });

});


builder.Services.AddTransient<IAlmacenadorArchivos,AlmacenadorArchivosLocal>(); 
builder.Services.AddTransient<IServicioUsuarios, ServicioUsuarios>();
builder.Services.AddHttpContextAccessor();


//Area de Middleware

var app = builder.Build();


using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<ApplicationDbContext>();
    db.Database.Migrate();
}

// Configure the HTTP request pipeline.
//if (app.Environment.IsDevelopment())
//{
//app.MapOpenApi();

//}

app.UseSwagger();
app.UseSwaggerUI();

app.UseHttpsRedirection();


//Para servir archivos estáticos.

app.UseStaticFiles();


//Para servir archivos estáticos desde carpeta especifica.

//app.UseStaticFiles(new StaticFileOptions
//{
//    FileProvider = new PhysicalFileProvider(
//        Path.Combine(builder.Environment.ContentRootPath, "Imagenes")),
//    RequestPath = "/Imagenes"
//});;


app.UseCors();

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.UseOutputCache();

app.Run();

