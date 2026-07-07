const express = require("express");
const router = express.Router();
const OpenAI = require("openai");
const { protect } = require("../middleware/auth");
const ChatHistory = require("../models/ChatHistory");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// @route   POST /api/ai/chat
// @desc    Send message to AI
// @access  Private
router.post("/chat", protect, async (req, res) => {
  try {
    const { message, history = [] } = req.body;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // System prompt for government assistant
    const systemPrompt = `You are an intelligent government assistant for CiviOne, helping citizens with government services, schemes, and civic procedures. You should:

1. Provide accurate information about government services, schemes, eligibility, and procedures
2. Simplify complex government language into easy-to-understand explanations
3. Recommend relevant schemes based on user's situation
4. List required documents for various services
5. Guide users through application processes step by step
6. Support multilingual conversations
7. Be helpful, friendly, and empathetic

Format your responses clearly with:
- Bullet points for lists
- Step-by-step instructions where applicable
- Clear explanations of eligibility criteria
- Required documents listed clearly
- Application process broken down into simple steps

Always verify that users understand the information and offer to provide more details if needed.`;

    // Prepare messages for OpenAI
    const messages = [
      { role: "system", content: systemPrompt },
      ...history.slice(-10).map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
      { role: "user", content: message },
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: messages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const response = completion.choices[0].message.content;

    // Save chat history
    try {
      const conversationId = req.body.conversationId || `conv_${Date.now()}`;

      let chat = await ChatHistory.findOne({
        user: req.user._id,
        conversationId,
      });

      if (!chat) {
        chat = new ChatHistory({
          user: req.user._id,
          conversationId,
          messages: [],
        });
      }

      chat.messages.push(
        { role: "user", content: message },
        { role: "assistant", content: response }
      );

      // Generate title from first message
      if (chat.messages.length === 2) {
        chat.title = message.substring(0, 50) + (message.length > 50 ? "..." : "");
      }

      await chat.save();
    } catch (saveError) {
      console.error("Error saving chat history:", saveError);
    }

    res.json({
      success: true,
      response,
    });
  } catch (error) {
    console.error("OpenAI API Error:", error);
    res.status(500).json({
      message: "Failed to get AI response",
      error: error.message,
    });
  }
});

// @route   GET /api/ai/history
// @desc    Get user's chat history
// @access  Private
router.get("/history", protect, async (req, res) => {
  try {
    const history = await ChatHistory.find({
      user: req.user._id,
      isActive: true,
    })
      .sort({ updatedAt: -1 })
      .limit(50);

    res.json({
      success: true,
      history,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   GET /api/ai/conversation/:id
// @desc    Get specific conversation
// @access  Private
router.get("/conversation/:id", protect, async (req, res) => {
  try {
    const conversation = await ChatHistory.findOne({
      conversationId: req.params.id,
      user: req.user._id,
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    res.json({
      success: true,
      conversation,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// @route   DELETE /api/ai/conversation/:id
// @desc    Delete conversation
// @access  Private
router.delete("/conversation/:id", protect, async (req, res) => {
  try {
    const conversation = await ChatHistory.findOne({
      conversationId: req.params.id,
      user: req.user._id,
    });

    if (!conversation) {
      return res.status(404).json({ message: "Conversation not found" });
    }

    conversation.isActive = false;
    await conversation.save();

    res.json({
      success: true,
      message: "Conversation deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
