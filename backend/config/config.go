package config

import (
	"os"

	"github.com/joho/godotenv"
)

// LoadConfig loads environment variables from the .env file.
// It is safe to call even if the file does not exist (uses system env instead).
func LoadConfig() {
	if err := godotenv.Load(); err != nil {
		// Ignore error — system environment variables will be used instead
	}
}

// Get retrieves the value of the environment variable named by the key.
func Get(key string) string {
	return os.Getenv(key)
}
