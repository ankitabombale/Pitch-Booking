
package main

import (
	"os"
	"log"

	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"

	"bookmypitch-backend/config"
	"bookmypitch-backend/routes"
)

func main() {
	// godotenv.Load()
	err := godotenv.Load()
    if err != nil {
        log.Fatal("❌ Error loading .env file")
    }
	config.ConnectDB()

	router := gin.Default()

	
	router.Use(func(c *gin.Context) {
		c.Writer.Header().Set("Access-Control-Allow-Origin", "*")
		c.Writer.Header().Set("Access-Control-Allow-Headers", "Content-Type, Authorization")
		c.Writer.Header().Set("Access-Control-Allow-Methods", "POST, GET, PUT, OPTIONS")
		if c.Request.Method == "OPTIONS" {
			c.AbortWithStatus(204)
			return
		}
		c.Next()
	})

	// 🔥 THIS LINE FIXES YOUR ISSUE
	router.Static("/uploads", "./uploads")


	
	// 🔥 register routes
	routes.AuthRoutes(router)

// Admin routes
	routes.PitchRoutes(router)


	port := os.Getenv("PORT")
	if port == "" {
		port = "5000"
	}

	router.Run(":" + port)
}
