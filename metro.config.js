const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

// Completely disable Expo's CORS middleware
process.env.EXPO_NO_CORS = "true";
process.env.EXPO_NO_CORS_MIDDLEWARE = "true";
process.env.EXPO_DISABLE_CORS = "true";
process.env.EXPO_SKIP_CORS_CHECK = "true";

const config = getDefaultConfig(__dirname);

// Configure for local network access
config.server = {
  port: 8081,
  host: "0.0.0.0",
};

// Ensure resolver is properly configured
config.resolver = {
  ...config.resolver,
  platforms: ["ios", "android", "native", "web"],
};

// Completely replace the middleware stack
config.server.enhanceMiddleware = (middleware, server) => {
  return (req, res, next) => {
    // Log all incoming requests for debugging
    const origin = req.headers.origin;
    const referer = req.headers.referer;
    const method = req.method;
    const url = req.url;

    console.log(`\n=== INCOMING REQUEST ===`);
    console.log(`Method: ${method}`);
    console.log(`URL: ${url}`);
    console.log(`Origin: ${origin}`);
    console.log(`Referer: ${referer}`);
    console.log(`User-Agent: ${req.headers["user-agent"]}`);
    console.log(`========================\n`);

    // Set the most permissive CORS headers possible
    // Allow specific origins including Tempo development environment
    const allowedOrigins = [
      "https://app.tempo.new",
      "https://magical-blackwell5-ru5tu.view-3.tempo-dev.app",
      "http://localhost:3000",
      "http://localhost:8081",
      "*",
    ];

    const requestOrigin = req.headers.origin || req.headers.referer;
    const allowOrigin = allowedOrigins.includes(requestOrigin)
      ? requestOrigin
      : "*";

    const corsHeaders = {
      "Access-Control-Allow-Origin": allowOrigin,
      "Access-Control-Allow-Methods": "*",
      "Access-Control-Allow-Headers": "*",
      "Access-Control-Allow-Credentials": "true",
      "Access-Control-Max-Age": "86400",
      "Access-Control-Expose-Headers": "*",
      Vary: "Origin",
      "X-Content-Type-Options": "nosniff",
      "Cross-Origin-Embedder-Policy": "unsafe-none",
      "Cross-Origin-Opener-Policy": "unsafe-none",
      "Cross-Origin-Resource-Policy": "cross-origin",
    };

    // Apply CORS headers to all responses
    Object.entries(corsHeaders).forEach(([key, value]) => {
      res.setHeader(key, value);
    });

    // Handle preflight requests immediately
    if (req.method === "OPTIONS") {
      console.log(
        "✅ Handling OPTIONS preflight request - responding with 200",
      );
      res.writeHead(200, {
        ...corsHeaders,
        "Content-Length": "0",
        "Content-Type": "text/plain",
      });
      res.end();
      return;
    }

    // Wrap the original middleware to ensure CORS headers are maintained
    const originalEnd = res.end;
    res.end = function (...args) {
      // Re-apply CORS headers before ending response
      Object.entries(corsHeaders).forEach(([key, value]) => {
        if (!res.headersSent) {
          res.setHeader(key, value);
        }
      });
      return originalEnd.apply(this, args);
    };

    // Continue to the original middleware
    try {
      return middleware(req, res, next);
    } catch (error) {
      console.error("Middleware error:", error);
      if (!res.headersSent) {
        Object.entries(corsHeaders).forEach(([key, value]) => {
          res.setHeader(key, value);
        });
        res.writeHead(500, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Internal server error" }));
      }
    }
  };
};

module.exports = withNativeWind(config, { input: "./global.css" });
