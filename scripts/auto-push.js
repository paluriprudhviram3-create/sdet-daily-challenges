import axios from 'axios';
import { sdetChallenges } from '../src/generator.js';

const token = process.env.GH_PAT || process.env.GITHUB_TOKEN;
const owner = process.env.GITHUB_OWNER || 'paluriprudhviram3-create';
const repo = process.env.GITHUB_REPO || 'sdet-daily-challenges';
const geminiKey = process.env.GEMINI_API_KEY;

async function generateWithGemini(nextDayNumber) {
  const dayId = `day-${String(nextDayNumber).padStart(3, '0')}`;
  const prompt = `Generate a practical Java + Selenium + TestNG SDET coding challenge for ${dayId}.
Return ONLY valid JSON (no markdown fences) with these exact keys:
{
  "id": "${dayId}",
  "dayName": "Day ${nextDayNumber}",
  "title": "Java Selenium ...",
  "category": "Java Selenium ...",
  "difficulty": "Intermediate or Advanced",
  "tags": ["Java", "Selenium", "TestNG", "SDET"],
  "description": "One sentence description",
  "codeFilename": "HelperClass.java",
  "testFilename": "FeatureTest.java",
  "codeContent": "complete Java class source",
  "testContent": "complete TestNG test class source",
  "readmeContent": "markdown explanation"
}`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`;
  const res = await axios.post(url, {
    contents: [{ parts: [{ text: prompt }] }],
    generationConfig: { responseMimeType: 'application/json' }
  });

  const text = res.data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty response from Gemini API');
  return JSON.parse(text);
}

async function run() {
  if (!token) {
    console.error('GH_PAT or GITHUB_TOKEN environment variable is missing.');
    process.exit(1);
  }

  let existing = [];
  try {
    const res = await axios.get(`https://api.github.com/repos/${owner}/${repo}/contents/challenges`, {
      headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json' }
    });
    existing = res.data.map(item => item.name);
  } catch (err) {
    console.log('No existing challenges directory found or error:', err.message);
  }

  // Find first challenge from curated bank that hasn't been pushed yet
  let nextChallenge = sdetChallenges.find(c => !existing.includes(`${c.id}-${c.tags[0].toLowerCase()}`));

  // Fallback to Gemini API dynamic generation once static bank is exhausted
  if (!nextChallenge && geminiKey) {
    const javaDayNums = existing
      .map(name => {
        const match = name.match(/^day-(\d+)-java$/);
        return match ? parseInt(match[1], 10) : 0;
      });
    const nextDayNum = Math.max(sdetChallenges.length, ...javaDayNums) + 1;
    console.log(`Static bank exhausted. Generating day-${String(nextDayNum).padStart(3, '0')} via Gemini API...`);
    nextChallenge = await generateWithGemini(nextDayNum);
  }

  if (!nextChallenge) {
    console.log('All configured challenges are already pushed. Add more to src/generator.js or set GEMINI_API_KEY secret.');
    return;
  }

  console.log(`Pushing next challenge: ${nextChallenge.id} - ${nextChallenge.title}`);

  const folderPath = `challenges/${nextChallenge.id}-${nextChallenge.tags[0].toLowerCase()}`;
  const files = [
    { path: `${folderPath}/${nextChallenge.codeFilename}`, content: nextChallenge.codeContent },
    { path: `${folderPath}/${nextChallenge.testFilename}`, content: nextChallenge.testContent },
    { path: `${folderPath}/README.md`, content: nextChallenge.readmeContent }
  ];

  for (const f of files) {
    const url = `https://api.github.com/repos/${owner}/${repo}/contents/${f.path}`;
    let sha;
    try {
      const getRes = await axios.get(url, {
        headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json' }
      });
      sha = getRes.data.sha;
    } catch (e) {}

    await axios.put(url, {
      message: `feat(sdet-daily): add ${nextChallenge.id} - ${nextChallenge.title}`,
      content: Buffer.from(f.content).toString('base64'),
      sha: sha || undefined
    }, {
      headers: { Authorization: `token ${token}`, Accept: 'application/vnd.github.v3+json' }
    });
    console.log(`Pushed: ${f.path}`);
  }

  console.log('Daily challenge committed successfully!');
}

run().catch(err => {
  console.error('Run failed:', err.response?.data || err.message);
  process.exit(1);
});
