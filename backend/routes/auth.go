package routes

import (
	"github.com/gin-gonic/gin"
	"bookmypitch-backend/controllers"
)

func AuthRoutes(router *gin.Engine) {
	auth := router.Group("/api/auth")
	{
		auth.POST("/signup", controllers.Signup)
		auth.POST("/login", controllers.Login)
		auth.POST("/google-auth", controllers.GoogleAuth)

		auth.GET("/profile/:id", controllers.GetUserProfile)
		auth.PUT("/profile/:id", controllers.UpdateUserProfile)
		auth.POST("/check-slot", controllers.CheckSlotAvailability)
        auth.POST("/groundbooking", controllers.GroundBooking)
        auth.POST("/confirm-cod", controllers.ConfirmCOD)
		auth.GET("/getMyBookings/:id", controllers.GetMyBookings)
		auth.POST("/cancelBooking/:id", controllers.CancelBooking)
		auth.POST("/forgot-password", controllers.ForgotPassword)
		auth.POST("/reset-password", controllers.ResetPassword)
		auth.POST("/contact-form", controllers.ContactHandler)
	}
	
}
