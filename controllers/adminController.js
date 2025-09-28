const Api_keys = require('../models/Api_keys');
const Key = require('../models/Api_keys');


exports.createApiKey = async (req, res) => {
  try {
    const { user_name } = req.body;
    if (!user_name) {
      return res.status(400).json({ message: "user_name est requis" });
    }

    const apiKeyValue = "ma_cle_en_dur_123456";

    const apiKey = await Key.create({
      user_name,
      api_key: apiKeyValue,
      actif: true,
    });

    res.status(201).json({
      message: "API key created successfully",
      user: apiKey.user_name,
      apiKey: apiKey.api_key,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error creating API key",
      error: error.message,
    });
  }
};

exports.allUsersKey = async (req, res) => {
  try {
    const apiKeys = await Api_keys.find().select('-api_key');
    res.status(200).json({
      message: "API keys fetched successfully",
      apiKeys: apiKeys,
    });
  } catch (error) {
    res.status(500).json({
      message: "Error fetching API keys",
      error: error.message,
    });
  }
};