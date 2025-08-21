import { StreamChat } from "stream-chat";
import { generateStreamToken } from "../lib/stream.js";

const serverClient = StreamChat.getInstance(
  process.env.STREAM_API_KEY,
  process.env.STREAM_API_SECRET
);

export async function initChat(req, res) {
  try {
    const userId = req.user._id.toString();
    const { targetUserId, targetUserName, targetUserImage } = req.body;

    const usersToUpsert = [
      {
        id: userId,
        name: req.user.fullName,
        image: req.user.profilePic,
      },
    ];

    if (targetUserId) {
      usersToUpsert.push({
        id: targetUserId,
        name: targetUserName || "Unknown User",
        image: targetUserImage || null,
      });
    }

    await serverClient.upsertUsers(usersToUpsert);

    const token = generateStreamToken(userId);

    res.status(200).json({ token });
  } catch (error) {
    console.error("❌ Error in initChat controller:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}

export async function getToken(req, res) {
  try {
    const userId = req.user._id.toString();
    const token = generateStreamToken(userId);
    res.status(200).json({ token });
  } catch (error) {
    console.error("❌ Error generating token:", error);
    res.status(500).json({ message: "Internal Server Error" });
  }
}
