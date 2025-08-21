// backend/lib/stream.js
import { StreamChat } from "stream-chat";
import "dotenv/config";

const apiKey = process.env.STREAM_API_KEY;
const apiSecret = process.env.STREAM_API_SECRET;

if (!apiKey || !apiSecret) {
  console.error("Stream API key or Secret is missing");
}

// Connect to Stream API
const streamClient = StreamChat.getInstance(apiKey, apiSecret, {
  timeout: 10000, // 10 seconds
  region: "sgp",
});

export const upsertStreamUser = async (userData) => {
  try {
    // Make sure we include 'name' for display purposes
    const userWithDisplayName = {
      id: userData.id,
      name: userData.contactName || userData.username || `User ${userData.id}`,
      image: userData.image || "https://cdn-icons-png.flaticon.com/512/149/149071.png",
    };

    await streamClient.upsertUsers([userWithDisplayName]);
    return userWithDisplayName;
  } catch (error) {
    console.error("Error upserting Stream user:", error);
  }
};

export const generateStreamToken = (userId) => {
  try {
    return streamClient.createToken(userId.toString());
  } catch (error) {
    console.error("Error generating Stream token:", error);
  }
};
