package routes

import (
    "bookmypitch-backend/controllers"
    "github.com/gin-gonic/gin"
)

func PitchRoutes(r *gin.Engine) {
    r.GET("/api/pitches", controllers.GetAllPitches)             // list all pitches
    r.GET("/api/pitches/:id", controllers.GetPitchByID)         // get pitch by id
    r.POST("/api/pitches", controllers.CreatePitch)             // create new pitch
    r.POST("/api/pitches/update/:id", controllers.UpdatePitch)  // update existing pitch
}


