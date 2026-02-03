package controllers

import (
	"context"
	"database/sql"
	"fmt"  
	"net/http"
	"os"
     "time"
     "regexp"
    "net/smtp"
    "strconv"
	

	"bookmypitch-backend/config"
	"bookmypitch-backend/utils"

	"github.com/gin-gonic/gin"
	"golang.org/x/crypto/bcrypt"
	"google.golang.org/api/idtoken"
	
)


type SignupRequest struct {
	FullName string `json:"full_name"`
	Email    string `json:"email"`
	Mobile   string `json:"mobile"`
	Address  string `json:"address"`
	State    string `json:"state"`
	District string `json:"district"`
	Country  string `json:"country"`
	Password string `json:"password"`
}

func isValidPassword(password string) bool {
	// At least 8 characters
	if len(password) < 8 {
		return false
	}

	upper := regexp.MustCompile(`[A-Z]`)
	lower := regexp.MustCompile(`[a-z]`)
	number := regexp.MustCompile(`[0-9]`)
	special := regexp.MustCompile(`[@$!%*#?&]`)

	return upper.MatchString(password) &&
		lower.MatchString(password) &&
		number.MatchString(password) &&
		special.MatchString(password)
}

// ------------------- SIGNUP -------------------
func Signup(c *gin.Context) {
	var req SignupRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid input",
		})
		return
	}

	// ------------------- PASSWORD VALIDATION -------------------
	if !isValidPassword(req.Password) {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
		})
		return
	}

	// Check if email exists
	var userID int
	err := config.DB.QueryRow(
		"SELECT user_id FROM users WHERE email = ?",
		req.Email,
	).Scan(&userID)

	if err == nil {
		c.JSON(http.StatusConflict, gin.H{
			"success": false,
			"message": "Email already registered",
		})
		return
	}

	// Hash password
	hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(req.Password), 10)

	// Insert user
	_, err = config.DB.Exec(`
		INSERT INTO users
		(full_name, email, mobile, address, state, district, country, password,role)
		VALUES (?, ?, ?, ?, ?, ?, ?, ?,?)
	`,
		req.FullName,
		req.Email,
		req.Mobile,
		req.Address,
		req.State,
		req.District,
		req.Country,
		string(hashedPassword),
		"user",
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Signup failed",
		})
		return
	}

   go sendRegistrationEmail(req.Email, req.FullName)

	c.JSON(http.StatusCreated, gin.H{
		"success": true,
		"message": "Signup successful",
	})
}


type LoginRequest struct {
	Email    string `json:"email"`
	Password string `json:"password"`
}

func Login(c *gin.Context) {
	var req LoginRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid input",
		})
		return
	}

	var user struct {
		UserID   int
		FullName string
		Mobile   string
		Email    string
		Password string
		Role     string
	}

	err := config.DB.QueryRow(
		`SELECT user_id, full_name, mobile, email, password, role
		 FROM users WHERE email = ?`,
		req.Email,
	).Scan(
		&user.UserID,
		&user.FullName,
		&user.Mobile,
		&user.Email,
		&user.Password,
		&user.Role,
	)

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": "User not found",
		})
		return
	}

	// Compare password
	if err := bcrypt.CompareHashAndPassword(
		[]byte(user.Password),
		[]byte(req.Password),
	); err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"success": false,
			"message": "Incorrect password",
		})
		return
	}

	// 🔐 Generate JWT with role
	token, err := utils.GenerateTokenlogin(user.UserID, user.Role)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Token generation failed",
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Login successful",
		"token":   token,
		"user": gin.H{
			"user_id":   user.UserID,
			"full_name": user.FullName,
			"mobile":    user.Mobile,
			"email":     user.Email,
			"role":      user.Role,
		},
	})
}


type GoogleAuthRequest struct {
	Credential string `json:"credential"`
}

func GoogleAuth(c *gin.Context) {
	var req GoogleAuthRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"error": "Invalid request",
		})
		return
	}

	payload, err := idtoken.Validate(
		context.Background(),
		req.Credential,
		os.Getenv("GOOGLE_CLIENT_ID"),
	)

	if err != nil {
		c.JSON(http.StatusUnauthorized, gin.H{
			"error": "Invalid Google token",
		})
		return
	}

	email := payload.Claims["email"].(string)
	name := payload.Claims["name"].(string)
	sub := payload.Subject

	var userID int

	// 🔍 Check existing user
	err = config.DB.QueryRow(
		"SELECT user_id FROM users WHERE email = ?",
		email,
	).Scan(&userID)

	// ✅ Existing user → LOGIN
	if err == nil {
		token, _ := utils.GenerateToken(userID)
		c.JSON(http.StatusOK, gin.H{
			"message": "Login successful",
			"token":   token,
		})
		return
	}

	// 🆕 New Google user → SIGNUP
	result, err := config.DB.Exec(
		`INSERT INTO users (full_name, email, google_id, country)
		 VALUES (?, ?, ?, ?)`,
		name,
		email,
		sub,
		"India",
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"error": "Google signup failed",
		})
		return
	}

	insertID, _ := result.LastInsertId()

	token, _ := utils.GenerateToken(int(insertID))

	c.JSON(http.StatusOK, gin.H{
		"message": "Signup successful",
		"token":   token,
	})
}


// 13/01/2026 - Ankita (for user profile)

type UserProfile struct {
	UserID     int    `json:"user_id"`
	FullName   string `json:"full_name"`
	Mobile     string `json:"mobile"`
	Email      string `json:"email"`
	Gender     string `json:"gender"`
	Address    string `json:"address"`
	State      string `json:"state"`
	Country    string `json:"country"`
	ProfilePic string `json:"profile_pic"`
}

func GetUserProfile(c *gin.Context) {
	userID := c.Param("id")

	var (
		id         int
		fullName   string
		mobile     string
		email      string
		gender     sql.NullString
		address    sql.NullString
		state      sql.NullString
		country    sql.NullString
		profilePic sql.NullString
	)

	err := config.DB.QueryRow(`
		SELECT user_id, full_name, mobile, email,
		       gender, address, state, country, profile_pic
		FROM users
		WHERE user_id = ?
	`, userID).Scan(
		&id,
		&fullName,
		&mobile,
		&email,
		&gender,
		&address,
		&state,
		&country,
		&profilePic,
	)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"error":   err.Error(),
		})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"user": gin.H{
			"user_id":     id,
			"full_name":   fullName,
			"mobile":      mobile,
			"email":       email,
			"gender":      gender.String,
			"address":     address.String,
			"state":       state.String,
			"country":     country.String,
			"profile_pic": profilePic.String,
		},
	})
}

// for profile pic
func UpdateUserProfile(c *gin.Context) {
	userID := c.Param("id")

	fullName := c.PostForm("full_name")
	mobile := c.PostForm("mobile")
	email := c.PostForm("email")
	gender := c.PostForm("gender")
	address := c.PostForm("address")
	state := c.PostForm("state")
	country := c.PostForm("country")

	profilePic := ""

	// ===== HANDLE IMAGE UPLOAD =====
	file, err := c.FormFile("profile_pic")
	if err == nil {

		// Ensure folder exists
		_ = os.MkdirAll("uploads/profile", os.ModePerm)

		// Unique file name
		filename := fmt.Sprintf("user_%s_%d_%s",
			userID,
			time.Now().Unix(),
			file.Filename,
		)

		profilePic = "uploads/profile/" + filename

		if err := c.SaveUploadedFile(file, profilePic); err != nil {
			c.JSON(http.StatusInternalServerError, gin.H{
				"success": false,
				"message": "Image upload failed",
			})
			return
		}
	}

	// ===== UPDATE QUERY =====
	query := `
		UPDATE users SET
			full_name = ?, mobile = ?, email = ?, gender = ?,
			address = ?, state = ?, country = ?
	`
	args := []interface{}{
		fullName, mobile, email, gender, address, state, country,
	}

	if profilePic != "" {
		query += ", profile_pic = ?"
		args = append(args, "/"+profilePic)
	}

	query += " WHERE user_id = ?"
	args = append(args, userID)

	_, err = config.DB.Exec(query, args...)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Profile update failed",
		})
		return
	}

	// ===== RESPONSE =====
	resp := gin.H{
		"success": true,
		"message": "Profile updated successfully",
	}

	if profilePic != "" {
		resp["profile_pic"] = "/" + profilePic
	}

	c.JSON(http.StatusOK, resp)
}

//for slot availability
func CheckSlotAvailability(c *gin.Context) {
	var req struct {
		Pitch       string `json:"pitch"`
		BookingDate string `json:"booking_date"`
		StartTime   string `json:"start_time"`
		EndTime     string `json:"end_time"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(400, gin.H{"success": false})
		return
	}

	query := `
		SELECT timeslot FROM ground_booking
		WHERE pitch = ?
		AND booking_date = ?
		AND booking_status = "CONFIRMED"
		AND (
			SUBSTRING_INDEX(timeslot, '-', 1) < ?
			AND SUBSTRING_INDEX(timeslot, '-', -1) > ?
		)
	`

	rows, err := config.DB.Query(
		query,
		req.Pitch,
		req.BookingDate,
		req.EndTime,
		req.StartTime,
	)

	if err != nil {
		c.JSON(500, gin.H{"success": false})
		return
	}
	defer rows.Close()

	var slots []string
	for rows.Next() {
		var t string
		rows.Scan(&t)
		slots = append(slots, t)
	}

	if len(slots) > 0 {
		c.JSON(200, gin.H{
			"available":   false,
			"bookedSlots": slots,
		})
		return
	}

	c.JSON(200, gin.H{"available": true})
}


// for booking ground
type GroundBookingRequest struct {
    UserID       int     `json:"user_id"`
    Pitch        string  `json:"pitch"`
    BookingDate  string  `json:"date"`   // frontend sends "date"
    StartTime    string  `json:"start"`  // frontend sends "start"
    EndTime      string  `json:"end"`    // frontend sends "end"
    Price        float64 `json:"price"`
    PaymentMethod string `json:"payment_method"`
}


type ConfirmCODRequest struct {
	BookingID int     `json:"booking_id"`
	Price     float64 `json:"price"`
}


func GroundBooking(c *gin.Context) {
    var req GroundBookingRequest
 
    if err := c.ShouldBindJSON(&req); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{
            "success": false,
            "message": "Invalid request",
            "error":   err.Error(),
        })
        return
    }
 
    if req.PaymentMethod == "" {
        req.PaymentMethod = "CASH"
    }
 
    timeslot := req.StartTime + "-" + req.EndTime
 
    result, err := config.DB.Exec(`
    INSERT INTO ground_booking
    (user_id, pitch, booking_date, timeslot)
    VALUES (?, ?, ?, ?)
`, req.UserID, req.Pitch, req.BookingDate, timeslot)
 
if err != nil {
    fmt.Println("DB insert error:", err) // log the actual error
    c.JSON(http.StatusInternalServerError, gin.H{
        "success": false,
        "message": "Booking failed",
        "error":   err.Error(),
    })
    return
}
 
    insertID, _ := result.LastInsertId()
 
    c.JSON(http.StatusOK, gin.H{
        "success":    true,
        "message":    "Booking successful",
        "booking_id": insertID,
    })
}

// 16/01/2026- for payment page

func ConfirmCOD(c *gin.Context) {
	var req ConfirmCODRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid request",
		})
		return
	}

	var (
		fullName    string
		email       string
		mobile      string
		pitch       string
		bookingDate string
		timeslot    string
	)

	err := config.DB.QueryRow(`
		SELECT 
			u.full_name,
			u.email,
			u.mobile,
			gb.pitch,
			gb.booking_date,
			gb.timeslot
		FROM ground_booking gb
		JOIN users u ON gb.user_id = u.user_id
		WHERE gb.id = ?
	`, req.BookingID).Scan(
		&fullName,
		&email,
		&mobile,
		&pitch,
		&bookingDate,
		&timeslot,
	)

	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{
			"success": false,
			"message": "Booking not found",
		})
		return
	}

	// ✅ UPDATE WITH GST-INCLUDED PRICE
	_, err = config.DB.Exec(`
		UPDATE ground_booking
		SET 
			payment_status = 'PENDING',
			booking_status = 'CONFIRMED',
			payment_method = 'Cash at Venue',
			price = ?,
			updated_on = NOW()
		WHERE id = ?
	`, req.Price, req.BookingID)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Booking update failed",
		})
		return
	}

	// ✅ SEND EMAIL ASYNC
	go sendBookingConfirmationEmail(
		email,
		fullName,
		mobile,
		pitch,
		bookingDate,
		timeslot,
		req.Price,
	)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Booking confirmed successfully",
	})
}




// fetch into mybooking table
func GetMyBookings(c *gin.Context) {
	userID := c.Param("id") // get user id from URL

query := `
SELECT 
  gb.id,
  u.full_name,
  u.email,
  u.mobile,
  gb.pitch,
  gb.booking_date,
  gb.timeslot,
  gb.price,
  gb.payment_status,
  gb.booking_status
FROM ground_booking gb
JOIN users u ON gb.user_id = u.user_id
WHERE gb.user_id = ?
ORDER BY gb.id DESC
`



	rows, err := config.DB.Query(query, userID)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{
			"success": false,
			"message": "Failed to fetch bookings",
			"error":   err.Error(),
		})
		return
	}
	defer rows.Close()

type Booking struct {
	ID            int     `json:"id"`
	FullName      string  `json:"full_name"`
	Email         string  `json:"email"`
	Mobile        string  `json:"mobile"`
	Pitch         string  `json:"pitch"`
	BookingDate   string  `json:"booking_date"`
	TimeSlot      string  `json:"timeslot"`
	Price         float64 `json:"price"`
	PaymentStatus string  `json:"payment_status"`
	BookingStatus string  `json:"booking_status"`
}



	var bookings []Booking

for rows.Next() {
	var b Booking
	err := rows.Scan(
		&b.ID,
		&b.FullName,
		&b.Email,      // add this
		&b.Mobile,     // add this
		&b.Pitch,
		&b.BookingDate,
		&b.TimeSlot,
		&b.Price,
		&b.PaymentStatus,
		&b.BookingStatus,
	)
	if err != nil {
		continue
	}
	bookings = append(bookings, b)
}


	c.JSON(http.StatusOK, gin.H{
		"success":  true,
		"bookings": bookings,
	})
}

//for booking cancellation
func CancelBooking(c *gin.Context) {
    bookingIDStr := c.Param("id")
 
    bookingID, err := strconv.Atoi(bookingIDStr)
    if err != nil {
        c.JSON(http.StatusBadRequest, gin.H{
            "success": false,
            "message": "Invalid booking ID",
        })
        return
    }
 
    var (
        paymentStatus string
        userEmail     string
        userName      string
        pitchName     string
        bookingDate   string
        timeslot      string
        price         float64
    )
 
    // ✅ FIXED QUERY (timeslot spelling corrected)
    err = config.DB.QueryRow(`
        SELECT
            gb.payment_status,
            u.email,
            u.full_name,
            gb.pitch,
            gb.booking_date,
            gb.timeslot,
            gb.price
        FROM ground_booking gb
        JOIN users u ON gb.user_id = u.user_id
        WHERE gb.id = ?
    `, bookingID).Scan(
        &paymentStatus,
        &userEmail,
        &userName,
        &pitchName,
        &bookingDate,
        &timeslot,
        &price,
    )
 
    if err != nil {
        fmt.Println("❌ Cancel booking fetch error:", err)
        c.JSON(http.StatusNotFound, gin.H{
            "success": false,
            "message": "Booking not found",
        })
        return
    }
 
    // Decide payment status
    newPaymentStatus := paymentStatus
 
    switch paymentStatus {
    case "PAID":
        newPaymentStatus = "REFUND_PENDING"
    case "PENDING":
        newPaymentStatus = "CANCELLED"
    }
 
    // Update booking
    _, err = config.DB.Exec(`
        UPDATE ground_booking
        SET
            booking_status = 'CANCELLED',
            payment_status = ?,
            updated_on = NOW()
        WHERE id = ?
    `, newPaymentStatus, bookingID)
 
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{
            "success": false,
            "message": "Failed to cancel booking",
        })
        return
    }
 
    // ✅ Send cancellation email async
    go sendCancelBookingEmail(
        userEmail,
        userName,
        strconv.Itoa(bookingID),
        pitchName,
        bookingDate,
        timeslot,
        price,
    )
 
    c.JSON(http.StatusOK, gin.H{
        "success": true,
        "message": "Booking cancelled successfully",
    })
}
// 20/01/2026 for mail
func sendRegistrationEmail(toEmail, fullName string) {
    from := "jayshrikekan25@gmail.com"
    password := os.Getenv("GMAIL_APP_PASSWORD")
 
    if password == "" {
        fmt.Println("❌ GMAIL_APP_PASSWORD is empty")
        return
    }
 
    smtpHost := "smtp.gmail.com"
    smtpPort := "587"
 
    auth := smtp.PlainAuth("", from, password, smtpHost)
 
    subject := "Welcome to BookMyPitch 🎉"
    body := fmt.Sprintf(`
Hello %s,
 
🎉 Congratulations! Your account has been successfully created.
 
You can now login and start booking pitches easily.
 
👉 Login here: http://localhost:5173/login
 
Thanks,
BookMyPitch Team
`, fullName)
 
    message := []byte(
        "To: " + toEmail + "\r\n" +
            "Subject: " + subject + "\r\n" +
            "MIME-Version: 1.0\r\n" +
            "Content-Type: text/plain; charset=\"UTF-8\"\r\n\r\n" +
            body,
    )
 
    err := smtp.SendMail(
        smtpHost+":"+smtpPort,
        auth,
        from,
        []string{toEmail},
        message,
    )
 
    if err != nil {
        fmt.Println("❌ Email error:", err)
    } else {
        fmt.Println("✅ Email sent successfully to:", toEmail)
    }
}

func sendBookingConfirmationEmail(
	toEmail string,
	fullName string,
	mobile string,
	pitch string,
	bookingDate string,
	timeslot string,
	price float64,
) {
	from := "jayshrikekan25@gmail.com"
	password := os.Getenv("GMAIL_APP_PASSWORD")

	if password == "" {
		fmt.Println("❌ GMAIL_APP_PASSWORD is empty")
		return
	}

	smtpHost := "smtp.gmail.com"
	smtpPort := "587"

	auth := smtp.PlainAuth("", from, password, smtpHost)

	subject := "🏏 Booking Confirmed - BookMyPitch"

	body := fmt.Sprintf(`
Hello %s,

Your booking has been successfully confirmed!

Booking Details:
--------------------------
Name        : %s
Email       : %s
Mobile      : %s
Pitch       : %s
Date        : %s
Time Slot  : %s
Total Price : ₹%.2f
--------------------------

📍 Payment Method: Pay at Venue

Thank you for choosing BookMyPitch.
We wish you a great game! 🏆

Regards,
BookMyPitch Team
`, fullName, fullName, toEmail, mobile, pitch, bookingDate, timeslot, price)

	message := []byte(
		"To: " + toEmail + "\r\n" +
			"Subject: " + subject + "\r\n" +
			"MIME-Version: 1.0\r\n" +
			"Content-Type: text/plain; charset=\"UTF-8\"\r\n\r\n" +
			body,
	)

	err := smtp.SendMail(
		smtpHost+":"+smtpPort,
		auth,
		from,
		[]string{toEmail},
		message,
	)

	if err != nil {
		fmt.Println("❌ Booking email error:", err)
	} else {
		fmt.Println("✅ Booking confirmation email sent to:", toEmail)
	}
}

//for forgot-password
func ForgotPassword(c *gin.Context) {
	var req struct {
		Email string `json:"email"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false})
		return
	}

	// check user exists
	var userID int
	err := config.DB.QueryRow(
		"SELECT user_id FROM users WHERE email = ?",
		req.Email,
	).Scan(&userID)

	if err != nil {
		// security: don't expose email existence
		c.JSON(http.StatusOK, gin.H{
			"success": true,
			"message": "If email exists, reset link has been sent",
		})
		return
	}

	// generate token
	token := utils.GenerateRandomToken(32)
	expiry := time.Now().Add(15 * time.Minute)

	_, err = config.DB.Exec(`
		UPDATE users 
		SET reset_token = ?, reset_token_expiry = ?
		WHERE email = ?
	`, token, expiry, req.Email)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false})
		return
	}

	go sendResetPasswordEmail(req.Email, token)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Reset link sent to your email",
	})
}

//for reset password
func ResetPassword(c *gin.Context) {
	var req struct {
		Token    string `json:"token"`
		Password string `json:"password"`
	}

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"success": false})
		return
	}

	if !isValidPassword(req.Password) {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Password is not strong enough",
		})
		return
	}

	var userID int
	var expiry time.Time

	err := config.DB.QueryRow(`
		SELECT user_id, reset_token_expiry
		FROM users
		WHERE reset_token = ?
	`, req.Token).Scan(&userID, &expiry)

	if err != nil || time.Now().After(expiry) {
		c.JSON(http.StatusUnauthorized, gin.H{
			"success": false,
			"message": "Invalid or expired token",
		})
		return
	}

	hashedPassword, _ := bcrypt.GenerateFromPassword([]byte(req.Password), 10)

	_, err = config.DB.Exec(`
		UPDATE users
		SET password = ?, reset_token = NULL, reset_token_expiry = NULL
		WHERE user_id = ?
	`, string(hashedPassword), userID)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"success": false})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Password updated successfully",
	})
}


//reset pass email
func sendResetPasswordEmail(toEmail, token string) {
	from := "jayshrikekan25@gmail.com"
	password := os.Getenv("GMAIL_APP_PASSWORD")

	link := fmt.Sprintf(
		"http://localhost:5173/reset-password?token=%s",
		token,
	)

	subject := "Reset Your Password - BookMyPitch"

	body := fmt.Sprintf(`
Hello,

You requested a password reset.

Click the link below to reset your password:
%s

⏳ This link will expire in 15 minutes.

If you did not request this, please ignore this email.

Thanks,
BookMyPitch Team
`, link)

	message := []byte(
		"To: " + toEmail + "\r\n" +
			"Subject: " + subject + "\r\n" +
			"MIME-Version: 1.0\r\n" +
			"Content-Type: text/plain; charset=UTF-8\r\n\r\n" +
			body,
	)

	smtp.SendMail(
		"smtp.gmail.com:587",
		smtp.PlainAuth("", from, password, "smtp.gmail.com"),
		from,
		[]string{toEmail},
		message,
	)
}


// 20/1/2026: Booking cancel mail
func sendCancelBookingEmail(
    toEmail string,
    fullName string,
    bookingID string,
    pitchName string,
    bookingDate string,
    timeslot string,
    price float64,
) {
    from := "jayshrikekan25@gmail.com"
    password := os.Getenv("GMAIL_APP_PASSWORD")
 
    if password == "" {
        fmt.Println("❌ GMAIL_APP_PASSWORD is empty")
        return
    }
 
    smtpHost := "smtp.gmail.com"
    smtpPort := "587"
 
    auth := smtp.PlainAuth("", from, password, smtpHost)
 
    subject := "Booking Cancelled - BookMyPitch ❌"
 
    body := fmt.Sprintf(`
Hello %s,
 
Your booking has been successfully cancelled. Below are the details:
 
📌 Booking ID   : %s
🏏 Pitch Name   : %s
📅 Booking Date : %s
⏰ Time Slot    : %s
💰 Amount       : ₹%.2f
 
💳 If payment was already made, your refund is currently being processed.
 
If you have any questions, feel free to contact us.
 
Thanks & Regards,
BookMyPitch Team
`, fullName, bookingID, pitchName, bookingDate, timeslot, price)
 
    message := []byte(
        "To: " + toEmail + "\r\n" +
            "Subject: " + subject + "\r\n" +
            "MIME-Version: 1.0\r\n" +
            "Content-Type: text/plain; charset=\"UTF-8\"\r\n\r\n" +
            body,
    )
 
    err := smtp.SendMail(
        smtpHost+":"+smtpPort,
        auth,
        from,
        []string{toEmail},
        message,
    )
 
    if err != nil {
        fmt.Println("❌ Cancel email error:", err)
    } else {
        fmt.Println("✅ Cancel email sent successfully to:", toEmail)
    }
}
 
 //28/1/2026: contact page form mail send

type ContactRequest struct {
	Name    string `json:"name"`
	Email   string `json:"email"`
	Subject string `json:"subject"`
	Message string `json:"message"`
}

func ContactHandler(c *gin.Context) {
	var req ContactRequest

	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{
			"success": false,
			"message": "Invalid JSON",
		})
		return
	}

	// ✅ SEND EMAIL ASYNC
	go sendContactEmail(req)

	c.JSON(http.StatusOK, gin.H{
		"success": true,
		"message": "Message received",
	})
}


func sendContactEmail(req ContactRequest) {
	from := "jayshrikekan25@gmail.com"
	password := os.Getenv("GMAIL_APP_PASSWORD")

	if password == "" {
		fmt.Println("❌ GMAIL_APP_PASSWORD missing")
		return
	}

	auth := smtp.PlainAuth("", from, password, "smtp.gmail.com")

	subject := "📩 New Contact Form Message - BookMyPitch"

	body := fmt.Sprintf(`
New contact form submission:

Name    : %s
Email   : %s
Subject : %s

Message:
%s
`, req.Name, req.Email, req.Subject, req.Message)

	msg := []byte(
		"To: " + from + "\r\n" +
			"Subject: " + subject + "\r\n" +
			"MIME-Version: 1.0\r\n" +
			"Content-Type: text/plain; charset=UTF-8\r\n\r\n" +
			body,
	)

	err := smtp.SendMail(
		"smtp.gmail.com:587",
		auth,
		from,
		[]string{from}, // send to admin email
		msg,
	)

	if err != nil {
		fmt.Println("❌ Contact email error:", err)
	} else {
		fmt.Println("✅ Contact email sent")
	}
}


 
