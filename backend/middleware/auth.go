package middleware

import (
	"laundry-backend/config"
	"laundry-backend/utils"

	jwtware "github.com/gofiber/contrib/jwt"
	"github.com/gofiber/fiber/v2"
	"github.com/golang-jwt/jwt/v5"
)

// Protected returns a Fiber middleware handler that validates a JWT token.
// On success, it extracts user_id and role from claims and stores them as locals.
func Protected() fiber.Handler {
	return jwtware.New(jwtware.Config{
		SigningKey: jwtware.SigningKey{Key: []byte(config.Get("JWT_SECRET"))},
		ErrorHandler: func(c *fiber.Ctx, err error) error {
			if err.Error() == "Missing or malformed JWT" {
				return utils.SendErrorResponse(c, fiber.StatusBadRequest, "Missing or malformed JWT", nil)
			}
			return utils.SendErrorResponse(c, fiber.StatusUnauthorized, "Invalid or expired JWT", nil)
		},
		SuccessHandler: func(c *fiber.Ctx) error {
			user := c.Locals("user").(*jwt.Token)
			claims := user.Claims.(jwt.MapClaims)
			c.Locals("user_id", uint(claims["user_id"].(float64)))
			c.Locals("role", claims["role"].(string))
			return c.Next()
		},
	})
}
