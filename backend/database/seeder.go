package database

import (
	"laundry-backend/models"
	"laundry-backend/utils"
	"log"
)

// Seed populates the database with initial data if tables are empty.
// It creates a default admin user and a set of default laundry services.
func Seed() {
	// Seed Admin User
	var userCount int64
	DB.Model(&models.User{}).Count(&userCount)
	if userCount == 0 {
		hash, _ := utils.HashPassword("admin123")
		DB.Create(&models.User{
			Name:     "Admin",
			Email:    "admin@laundry.com",
			Password: hash,
			Role:     "admin",
		})
		log.Println("Seeded: Admin User (admin@laundry.com / admin123)")
	}

	// Seed Sample Customer Users (only when just the admin exists)
	var totalUsers int64
	DB.Model(&models.User{}).Count(&totalUsers)
	if totalUsers == 1 {
		customerHash, _ := utils.HashPassword("customer123")
		customers := []models.User{
			{Name: "Budi Santoso", Email: "budi@example.com", Password: customerHash, Role: "customer"},
			{Name: "Siti Rahayu", Email: "siti@example.com", Password: customerHash, Role: "customer"},
			{Name: "Ahmad Fauzi", Email: "ahmad@example.com", Password: customerHash, Role: "customer"},
			{Name: "Dewi Lestari", Email: "dewi@example.com", Password: customerHash, Role: "customer"},
			{Name: "Rudi Hartono", Email: "rudi@example.com", Password: customerHash, Role: "customer"},
			{Name: "Rina Wijaya", Email: "rina@example.com", Password: customerHash, Role: "customer"},
			{Name: "Agus Pratama", Email: "agus@example.com", Password: customerHash, Role: "customer"},
			{Name: "Maya Sari", Email: "maya@example.com", Password: customerHash, Role: "customer"},
			{Name: "Doni Kusuma", Email: "doni@example.com", Password: customerHash, Role: "customer"},
			{Name: "Fitri Handayani", Email: "fitri@example.com", Password: customerHash, Role: "customer"},
		}
		DB.Create(&customers)
		log.Println("Seeded: 10 Sample Customer Users")
	}

	// Seed Default Services
	var serviceCount int64
	DB.Model(&models.Service{}).Count(&serviceCount)
	if serviceCount == 0 {
		services := []models.Service{
			{Name: "Cuci Komplit", Description: "Cuci setrika rapi", Unit: "kg", Price: 7000},
			{Name: "Cuci Kering", Description: "Hanya cuci dan kering", Unit: "kg", Price: 5000},
			{Name: "Setrika Saja", Description: "Hanya jasa setrika", Unit: "kg", Price: 4000},
			{Name: "Cuci Bedcover", Description: "Cuci bedcover ukuran besar", Unit: "pcs", Price: 25000},
		}
		DB.Create(&services)
		log.Println("Seeded: 4 Default Laundry Services")
	}
}
