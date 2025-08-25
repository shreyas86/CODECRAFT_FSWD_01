import Message from "../model/message.js";


// Create a new message
export const createMessage = async (req, res) => {
  const { title, message } = req.body;

  if (!title || !message) {
    return res.status(400).json({ message: "Title and message are required" });
  }

  try {
    const newMessage = await Message.create({
      title,
      message,
      user: req.user._id, // user is added by protect middleware
    });

    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ message: "Error creating message", error: error.message });
  }
};
export const getMessages = async (req, res) => {
  try {
    // ✅ Only fetch messages of the logged-in user
    const messages = await Message.find({ user: req.user._id })
      .populate("user", "name email -_id")
      .sort({ createdAt: -1 });

    res.json(messages);
  } catch (error) {
    res.status(500).json({ message: "Error fetching messages", error: error.message });
  }
};
// Delete a message by ID
export const deleteMessage = async (req, res) => {
  try {
    const msg = await Message.findById(req.params.id);

    if (!msg) {
      return res.status(404).json({ message: "Message not found" });
    }

    // check if the logged-in user is the owner
    if (msg.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized to delete this message" });
    }

    await msg.deleteOne();
    res.json({ message: "Message deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting message", error: error.message });
  }
};
