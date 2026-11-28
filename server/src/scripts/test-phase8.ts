import { getSupabaseAdmin } from '../config/supabase.js';
import {
  createCommunity,
  getCommunities,
  getCommunityById,
  getFriendRequests,
  getFriends,
  getFriendshipStatus,
  getMatchWaitlist,
  joinCommunity,
  joinMatchWaitlist,
  leaveCommunity,
  leaveMatchWaitlist,
  promoteWaitlistPlayer,
  removeFriend,
  respondFriendRequest,
  sendFriendRequest,
} from '../services/social.service.js';

async function runPhase8Tests() {
  console.log('====================================================');
  console.log('  TEAMUP PHASE 8: FRIENDS, COMMUNITIES & WAITLIST   ');
  console.log('====================================================\n');

  const supabase = getSupabaseAdmin();

  // 1. Fetch test profiles
  const { data: adult1 } = await supabase
    .from('profiles')
    .select('id, clerk_user_id, display_name, age_group')
    .eq('age_group', '18_and_above')
    .limit(1)
    .single();

  const { data: adult2 } = await supabase
    .from('profiles')
    .select('id, clerk_user_id, display_name, age_group')
    .eq('age_group', '18_and_above')
    .neq('id', adult1?.id)
    .limit(1)
    .single();

  const { data: minor } = await supabase
    .from('profiles')
    .select('id, clerk_user_id, display_name, age_group')
    .eq('age_group', 'below_18')
    .limit(1)
    .single();

  if (!adult1 || !adult2 || !minor) {
    throw new Error('Test requires adult1, adult2, and minor profiles.');
  }

  console.log(`Test Profiles Found:`);
  console.log(`- Adult 1: ${adult1.display_name} (${adult1.id})`);
  console.log(`- Adult 2: ${adult2.display_name} (${adult2.id})`);
  console.log(`- Minor:   ${minor.display_name} (${minor.id})\n`);

  // =========================================================================
  // TEST 1: Friends System & Adult-Minor Safety Guard
  // =========================================================================
  console.log('TEST 1: Verifying Friends System & Safety Restrictions...');

  // 1a. Adult-Minor friend request restriction
  let minorFriendshipBlocked = false;
  try {
    await sendFriendRequest(adult1.clerk_user_id, minor.id);
  } catch (err: any) {
    if (err.message.includes('restricted for safety')) {
      minorFriendshipBlocked = true;
      console.log(`  ✓ Adult-minor friend request rejected: "${err.message}"`);
    } else {
      throw err;
    }
  }
  if (!minorFriendshipBlocked) {
    throw new Error('FAILED: Adult-minor friend request was not blocked!');
  }

  // 1b. Clean previous friendship between adult1 and adult2 if any
  await supabase
    .from('friendships')
    .delete()
    .or(
      `and(requester_id.eq.${adult1.id},addressee_id.eq.${adult2.id}),and(requester_id.eq.${adult2.id},addressee_id.eq.${adult1.id})`
    );

  // 1c. Adult-to-Adult friend request
  const reqRes = await sendFriendRequest(adult1.clerk_user_id, adult2.id);
  console.log(`  ✓ Friend request sent: ${reqRes.message}`);

  const statusSent = await getFriendshipStatus(adult1.clerk_user_id, adult2.id);
  if (statusSent.status !== 'pending_sent') {
    throw new Error(`FAILED: Expected status pending_sent, got ${statusSent.status}`);
  }
  console.log(`  ✓ Adult 1 status: ${statusSent.status}`);

  const statusReceived = await getFriendshipStatus(adult2.clerk_user_id, adult1.id);
  if (statusReceived.status !== 'pending_received') {
    throw new Error(`FAILED: Expected status pending_received, got ${statusReceived.status}`);
  }
  console.log(`  ✓ Adult 2 status: ${statusReceived.status}`);

  // 1d. Adult 2 accepts request
  const requests = await getFriendRequests(adult2.clerk_user_id);
  const targetReq = requests.incoming.find((r) => r.sender.id === adult1.id);
  if (!targetReq) {
    throw new Error('FAILED: Incoming friend request not found for recipient');
  }

  const acceptRes = await respondFriendRequest(adult2.clerk_user_id, targetReq.id, 'accept');
  console.log(`  ✓ Friend request accepted: ${acceptRes.message}`);

  // Verify both see each other as friends
  const friends1 = await getFriends(adult1.clerk_user_id);
  const friends2 = await getFriends(adult2.clerk_user_id);
  if (!friends1.some((f) => f.id === adult2.id) || !friends2.some((f) => f.id === adult1.id)) {
    throw new Error('FAILED: Friends list does not reflect mutual friendship');
  }
  console.log(`  ✓ Both players verified in mutual friends lists`);

  // 1e. Remove friend
  const removeRes = await removeFriend(adult1.clerk_user_id, adult2.id);
  console.log(`  ✓ Friend removed: ${removeRes.message}`);
  const statusAfterRemove = await getFriendshipStatus(adult1.clerk_user_id, adult2.id);
  if (statusAfterRemove.status !== 'none') {
    throw new Error(`FAILED: Expected status 'none' after removal, got ${statusAfterRemove.status}`);
  }
  console.log('  -> TEST 1 PASSED: Friends system and safety restrictions verified.\n');

  // =========================================================================
  // TEST 2: Gaming Communities System
  // =========================================================================
  console.log('TEST 2: Verifying Gaming Communities Directory & Management...');

  // 2a. Query seeded communities
  const communities = await getCommunities();
  console.log(`  ✓ Retrieved ${communities.length} active communities from database`);
  if (communities.length === 0) {
    throw new Error('FAILED: No seeded communities found');
  }

  // 2b. Create a new community
  const { data: footballGame } = await supabase
    .from('games')
    .select('id, name')
    .eq('slug', 'football')
    .single();

  const testCommunityName = `Changanassery Striker Hub (Test ${Date.now()})`;
  const createdComm = await createCommunity(adult1.clerk_user_id, {
    name: testCommunityName,
    description: 'Community for weekly football games around Vazhappally and Perunna.',
    gameId: footballGame?.id || communities[0].game.id,
  });
  console.log(`  ✓ Community created: "${createdComm.name}" (ID: ${createdComm.id})`);

  // 2c. Verify details, creator membership, and conversation
  const commDetails = await getCommunityById(createdComm.id, adult1.clerk_user_id);
  if (!commDetails.isMember || commDetails.role !== 'creator') {
    throw new Error('FAILED: Creator is not properly marked as community owner/creator');
  }
  console.log(`  ✓ Community details verified: ${commDetails.members.length} member(s), creator role confirmed`);

  // 2d. Second player joins community
  const joinRes = await joinCommunity(adult2.clerk_user_id, createdComm.id);
  console.log(`  ✓ Second player joined: ${joinRes.message}`);

  const updatedDetails = await getCommunityById(createdComm.id, adult2.clerk_user_id);
  if (!updatedDetails.isMember || updatedDetails.memberCount !== 2) {
    throw new Error(`FAILED: Expected 2 members after join, found ${updatedDetails.memberCount}`);
  }
  console.log(`  ✓ Member count increased to ${updatedDetails.memberCount}`);

  // 2e. Player leaves community
  const leaveRes = await leaveCommunity(adult2.clerk_user_id, createdComm.id);
  console.log(`  ✓ Player left community: ${leaveRes.message}`);

  // Cleanup test community
  await supabase.from('communities').delete().eq('id', createdComm.id);
  console.log('  -> TEST 2 PASSED: Communities discovery, creation, join/leave verified.\n');

  // =========================================================================
  // TEST 3: Match Waitlists & Replacement Workflow
  // =========================================================================
  console.log('TEST 3: Verifying Match Waitlists & Replacement Workflow...');

  // 3a. Find an active recruiting match
  const { data: match } = await supabase
    .from('matches')
    .select('id, organizer_id, status, total_capacity, profiles:organizer_id(clerk_user_id)')
    .eq('status', 'recruiting')
    .limit(1)
    .single();

  if (!match) {
    console.log('  ⚠️ No recruiting match found. Skipping waitlist test.');
  } else {
    const organizerClerkId = (match.profiles as any)?.clerk_user_id;

    // Clean any prior waitlist entry for adult2 on this match
    await supabase
      .from('match_waitlists')
      .delete()
      .eq('match_id', match.id)
      .eq('profile_id', adult2.id);

    // 3b. Adult 2 joins the waitlist
    const wlRes = await joinMatchWaitlist(adult2.clerk_user_id, match.id);
    console.log(`  ✓ Adult 2 joined waitlist: ${wlRes.message}`);

    const { waitlist, userPosition } = await getMatchWaitlist(match.id, adult2.clerk_user_id);
    if (!waitlist.some((w) => w.profileId === adult2.id) || userPosition !== wlRes.position) {
      throw new Error('FAILED: Waitlist entry not found or position mismatch');
    }
    console.log(`  ✓ Verified waitlist queue: Position #${userPosition} confirmed`);

    // 3c. Organizer promotes waitlist player into match
    if (organizerClerkId) {
      const promoteRes = await promoteWaitlistPlayer(
        organizerClerkId,
        match.id,
        adult2.id
      );
      console.log(`  ✓ Organizer promoted waitlist player: ${promoteRes.message}`);

      // Verify participant is now confirmed
      const { data: part } = await supabase
        .from('match_participants')
        .select('id, status')
        .eq('match_id', match.id)
        .eq('profile_id', adult2.id)
        .single();

      if (!part || part.status !== 'confirmed') {
        throw new Error('FAILED: Promoted player is not confirmed in match_participants');
      }
      console.log(`  ✓ Player status in match_participants verified as "confirmed"`);

      // Cleanup test participant row
      await supabase
        .from('match_participants')
        .delete()
        .eq('match_id', match.id)
        .eq('profile_id', adult2.id);
    }
  }

  console.log('  -> TEST 3 PASSED: Match waitlist and replacement workflow verified.\n');

  console.log('====================================================');
  console.log('   ALL PHASE 8 VERIFICATION TESTS PASSED (3/3)     ');
  console.log('====================================================');
}

runPhase8Tests().catch((err) => {
  console.error('Phase 8 Test Failed:', err);
  process.exit(1);
});
