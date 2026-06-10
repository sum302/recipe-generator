import OpenAI from 'openai';

/**
 * @desc    Generate recipe suggestions using OpenAI
 * @route   POST /api/ai/generate
 * @access  Private
 */
export const generateRecipe = async (req, res, next) => {
  try {
    const { ingredients } = req.body;

    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({
        success: false,
        message: 'AI service is not configured. Please set OPENAI_API_KEY in environment variables.',
      });
    }

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const prompt = `You are a professional chef. Based on these available ingredients: "${ingredients}", 
    suggest a delicious recipe. Return ONLY valid JSON with this exact structure (no markdown, no code blocks):
    {
      "name": "Recipe Name",
      "ingredients": ["ingredient 1 with quantity", "ingredient 2 with quantity"],
      "instructions": ["Step 1", "Step 2", "Step 3"],
      "cookingTime": "30 minutes",
      "nutritionalInfo": {
        "calories": "350 kcal",
        "protein": "15g",
        "carbs": "40g",
        "fat": "12g"
      }
    }`;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful cooking assistant. Always respond with valid JSON only.',
        },
        { role: 'user', content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 1000,
    });

    const content = completion.choices[0].message.content.trim();

    // Parse JSON response (handle potential markdown wrapping)
    let recipe;
    try {
      const jsonStr = content.replace(/```json\n?|\n?```/g, '').trim();
      recipe = JSON.parse(jsonStr);
    } catch {
      return res.status(500).json({
        success: false,
        message: 'Failed to parse AI response. Please try again.',
        raw: content,
      });
    }

    res.json({ success: true, data: recipe });
  } catch (error) {
    if (error.status === 401) {
      return res.status(503).json({ success: false, message: 'Invalid OpenAI API key' });
    }
    next(error);
  }
};
