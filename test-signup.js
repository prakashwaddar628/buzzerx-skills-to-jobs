// test-signup.js
const testSignup = async () => {
  console.log("🚀 Testing Signup API...");

  try {
    const response = await fetch("http://localhost:3000/api/signup", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fullName: "API Test User",
        email: `test-${Date.now()}@example.com`, 
        password: "password123"
      }),
    });

    const data = await response.json();

    if (response.ok) {
      console.log("✅ SUCCESS:", data);
      console.log("👉 Check your 'Users' table in Azure SQL to confirm.");
    } else {
      console.error("❌ FAILED:", data);
    }
  } catch (error) {
    console.error("🔥 Network Error:", error);
  }
};

testSignup();