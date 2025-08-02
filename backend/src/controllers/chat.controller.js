// chat.controller.js
import { generateStreamToken } from "../lib/stream.js";

export async function getStreamToken(req, res) {
  try {
    if (!req.user || !req.user.id) {
      console.log("❌ No user found in request");
      return res.status(401).json({ message: "Unauthorized - No user" });
    }

    const token = await generateStreamToken(req.user.id); // ✅ await here

    if (!token || typeof token !== "string") {
      console.log("❌ Failed to generate token for user:", req.user.id);
      return res.status(500).json({ message: "Could not generate token" });
    }

    res.status(200).json({ token });
  } catch (error) {
    console.log("Error in getStreamToken controller:", error.message);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
