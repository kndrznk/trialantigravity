package handlers

import (
	"laundry-backend/database"
	"laundry-backend/models"
	"laundry-backend/utils"
	"strconv"
	"strings"

	"github.com/gofiber/fiber/v2"
	"gorm.io/gorm"
)

// GetUsers returns a paginated, searchable, sortable list of users.
func GetUsers(c *fiber.Ctx) error {
	page, _ := strconv.Atoi(c.Query("page", "1"))
	limit, _ := strconv.Atoi(c.Query("limit", "10"))
	search := strings.TrimSpace(c.Query("search", ""))
	role := c.Query("role", "")
	status := c.Query("status", "active") // active | archived | all
	sortBy := c.Query("sort_by", "created_at")
	order := c.Query("order", "desc")

	offset := (page - 1) * limit

	// Allowed sort columns (prevent SQL injection)
	allowedSort := map[string]bool{"id": true, "name": true, "email": true, "role": true, "created_at": true}
	if !allowedSort[sortBy] {
		sortBy = "created_at"
	}
	if order != "asc" {
		order = "desc"
	}

	buildQuery := func(db *gorm.DB) *gorm.DB {
		if search != "" {
			like := "%" + search + "%"
			db = db.Where("name ILIKE ? OR email ILIKE ?", like, like)
		}
		if role != "" {
			db = db.Where("role = ?", role)
		}
		return db
	}

	// Base DB depending on status filter
	baseDB := database.DB.Model(&models.User{})
	if status == "archived" {
		baseDB = database.DB.Unscoped().Model(&models.User{}).Where("deleted_at IS NOT NULL")
	} else if status == "all" {
		baseDB = database.DB.Unscoped().Model(&models.User{})
	}

	// Count totals
	var totalActive, totalArchived int64
	database.DB.Model(&models.User{}).Count(&totalActive)
	database.DB.Unscoped().Model(&models.User{}).Where("deleted_at IS NOT NULL").Count(&totalArchived)

	// Count filtered
	var total int64
	buildQuery(baseDB).Count(&total)

	// Fetch page
	var users []models.User
	buildQuery(baseDB).Order(sortBy + " " + order).Offset(offset).Limit(limit).Find(&users)

	// Build response with deleted_at exposed
	type UserResponse struct {
		ID        uint        `json:"id"`
		Name      string      `json:"name"`
		Email     string      `json:"email"`
		Role      string      `json:"role"`
		DeletedAt interface{} `json:"deleted_at"`
		CreatedAt interface{} `json:"created_at"`
		UpdatedAt interface{} `json:"updated_at"`
	}

	result := make([]UserResponse, len(users))
	for i, u := range users {
		result[i] = UserResponse{
			ID:        u.ID,
			Name:      u.Name,
			Email:     u.Email,
			Role:      u.Role,
			DeletedAt: u.DeletedAt,
			CreatedAt: u.CreatedAt,
			UpdatedAt: u.UpdatedAt,
		}
	}

	return utils.SendSuccessResponse(c, "Users fetched", fiber.Map{
		"data":           result,
		"total":          total,
		"page":           page,
		"limit":          limit,
		"total_active":   totalActive,
		"total_archived": totalArchived,
	})
}

// GetUser returns a single user by ID (including archived).
func GetUser(c *fiber.Ctx) error {
	id := c.Params("id")
	var user models.User
	if err := database.DB.Unscoped().First(&user, id).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}
	return utils.SendSuccessResponse(c, "User found", fiber.Map{
		"id":         user.ID,
		"name":       user.Name,
		"email":      user.Email,
		"role":       user.Role,
		"deleted_at": user.DeletedAt,
		"created_at": user.CreatedAt,
	})
}

// CreateUser creates a new user with a hashed password.
func CreateUser(c *fiber.Ctx) error {
	type Input struct {
		Name     string `json:"name"`
		Email    string `json:"email"`
		Password string `json:"password"`
		Role     string `json:"role"`
	}
	var input Input
	if err := c.BodyParser(&input); err != nil {
		return utils.SendErrorResponse(c, fiber.StatusBadRequest, "Invalid request body", nil)
	}
	if input.Name == "" || input.Email == "" || input.Password == "" {
		return utils.SendErrorResponse(c, fiber.StatusBadRequest, "Name, email, and password are required", nil)
	}
	if input.Role == "" {
		input.Role = "customer"
	}

	hashed, err := utils.HashPassword(input.Password)
	if err != nil {
		return utils.SendErrorResponse(c, fiber.StatusInternalServerError, "Failed to hash password", nil)
	}

	user := models.User{Name: input.Name, Email: input.Email, Password: hashed, Role: input.Role}
	if err := database.DB.Create(&user).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusConflict, "Email already exists", nil)
	}

	return utils.SendSuccessResponse(c, "User created", fiber.Map{"id": user.ID, "name": user.Name, "email": user.Email, "role": user.Role})
}

// UpdateUser updates an existing user's name, email, or role.
func UpdateUser(c *fiber.Ctx) error {
	id := c.Params("id")
	var user models.User
	if err := database.DB.First(&user, id).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}

	type Input struct {
		Name  string `json:"name"`
		Email string `json:"email"`
		Role  string `json:"role"`
	}
	var input Input
	if err := c.BodyParser(&input); err != nil {
		return utils.SendErrorResponse(c, fiber.StatusBadRequest, "Invalid request body", nil)
	}
	if input.Name != "" {
		user.Name = input.Name
	}
	if input.Email != "" {
		user.Email = input.Email
	}
	if input.Role != "" {
		user.Role = input.Role
	}
	database.DB.Save(&user)

	return utils.SendSuccessResponse(c, "User updated", fiber.Map{"id": user.ID, "name": user.Name, "email": user.Email, "role": user.Role})
}

// DeleteUser soft-deletes (archives) a user.
func DeleteUser(c *fiber.Ctx) error {
	id := c.Params("id")
	var user models.User
	if err := database.DB.First(&user, id).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}
	database.DB.Delete(&user)
	return utils.SendSuccessResponse(c, "User archived", nil)
}

// RestoreUser restores a soft-deleted user.
func RestoreUser(c *fiber.Ctx) error {
	id := c.Params("id")
	var user models.User
	if err := database.DB.Unscoped().First(&user, id).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}
	database.DB.Unscoped().Model(&user).Update("deleted_at", nil)
	return utils.SendSuccessResponse(c, "User restored", nil)
}

// PermanentDeleteUser hard-deletes a user from the database.
func PermanentDeleteUser(c *fiber.Ctx) error {
	id := c.Params("id")
	var user models.User
	if err := database.DB.Unscoped().First(&user, id).Error; err != nil {
		return utils.SendErrorResponse(c, fiber.StatusNotFound, "User not found", nil)
	}
	database.DB.Unscoped().Delete(&user)
	return utils.SendSuccessResponse(c, "User permanently deleted", nil)
}
