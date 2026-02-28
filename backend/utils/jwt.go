package utils

import (
	"time"

	"laundry-backend/config"

	"github.com/golang-jwt/jwt/v5"
)

// GenerateToken creates a signed JWT token containing the user's ID and role.
// The token is valid for 72 hours.
func GenerateToken(userID uint, role string) (string, error) {
	claims := jwt.MapClaims{
		"user_id": userID,
		"role":    role,
		"exp":     time.Now().Add(time.Hour * 72).Unix(),
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(config.Get("JWT_SECRET")))
}
