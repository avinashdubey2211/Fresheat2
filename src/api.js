export async function loginUser(userData) {
  try {
    const res = await fetch("https://m1blog.aaragroups.com/send-otp/", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(userData),
    });

    if (!res.ok) throw new Error("Login failed!");

    const data = await res.json();
    return data;
  } catch (err) {
    console.error("❌ API Error:", err);
    throw err;
  }
}
