package controllers

import (
	"fmt"
	"net/http"
	"strings"
	"time"

	"bookmypitch-backend/config"
	"github.com/gin-gonic/gin"
)

/* ================= CREATE PITCH ================= */
func CreatePitch(c *gin.Context) {
	name := c.PostForm("name")
	price := c.PostForm("price")
	location := c.PostForm("location")
	description := c.PostForm("description")
	sports := c.PostForm("sports")
	amenities := c.PostForm("amenities")
	rules := c.PostForm("rules")

	// Image upload
	file, err := c.FormFile("image")
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false, "message": "Image required"})
		return
	}

	imagePath := fmt.Sprintf("uploads/%d_%s", time.Now().Unix(), file.Filename)
	if err := c.SaveUploadedFile(file, imagePath); err != nil {
		c.JSON(500, gin.H{"success": false, "error": err.Error()})
		return
	}

	// Convert comma-separated values to JSON-like string
	sportsJSON := `["` + strings.ReplaceAll(sports, ",", `","`) + `"]`
	amenitiesJSON := `["` + strings.ReplaceAll(amenities, ",", `","`) + `"]`
	rulesJSON := `["` + strings.ReplaceAll(rules, ",", `","`) + `"]`

	result, err := config.DB.Exec(`
		INSERT INTO pitches
		(name, price, location, image, sports, amenities, rules, description)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
		name, price, location, imagePath, sportsJSON, amenitiesJSON, rulesJSON, description,
	)

	if err != nil {
		c.JSON(500, gin.H{"success": false, "error": err.Error()})
		return
	}

	id, _ := result.LastInsertId()

	c.JSON(200, gin.H{
		"success": true,
		"message": "Pitch created successfully",
		"id": id,
	})
}

/* ================= GET PITCH BY ID ================= */
func GetPitchByID(c *gin.Context) {
	id := c.Param("id")

	var pitchID int
	var name, price, location, image, sports, amenities, rules, description string

	err := config.DB.QueryRow(`
		SELECT id, name, price, location, image, sports, amenities, rules, description
		FROM pitches
		WHERE id = ?`, id).Scan(
		&pitchID, &name, &price, &location, &image, &sports, &amenities, &rules, &description,
	)

	if err != nil {
		c.JSON(404, gin.H{"success": false, "message": "Pitch not found"})
		return
	}

	c.JSON(200, gin.H{
		"success": true,
		"pitch": gin.H{
			"id": pitchID,
			"name": name,
			"price": price,
			"location": location,
			"image": image,
			"sports": sports,
			"amenities": amenities,
			"rules": rules,
			"description": description,
		},
	})
}
// get all pitches
func GetAllPitches(c *gin.Context) {
	rows, err := config.DB.Query(`
		SELECT id, name FROM pitches ORDER BY id DESC
	`)
	if err != nil {
		c.JSON(500, gin.H{"success": false, "error": err.Error()})
		return
	}
	defer rows.Close()

	pitches := []gin.H{}
	for rows.Next() {
		var id int
		var name string
		if err := rows.Scan(&id, &name); err != nil {
			continue
		}
		pitches = append(pitches, gin.H{"id": id, "name": name})
	}

	c.JSON(200, gin.H{"success": true, "pitches": pitches})
}
// update pitches
func UpdatePitch(c *gin.Context) {
	id := c.Param("id")

	name := c.PostForm("name")
	price := c.PostForm("price")
	location := c.PostForm("location")
	description := c.PostForm("description")
	sports := c.PostForm("sports")
	amenities := c.PostForm("amenities")
	rules := c.PostForm("rules")

	// Optional image
	file, _ := c.FormFile("image")
	imagePath := ""
	if file != nil {
		imagePath = fmt.Sprintf("uploads/%d_%s", time.Now().Unix(), file.Filename)
		if err := c.SaveUploadedFile(file, imagePath); err != nil {
			c.JSON(500, gin.H{"success": false, "error": err.Error()})
			return
		}
	}

	// Convert CSV to JSON-style string
	sportsJSON := `["` + strings.ReplaceAll(sports, ",", `","`) + `"]`
	amenitiesJSON := `["` + strings.ReplaceAll(amenities, ",", `","`) + `"]`
	rulesJSON := `["` + strings.ReplaceAll(rules, ",", `","`) + `"]`

	query := `UPDATE pitches SET name=?, price=?, location=?, sports=?, amenities=?, rules=?, description=?`
	args := []interface{}{name, price, location, sportsJSON, amenitiesJSON, rulesJSON, description}

	if imagePath != "" {
		query += `, image=?`
		args = append(args, imagePath)
	}
	query += ` WHERE id=?`
	args = append(args, id)

	_, err := config.DB.Exec(query, args...)
	if err != nil {
		c.JSON(500, gin.H{"success": false, "error": err.Error()})
		return
	}

	c.JSON(200, gin.H{"success": true, "message": "Pitch updated successfully"})
}
