// Test script to check available routes
const express = require("express");
const authRoutes = require("../routes/auth");

const app = express();
app.use(express.json());

// Mount auth routes
app.use("/api/auth", authRoutes);

// List all routes
function listRoutes(app) {
  const routes = [];
  app._router.stack.forEach(function(middleware) {
    if (middleware.route) {
      routes.push(middleware.route);
    } else if (middleware.name === 'router') {
      middleware.handle.stack.forEach(function(handler) {
        let route = handler.route;
        route && routes.push(route);
      });
    }
  });
  return routes;
}

console.log("🔍 Checking available routes...");

// Check if auth routes have the admin-login endpoint
if (authRoutes && authRoutes.stack) {
  console.log("📋 Auth router stack:");
  authRoutes.stack.forEach((layer, index) => {
    if (layer.route) {
      const methods = Object.keys(layer.route.methods);
      console.log(`  ${index + 1}. ${methods.join(',').toUpperCase()} ${layer.route.path}`);
    }
  });
} else {
  console.log("❌ Auth routes not found or no stack");
}

app.listen(5001, () => {
  console.log("✅ Test server running on port 5001");
  
  // Test the route directly
  const testRoute = authRoutes.stack?.find(layer => 
    layer.route && layer.route.path === '/admin-login'
  );
  
  if (testRoute) {
    console.log("✅ Found admin-login route!");
  } else {
    console.log("❌ admin-login route not found!");
  }
  
  process.exit(0);
});
