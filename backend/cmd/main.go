package main

import (
	"laundry-backend/config"
	"laundry-backend/database"
	"laundry-backend/models"
	"laundry-backend/routes"
	"log"
	"time"

	"github.com/gofiber/fiber/v2"
	"github.com/gofiber/fiber/v2/middleware/cors"
	"github.com/gofiber/fiber/v2/middleware/helmet"
	"github.com/gofiber/fiber/v2/middleware/limiter"
	"github.com/gofiber/fiber/v2/middleware/logger"
	"github.com/gofiber/fiber/v2/middleware/recover"
)

func main() {
	// 1. Connect to database
	database.Connect()

	// 2. Auto migrate all models
	log.Println("Running database migrations...")
	if err := database.DB.AutoMigrate(&models.User{}, &models.Service{}, &models.Transaction{}); err != nil {
		log.Fatalf("Migration failed: %v", err)
	}

	// 3. Seed initial data
	database.Seed()

	// 4. Initialize Fiber app
	app := fiber.New(fiber.Config{
		AppName: "Maulana Laundry API v1.0",
	})

	// 5. Global Middleware

	// Logger
	app.Use(logger.New(logger.Config{
		Format:     "[${time}] ${status} - ${method} ${path}\n",
		TimeFormat: "2006-01-02 15:04:05",
		TimeZone:   "Local",
	}))

	// Security headers
	app.Use(helmet.New())

	// Panic recovery
	app.Use(recover.New())

	// CORS
	allowedOrigins := config.Get("ALLOWED_ORIGINS")
	if allowedOrigins == "" {
		allowedOrigins = "http://localhost:5173"
	}
	app.Use(cors.New(cors.Config{
		AllowOrigins:     allowedOrigins,
		AllowHeaders:     "Origin, Content-Type, Accept, Authorization",
		AllowMethods:     "GET, POST, PUT, DELETE, OPTIONS",
		AllowCredentials: true,
	}))

	// Rate limiting: max 100 requests per minute per IP
	app.Use(limiter.New(limiter.Config{
		Max:        100,
		Expiration: 60 * time.Second,
		KeyGenerator: func(c *fiber.Ctx) string {
			return c.IP()
		},
		LimitReached: func(c *fiber.Ctx) error {
			return c.Status(fiber.StatusTooManyRequests).JSON(fiber.Map{
				"status":  "error",
				"message": "Too many requests, please try again later.",
			})
		},
	}))

	// 6. Health check endpoint
	app.Get("/health", func(c *fiber.Ctx) error {
		return c.JSON(fiber.Map{
			"status":    "success",
			"message":   "Server is up and running",
			"timestamp": time.Now(),
		})
	})

	// 7. Register API routes
	routes.SetupRoutes(app)

	// 8. Start server
	port := config.Get("SERVER_PORT")
	if port == "" {
		port = "8080"
	}
	log.Printf("Server starting on port %s...", port)
	log.Fatal(app.Listen(":" + port))
}
