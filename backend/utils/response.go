package utils

import "github.com/gofiber/fiber/v2"

// SendSuccessResponse sends a standardized success JSON response.
func SendSuccessResponse(c *fiber.Ctx, message string, data interface{}) error {
	return c.Status(fiber.StatusOK).JSON(fiber.Map{
		"status":  "success",
		"message": message,
		"data":    data,
	})
}

// SendErrorResponse sends a standardized error JSON response.
func SendErrorResponse(c *fiber.Ctx, statusCode int, message string, data interface{}) error {
	return c.Status(statusCode).JSON(fiber.Map{
		"status":  "error",
		"message": message,
		"data":    data,
	})
}
