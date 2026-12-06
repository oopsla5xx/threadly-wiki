package utils

import (
	"crypto/hmac"
	"crypto/rand"
	"crypto/sha256"
	"crypto/subtle"
	"encoding/hex"
	"fmt"
	"math/big"
)

const (
	otpLength = 6
	otpLimit  = 1000000
)

func GenerateOTP() (string, error) {
	n, err := rand.Int(rand.Reader, big.NewInt(otpLimit))
	if err != nil {
		return "", fmt.Errorf("failed to generate OTP: %w", err)
	}

	return fmt.Sprintf("%0*d", otpLength, n.Int64()), nil
}

func GenerateRegistrationToken() (string, error) {
	b := make([]byte, 32)
	if _, err := rand.Read(b); err != nil {
		return "", fmt.Errorf("failed to generate registration token: %w", err)
	}
	return hex.EncodeToString(b), nil
}

func HashSecret(secret, value string) string {
	mac := hmac.New(sha256.New, []byte(secret))
	mac.Write([]byte(value))
	return hex.EncodeToString(mac.Sum(nil))
}

func VerifySecret(secret, value, hash string) bool {
	actualHash := HashSecret(secret, value)
	return subtle.ConstantTimeCompare([]byte(actualHash), []byte(hash)) == 1
}
