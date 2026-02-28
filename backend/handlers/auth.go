package handlers

import (
	"laundry-backend/database"
	"laundry-backend/models"
	"laundry-backend/utils"

	"github.com/gofiber/fiber/v2"
)

// Login authenticates a user with email and password, returning a JWT on success.
func Login(c *fiber.Ctx) error {
	type LoginInput struct {
		Email    string `json:"email"`
		Password string `json:"password"`
	}

	var input LoginInput
	if err := c.BodyParser(&input); err != nil {
		return utils.SendErrorResponse(c, fiber.StatusBadRequest, "Invalid request body", nil)
	}

	var user models.User
	if err := database.DB.Where("email = ?", input.Email).First(&user).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusUnauthorized, "User not found", nil)
	}

	if !utils.CheckPasswordHash(input.Password, user.Password) {
		return utils.SendErrorResponse(c, fiber.StatusUnauthorized, "Invalid password", nil)
	}

	token, err := utils.GenerateToken(user.ID, user.Role)
	if err != nil {
		return utils.SendErrorResponse(c, fiber.StatusInternalServerError, "Could not generate token", nil)
	}

	return utils.SendSuccessResponse(c, "Login successful", fiber.Map{"token": token})
}

// ChangePassword allows an authenticated user to update their password.
func ChangePassword(c *fiber.Ctx) error {
	type ChangePasswordInput struct {
		OldPassword string `json:"old_password"`
		NewPassword string `json:"new_password"`
	}

	var input ChangePasswordInput
	if err := c.BodyParser(&input); err != nil {
		return utils.SendErrorResponse(c, fiber.StatusBadRequest, "Invalid input", nil)
	}

	userID := c.Locals("user_id").(uint)

	var user models.User
	if err := database.DB.First(&user, userID).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}

	if !utils.CheckPasswordHash(input.OldPassword, user.Password) {
		return utils.SendErrorResponse(c, fiber.StatusUnauthorized, "Old password is incorrect", nil)
	}

	hashedPassword, err := utils.HashPassword(input.NewPassword)
	if err != nil {
		return utils.SendErrorResponse(c, fiber.StatusInternalServerError, "Failed to hash password", nil)
	}

	user.Password = hashedPassword
	database.DB.Save(&user)

	return utils.SendSuccessResponse(c, "Password updated successfully", nil)
}

// GetMe returns the profile of the authenticated user.
func GetMe(c *fiber.Ctx) error {
	userID := c.Locals("user_id").(uint)

	var user models.User
	if err := database.DB.First(&user, userID).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}

	return utils.SendSuccessResponse(c, "User profile retrieved", fiber.Map{
		"id":         user.ID,
		"name":       user.Name,
		"email":      user.Email,
		"role":       user.Role,
		"created_at": user.CreatedAt,
	})
}
