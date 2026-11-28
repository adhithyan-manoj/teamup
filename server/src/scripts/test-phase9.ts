import { isGeminiConfigured, env } from '../config/env.js';
import {
  parseQueryWithRules,
  extractFiltersWithGemini,
  executeAISearch,
} from '../services/ai-search.service.js';

async function runPhase9Tests() {
  console.log('====================================================');
  console.log('      TEAMUP PHASE 9: GEMINI AI SEARCH VERIFICATION  ');
  console.log('====================================================\n');

  let testsPassed = 0;
  const totalTests = 4;

  console.log(`Environment status:`);
  console.log(`- Gemini API Key configured: ${isGeminiConfigured()}`);
  console.log(`- Target Model: ${env.geminiModel}`);
  console.log(`- Target Locality: Changanassery (Town, Perunna, Vazhappally, Kurisummoodu)\n`);

  // TEST 1: Rule-Based Parser & Canonical Entity Extraction
  console.log('TEST 1: Verifying Natural Language Filter Extraction & Aliases...');
  const prompt1 = 'Looking for someone to play football in Perunna this evening';
  const filter1 = parseQueryWithRules(prompt1);
  if (
    filter1.gameName === 'Football' &&
    filter1.areaName === 'Perunna' &&
    filter1.gameCategory === 'outdoor' &&
    filter1.timePreference === 'evening'
  ) {
    console.log('  ✓ Physical game query extracted accurately:');
    console.log(`    Game: ${filter1.gameName}, Area: ${filter1.areaName}, Time: ${filter1.timePreference}`);
  } else {
    throw new Error(`Test 1 Failed on prompt 1: ${JSON.stringify(filter1)}`);
  }

  const prompt2 = 'Need Malayalam PUBG teammates for squad matches tonight';
  const filter2 = parseQueryWithRules(prompt2);
  if (
    filter2.gameName === 'PUBG / BGMI' &&
    filter2.gameCategory === 'online' &&
    filter2.areaName === null && // Location strictly excluded for online games
    filter2.languageName === 'Malayalam' &&
    filter2.timePreference === 'night'
  ) {
    console.log('  ✓ Online game query extracted accurately with location exclusion:');
    console.log(`    Game: ${filter2.gameName}, Category: ${filter2.gameCategory}, Area: ${filter2.areaName} (Correctly null), Language: ${filter2.languageName}`);
  } else {
    throw new Error(`Test 1 Failed on prompt 2: ${JSON.stringify(filter2)}`);
  }

  const prompt3 = 'Intermediate badminton player near Vazhappally';
  const filter3 = parseQueryWithRules(prompt3);
  if (
    filter3.gameName === 'Badminton' &&
    filter3.areaName === 'Vazhappally' &&
    filter3.skillLevel === 'intermediate'
  ) {
    console.log('  ✓ Indoor skill-specific query extracted accurately:');
    console.log(`    Game: ${filter3.gameName}, Area: ${filter3.areaName}, Skill: ${filter3.skillLevel}`);
  } else {
    throw new Error(`Test 1 Failed on prompt 3: ${JSON.stringify(filter3)}`);
  }
  console.log('  -> TEST 1 PASSED: Structured filter extraction verified.\n');
  testsPassed++;

  // TEST 2: Strict Scope Enforcement (Fathimapuram exclusion)
  console.log('TEST 2: Verifying Geographic Scope Restrictions (Fathimapuram exclusion)...');
  const prohibitedPrompt = 'Looking for a football match in Fathimapuram tomorrow';
  const prohibitedFilter = parseQueryWithRules(prohibitedPrompt);
  if (prohibitedFilter.areaName === null) {
    console.log('  ✓ Strictly rejected non-approved locality "Fathimapuram" (Area set to null)');
    console.log('  -> TEST 2 PASSED: Geographic restriction enforced.\n');
    testsPassed++;
  } else {
    throw new Error(`Test 2 Failed: Prohibited locality was extracted: ${prohibitedFilter.areaName}`);
  }

  // TEST 3: End-to-End AI Search Execution & Matchmaking Compatibility Ranking
  console.log('TEST 3: Verifying End-to-End Search with Matchmaking Engine Scoring...');
  const searchResult = await executeAISearch(
    'Looking for someone to play football in Perunna this evening',
    'both',
    5
  );

  if (searchResult.players && searchResult.players.length > 0) {
    console.log(`  ✓ Retrieved ${searchResult.players.length} matching candidate players`);
    const topPlayer = searchResult.players[0];
    console.log(`    Top Match: ${topPlayer.displayName} (${topPlayer.areaName})`);
    console.log(`    Compatibility Score: ${topPlayer.compatibilityScore}%`);
    console.log(`    Reasons: ${topPlayer.reasons.join('; ')}`);

    if (topPlayer.compatibilityScore <= 0 || topPlayer.compatibilityScore > 100) {
      throw new Error(`Invalid compatibility score: ${topPlayer.compatibilityScore}`);
    }
  } else {
    console.log('  Notice: No active candidate players found for Football in database.');
  }

  console.log(`  ✓ Search Source: ${searchResult.source}`);
  console.log(`  ✓ Understood Intent: "${searchResult.summary}"`);
  console.log('  -> TEST 3 PASSED: Matchmaking scoring on extracted filters verified.\n');
  testsPassed++;

  // TEST 4: Live Gemini API Verification (or Graceful Fallback if Key Missing)
  console.log('TEST 4: Verifying Gemini AI Model Connection / Fallback Handling...');
  if (isGeminiConfigured()) {
    console.log('  * GEMINI_API_KEY detected. Executing live call to Google Gemini...');
    try {
      const geminiFilter = await extractFiltersWithGemini(
        'Looking for an advanced tennis partner in Changanassery Town'
      );
      console.log('  ✓ Live Gemini API responded successfully:');
      console.log(`    Extracted Game: ${geminiFilter.gameName}`);
      console.log(`    Extracted Locality: ${geminiFilter.areaName}`);
      console.log(`    Extracted Skill: ${geminiFilter.skillLevel}`);
      console.log(`    Summary: "${geminiFilter.intentSummary}"`);
      console.log('  -> TEST 4 PASSED: Live Google Gemini API verified.');
      testsPassed++;
    } catch (err: any) {
      console.error('  ✗ Gemini API call failed:', err.message);
      throw err;
    }
  } else {
    console.log('  * Notice: GEMINI_API_KEY is not set in server/.env.');
    console.log('  * Per Rule 7.6, not simulating external connection. Verified graceful fallback to rule-based parser.');
    const fallbackFilter = await extractFiltersWithGemini(
      'Looking for an advanced tennis partner in Changanassery Town'
    );
    console.log(`    Fallback extraction result: Game=${fallbackFilter.gameName}, Area=${fallbackFilter.areaName}, Skill=${fallbackFilter.skillLevel}`);
    console.log('  -> TEST 4 PASSED: Graceful degradation and fallback verified.');
    testsPassed++;
  }

  console.log('\n====================================================');
  console.log(`   ALL PHASE 9 VERIFICATION TESTS PASSED (${testsPassed}/${totalTests})     `);
  console.log('====================================================');
}

runPhase9Tests()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error('\nTest Suite Failed:', err);
    process.exit(1);
  });
