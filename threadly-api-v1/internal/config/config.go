package config

import (
	"errors"
	"fmt"
	"time"
)

const (
	EnvironmentDevelopment = "development"
	EnvironmentProduction  = "production"
)

const (
	LogFormatJSON    = "json"
	LogFormatConsole = "console"

	LogOutputStdout = "stdout"
	LogOutputFile   = "file"
)

type Config struct {
	App       AppConfig       `mapstructure:"app"`
	HTTP      HTTPConfig      `mapstructure:"http"`
	Log       LogConfig       `mapstructure:"log"`
	Databases DatabasesConfig `mapstructure:"databases"`
	Redis     RedisConfig     `mapstructure:"redis"`
	Auth      AuthConfig      `mapstructure:"auth"`
	RateLimit RateLimitConfig `mapstructure:"rate_limit"`
}

type AppConfig struct {
	Name string `mapstructure:"name"`
	// Environment is set from APP_ENV, not from the config files.
	Environment string `mapstructure:"-"`
}

type HTTPConfig struct {
	Host            string        `mapstructure:"host"`
	Port            int           `mapstructure:"port"`
	ReadTimeout     time.Duration `mapstructure:"read_timeout"`
	WriteTimeout    time.Duration `mapstructure:"write_timeout"`
	IdleTimeout     time.Duration `mapstructure:"idle_timeout"`
	ShutdownTimeout time.Duration `mapstructure:"shutdown_timeout"`
	CORS            CORSConfig    `mapstructure:"cors"`
	TrustedProxies  []string      `mapstructure:"trusted_proxies"`
}

type CORSConfig struct {
	AllowOrigins []string `mapstructure:"allow_origins"`
}

type LogConfig struct {
	Level   string        `mapstructure:"level"`
	Format  string        `mapstructure:"format"`
	Outputs []string      `mapstructure:"outputs"`
	File    LogFileConfig `mapstructure:"file"`
}

type LogFileConfig struct {
	Path       string `mapstructure:"path"`
	MaxSizeMB  int    `mapstructure:"max_size_mb"`
	MaxBackups int    `mapstructure:"max_backups"`
	MaxAgeDays int    `mapstructure:"max_age_days"`
	Compress   bool   `mapstructure:"compress"`
}

type DatabasesConfig struct {
	Primary DatabaseConfig `mapstructure:"primary"`
}

type DatabaseConfig struct {
	URL             string        `mapstructure:"url"`
	MaxConns        int32         `mapstructure:"max_conns"`
	MinConns        int32         `mapstructure:"min_conns"`
	MaxConnLifetime time.Duration `mapstructure:"max_conn_lifetime"`
	MaxConnIdleTime time.Duration `mapstructure:"max_conn_idle_time"`
}

type AuthConfig struct {
	OTPHMACSecret string `mapstructure:"otp_hmac_secret"`
}

type RateLimitConfig struct {
	GuardTimeout time.Duration      `mapstructure:"guard_timeout"`
	KeySecret    string             `mapstructure:"key_secret"`
	OTP          OTPRateLimitConfig `mapstructure:"otp"`
}

type OTPRateLimitConfig struct {
	Request OTPRequestRateLimitConfig `mapstructure:"request"`
}

type OTPRequestRateLimitConfig struct {
	Email RateLimitRule `mapstructure:"email"`
	IP    RateLimitRule `mapstructure:"ip"`
}

type RateLimitRule struct {
	Limit  int           `mapstructure:"limit"`
	Window time.Duration `mapstructure:"window"`
}

type RedisConfig struct {
	Addr         string        `mapstructure:"addr"`
	Password     string        `mapstructure:"password"`
	DB           int           `mapstructure:"db"`
	PoolSize     int           `mapstructure:"pool_size"`
	DialTimeout  time.Duration `mapstructure:"dial_timeout"`
	ReadTimeout  time.Duration `mapstructure:"read_timeout"`
	WriteTimeout time.Duration `mapstructure:"write_timeout"`
}

// Validate reports every invalid field at once so startup fails with a complete message.
func (c *Config) Validate() error {
	var errs []error

	if c.HTTP.Port < 1 || c.HTTP.Port > 65535 {
		errs = append(errs, fmt.Errorf("http.port must be in 1-65535, got %d", c.HTTP.Port))
	}

	if c.HTTP.ShutdownTimeout <= 0 {
		errs = append(errs, errors.New("http.shutdown_timeout must be positive"))
	}

	if len(c.HTTP.CORS.AllowOrigins) == 0 {
		errs = append(errs, errors.New("CORS_ALLOW_ORIGINS is required"))
	}

	errs = append(errs, c.Log.validate()...)

	primary := c.Databases.Primary

	if primary.URL == "" {
		errs = append(errs, errors.New("DATABASE_URL is required"))
	}

	if primary.MinConns < 0 || primary.MaxConns < 1 || primary.MinConns > primary.MaxConns {
		errs = append(errs, fmt.Errorf(
			"databases.primary: need 0 <= min_conns <= max_conns and max_conns >= 1, got min=%d max=%d",
			primary.MinConns, primary.MaxConns,
		))
	}

	errs = append(errs, c.Redis.validate()...)

	if len(c.Auth.OTPHMACSecret) < 32 {
		errs = append(errs, errors.New("OTP_HMAC_SECRET is required and must be at least 32 characters"))
	}

	errs = append(errs, c.RateLimit.validate()...)

	if c.RateLimit.KeySecret != "" && c.RateLimit.KeySecret == c.Auth.OTPHMACSecret {
		errs = append(errs, errors.New("RATE_LIMIT_KEY_SECRET must differ from OTP_HMAC_SECRET"))
	}

	return errors.Join(errs...)
}

func (r *RateLimitConfig) validate() []error {
	var errs []error

	if r.GuardTimeout <= 0 {
		errs = append(errs, errors.New("rate_limit.guard_timeout must be positive"))
	}

	if len(r.KeySecret) < 32 {
		errs = append(errs, errors.New("RATE_LIMIT_KEY_SECRET is required and must be at least 32 characters"))
	}

	errs = append(errs, r.OTP.Request.Email.validate("rate_limit.otp.request.email")...)
	errs = append(errs, r.OTP.Request.IP.validate("rate_limit.otp.request.ip")...)

	return errs
}

func (r RateLimitRule) validate(name string) []error {
	if r.Limit < 1 || r.Window <= 0 {
		return []error{fmt.Errorf("%s: need limit >= 1 and window > 0, got limit=%d window=%s", name, r.Limit, r.Window)}
	}

	return nil
}

func (r *RedisConfig) validate() []error {
	var errs []error

	if r.Addr == "" {
		errs = append(errs, errors.New("redis.addr (REDIS_ADDR) is required"))
	}

	if r.DB < 0 || r.PoolSize < 1 {
		errs = append(errs, fmt.Errorf("redis: need db >= 0 and pool_size >= 1, got db=%d pool_size=%d", r.DB, r.PoolSize))
	}

	return errs
}

func (l *LogConfig) validate() []error {
	var errs []error

	if l.Format != LogFormatJSON && l.Format != LogFormatConsole {
		errs = append(errs, fmt.Errorf("log.format must be %q or %q, got %q", LogFormatJSON, LogFormatConsole, l.Format))
	}

	if len(l.Outputs) == 0 {
		errs = append(errs, errors.New("log.outputs must not be empty"))
	}

	for _, output := range l.Outputs {
		switch output {
		case LogOutputStdout:
		case LogOutputFile:
			if l.File.Path == "" {
				errs = append(errs, errors.New("log.file.path is required when log.outputs contains file"))
			}

			if l.File.MaxSizeMB <= 0 || l.File.MaxBackups < 0 || l.File.MaxAgeDays < 0 {
				errs = append(errs, fmt.Errorf(
					"log.file: need max_size_mb > 0, max_backups >= 0, max_age_days >= 0, got %d/%d/%d",
					l.File.MaxSizeMB, l.File.MaxBackups, l.File.MaxAgeDays,
				))
			}
		default:
			errs = append(errs, fmt.Errorf("log.outputs: unknown output %q", output))
		}
	}

	return errs
}
