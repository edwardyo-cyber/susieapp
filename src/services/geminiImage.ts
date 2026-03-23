const GEMINI_API_URL =
  'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-image:generateContent';

const NANO_BANANA_STYLE_PROMPT = `You are a kawaii character illustrator specializing in cute "Girl Emoji Set" style stickers.

Generate a single cute chibi anime girl illustration. The character MUST always be the SAME girl with these EXACT features:
- Brown wavy/curly shoulder-length hair with side-swept bangs
- Large round brown eyes with simple black outlines
- Small nose (just two dots), small mouth
- Rosy pink circles on both cheeks (blush marks)
- Light/fair skin tone

Clothing style (vary the color per image but keep the style consistent):
- Simple pastel-colored top with Peter Pan collar, small buttons down the front
- Occasional small bows, ribbons, or hair accessories
- Color rotation: mint green, lavender/purple, pale yellow, light pink, baby blue
- Clean simple clothing with no complex patterns

Art style requirements:
- Clean black outlines (medium weight, consistent thickness)
- Flat colors with minimal shading (cel-shaded look)
- Very light pink (#FFE4E8) or white background — NO complex backgrounds
- Upper body/bust shot composition (head to mid-torso)
- Chibi proportions: large head relative to body
- Simple, clean, sticker-like quality
- NO text, NO words, NO writing anywhere in the image
- Square aspect ratio, character centered

The girl's EXPRESSION and GESTURE must clearly convey the sentence meaning:
- Happy/greeting: bright smile, waving hand, sparkly eyes
- Sad/sorry: teary eyes, downturned mouth, hands together
- Thankful/please: hands pressed together (prayer position), grateful smile
- Excited/glad: big open-mouth smile, both hands up, heart floating nearby
- Thinking/wondering: finger on chin, tilted head, curious expression
- Angry/frustrated: puffed cheeks, crossed arms, furrowed brows
- Sleepy/tired: closed eyes, "zzz" symbols, droopy expression
- Love/affection: holding a small heart, blushing, happy squinting eyes
- Eating/food: holding chopsticks or food item, happy expression
- Waving goodbye: waving hand, gentle smile, slight head tilt`;

/**
 * Generate a cute kawaii girl illustration for a Japanese sentence using Gemini.
 * Returns a base64 data URI string, or null on failure.
 */
export async function generateIllustration(
  sentence: string,
  english: string,
  apiKey: string
): Promise<string | null> {
  try {
    const prompt = `${NANO_BANANA_STYLE_PROMPT}

Sentence to illustrate: "${english}"
(Japanese: ${sentence})

Draw the kawaii girl clearly expressing this sentence's meaning through her facial expression and gesture. Keep the style consistent with a cute sticker/emoji aesthetic.`;

    const response = await fetch(`${GEMINI_API_URL}?key=${apiKey}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: [{ parts: [{ text: prompt }] }],
        generationConfig: {
          responseModalities: ['IMAGE', 'TEXT'],
        },
      }),
    });

    if (!response.ok) {
      const errorText = await response.text().catch(() => '');
      console.warn('Gemini API error:', response.status, errorText.substring(0, 200));
      return null;
    }

    const data = await response.json();
    const parts = data?.candidates?.[0]?.content?.parts;
    if (!parts) return null;

    const imagePart = parts.find((p: any) => p.inlineData);
    if (!imagePart?.inlineData?.data) return null;

    const mimeType = imagePart.inlineData.mimeType || 'image/png';
    return `data:${mimeType};base64,${imagePart.inlineData.data}`;
  } catch (error) {
    console.warn('Failed to generate illustration:', error);
    return null;
  }
}
