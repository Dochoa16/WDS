import { DrinkingCard, PackType, CardRarity, GameEventType } from './types';

export interface ActionDefinition {
  id: string;
  title: string;
  description: string;
  trigger: GameEventType | 'any' | string;
  rarity: CardRarity;
}

// ==========================================
// LIST 1: COMMON ACTIONS (Higher Frequency, Lower Sips)
// ==========================================
export const LIST_1_COMMON_ACTIONS: ActionDefinition[] = [
  {
    id: 'pass_10_yds',
    title: 'Pass play over 10 yards',
    description: 'Quarterback completes a forward pass through the air advancing the ball 10 or more yards.',
    trigger: 'Pass 10+ Yds',
    rarity: 'common'
  },
  {
    id: 'incomplete_pass',
    title: 'Incomplete pass',
    description: 'A forward pass hits the turf, sails out of reach, or gets batted down by a defender.',
    trigger: 'Incomplete',
    rarity: 'common'
  },
  {
    id: 'passing_first_down',
    title: 'Passing first down',
    description: 'Pass completion moves the chains to earn a fresh set of downs through the air.',
    trigger: 'First Down',
    rarity: 'common'
  },
  {
    id: 'rush_5_yds',
    title: 'Rush play over 5 yards',
    description: 'Running back or ball carrier gains 5 or more yards on a rushing attempt.',
    trigger: 'Rush 5+ Yds',
    rarity: 'common'
  },
  {
    id: 'car_commercial',
    title: 'Car commercial',
    description: 'During the broadcast break, an automobile or truck commercial airs on screen.',
    trigger: 'Commercial',
    rarity: 'common'
  },
  {
    id: 'beer_commercial',
    title: 'Beer commercial',
    description: 'During the commercial break, a beer or alcoholic beverage ad appears on television.',
    trigger: 'Commercial',
    rarity: 'common'
  },
  {
    id: 'player_out_of_bounds',
    title: 'Player runs out of bounds',
    description: 'The ball carrier steps across or gets pushed over the white sideline stripe to stop the clock.',
    trigger: 'Out of Bounds',
    rarity: 'common'
  },
  {
    id: 'sideline_reporter',
    title: 'Sideline reporter is shown',
    description: 'The broadcast camera cuts to the field-level sideline reporter delivering an in-game report.',
    trigger: 'Broadcast',
    rarity: 'common'
  },
  {
    id: 'kickoff',
    title: 'Kickoff',
    description: 'The kicking team tees up the football and boots it downfield to start the half or after a score.',
    trigger: 'Kickoff',
    rarity: 'common'
  },
  {
    id: 'referee_speaks',
    title: 'The referee speaks',
    description: 'The head referee turns on their field microphone to announce a penalty, ruling, or replay result.',
    trigger: 'Referee',
    rarity: 'common'
  },
  {
    id: 'third_down_conv',
    title: '3rd down conversion',
    description: 'Offense successfully gains the necessary yardage on 3rd down to keep the drive alive.',
    trigger: '3rd Down Conv',
    rarity: 'common'
  },
  {
    id: 'tackle_for_loss',
    title: 'Tackle for loss by the defense',
    description: 'Defenders penetrate into the offensive backfield and tackle the ball carrier behind the line of scrimmage.',
    trigger: 'Tackle for Loss',
    rarity: 'common'
  },
  {
    id: 'rush_10_yds',
    title: 'Rush play over 10 yards',
    description: 'Ball carrier explodes through the hole for an explosive ground gain of 10 or more yards.',
    trigger: 'Rush 10+ Yds',
    rarity: 'common'
  },
  {
    id: 'timeout',
    title: 'Timeout',
    description: 'Either head coach calls a timeout with the "T" hand signal or an official timeout is whistled.',
    trigger: 'Timeout',
    rarity: 'common'
  },
  {
    id: 'punt',
    title: 'Punt',
    description: 'The punting unit boots the football away on 4th down to flip field position.',
    trigger: 'Punt',
    rarity: 'common'
  },
  {
    id: 'pass_20_yds',
    title: 'Pass play over 20 yards',
    description: 'A big explosive passing play moves the offense down the field by 20 yards or more.',
    trigger: 'Pass 20+ Yds',
    rarity: 'common'
  },
  {
    id: 'rushing_first_down',
    title: 'Rushing first down',
    description: 'Ball carrier grinds out the yardage on the ground to move the chains for a first down.',
    trigger: 'First Down',
    rarity: 'common'
  },
  {
    id: 'red_zone',
    title: 'Offense is in red zone',
    description: 'The offensive drive crosses into the opponent’s 20-yard line inside the red zone.',
    trigger: 'Red Zone',
    rarity: 'common'
  },
  {
    id: 'holding_penalty',
    title: 'Holding penalty',
    description: 'Yellow flag flies for offensive or defensive holding, grabbing a jersey or restricting movement.',
    trigger: 'penalty',
    rarity: 'common'
  },
  {
    id: 'defensive_3_and_out',
    title: 'Defensive 3 and out',
    description: 'The defense stops the offense on three consecutive downs, forcing a quick punt.',
    trigger: '3 and Out',
    rarity: 'common'
  },
  {
    id: 'sack',
    title: 'Sack',
    description: 'Pass rushers swarm the quarterback and bring him down behind the line of scrimmage.',
    trigger: 'sack',
    rarity: 'common'
  },
  {
    id: 'qb_rush',
    title: 'QB rush',
    description: 'The quarterback tucks the football and scrambles or carries on a designed run.',
    trigger: 'QB Rush',
    rarity: 'common'
  },
  {
    id: 'qb_throwaway',
    title: 'QB throws it away',
    description: 'Quarterback leaves the pocket and fires the ball out of bounds to avoid a sack.',
    trigger: 'Throw Away',
    rarity: 'common'
  },
  {
    id: 'aerial_camera',
    title: 'Aerial camera shot of the stadium',
    description: 'Broadcast cuts to a blimp, drone, or high-altitude aerial view of the illuminated stadium.',
    trigger: 'Broadcast',
    rarity: 'common'
  },
  {
    id: 'automatic_first_down',
    title: 'Automatic first down',
    description: 'A defensive foul awards an automatic first down regardless of the yardage to gain.',
    trigger: 'penalty',
    rarity: 'common'
  },
  {
    id: 'false_start',
    title: 'False start penalty',
    description: 'Offensive player twitches or moves illegally before the snap, penalizing the offense 5 yards.',
    trigger: 'penalty',
    rarity: 'common'
  },
  {
    id: 'celebrity_owner',
    title: 'Celebrity or team owner is shown',
    description: 'The television broadcast pans up to a luxury box showing a celebrity, VIP, or team owner.',
    trigger: 'Broadcast',
    rarity: 'common'
  },
  {
    id: 'offsides_neutral',
    title: 'Offsides / Neutral zone infraction penalty',
    description: 'A defensive player crosses into the neutral zone before the ball is snapped.',
    trigger: 'penalty',
    rarity: 'common'
  },
  {
    id: 'roughing_passer',
    title: 'Roughing the passer penalty',
    description: 'Defender hits the quarterback late or commits an illegal blow after the ball is released.',
    trigger: 'penalty',
    rarity: 'common'
  },
  {
    id: 'delay_of_game',
    title: 'Delay of game penalty',
    description: 'The offensive play clock expires to 0:00 before the center snaps the football.',
    trigger: 'penalty',
    rarity: 'common'
  }
];

// ==========================================
// LIST 2: RARE ACTIONS (Lower Frequency, Higher Sips)
// ==========================================
export const LIST_2_RARE_ACTIONS: ActionDefinition[] = [
  {
    id: 'touchdown',
    title: 'Touchdown',
    description: 'The football crosses the goal line plane or is hauled in for a 6-point touchdown!',
    trigger: 'touchdown',
    rarity: 'rare'
  },
  {
    id: 'field_goal_attempt',
    title: 'Field goal attempt',
    description: 'Special teams unit lines up and the placekicker attempts a 3-point field goal.',
    trigger: 'field_goal',
    rarity: 'rare'
  },
  {
    id: 'turnover',
    title: 'Turnover',
    description: 'Possession changes hands through an interception, fumble recovery, or defensive takeaway!',
    trigger: 'Turnover',
    rarity: 'rare'
  },
  {
    id: 'fourth_down_conv',
    title: '4th down conversion',
    description: 'Offense gambles on 4th down and converts the high-stakes play to stay on the field!',
    trigger: '4th Down Conv',
    rarity: 'rare'
  },
  {
    id: 'referees_review',
    title: 'Referees review play',
    description: 'Play is challenged by a coach or placed under official booth replay review.',
    trigger: 'Review / VAR',
    rarity: 'rare'
  },
  {
    id: 'fumble',
    title: 'Fumble',
    description: 'Ball carrier loses control of the football, creating a chaotic scramble for the live ball!',
    trigger: 'fumble',
    rarity: 'rare'
  },
  {
    id: 'interception',
    title: 'Interception',
    description: 'Defensive secondary intercepts a forward pass, stealing possession away from the quarterback!',
    trigger: 'interception',
    rarity: 'rare'
  },
  {
    id: 'pass_interference',
    title: 'Pass interference penalty',
    description: 'Flag is thrown for defensive or offensive pass interference on a contested route.',
    trigger: 'penalty',
    rarity: 'rare'
  },
  {
    id: 'injury_timeout',
    title: 'Injury timeout',
    description: 'Game is stopped as medical trainers rush onto the field to attend to an injured player.',
    trigger: 'Timeout',
    rarity: 'rare'
  },
  {
    id: 'announcers_camera',
    title: 'The announcers are shown on camera',
    description: 'Broadcast cuts into the commentary booth showing the play-by-play and color analysts.',
    trigger: 'Broadcast',
    rarity: 'rare'
  },
  {
    id: 'coach_yells_ref',
    title: 'A coach yells at referee',
    description: 'Head coach or coordinator furiously berates an official on the sideline over a call.',
    trigger: 'Sideline',
    rarity: 'rare'
  },
  {
    id: 'two_point_attempt',
    title: '2-point conversion attempt',
    description: 'After scoring a touchdown, the offense stays on the field to try for a 2-point conversion!',
    trigger: '2-Pt Attempt',
    rarity: 'rare'
  },
  {
    id: 'missed_field_goal',
    title: 'Missed field goal or kick off the upright',
    description: 'The kick sails wide or produces a loud DOINK off the upright or crossbar!',
    trigger: 'field_goal',
    rarity: 'rare'
  },
  {
    id: 'strip_sack',
    title: 'Strip-sack',
    description: 'Pass rusher sacks the quarterback and swats the ball out of his hands simultaneously!',
    trigger: 'fumble',
    rarity: 'rare'
  },
  {
    id: 'turnover_on_downs',
    title: 'Turnover on downs',
    description: 'The offense fails to gain the first down on 4th down, coughing the ball over to the opponent!',
    trigger: 'turnover_on_downs',
    rarity: 'rare'
  }
];

export const ALL_ACTION_DEFINITIONS: ActionDefinition[] = [
  ...LIST_1_COMMON_ACTIONS,
  ...LIST_2_RARE_ACTIONS
];

// ==========================================
// PACK CONFIGURATIONS: Differ solely by sip counts
// List 1 (Common Actions) = lower sips due to higher frequency
// List 2 (Rare Actions) = higher sips
// ==========================================
interface PackConfig {
  commonAction: string;
  rareAction: string;
  chugDuration?: number;
}

export const PACK_SIP_CONFIGS: Record<PackType, PackConfig> = {
  rookie: {
    commonAction: 'Take 1 sip',
    rareAction: 'Take 2 sips'
  },
  pro: {
    commonAction: 'Take 3 sips',
    rareAction: 'Take 5 sips'
  },
  hall_of_famer: {
    commonAction: 'Take 5 sips',
    rareAction: 'Take 8 sips or Chug!',
    chugDuration: 7
  }
};

/**
 * Builds the comprehensive deck of drinking cards.
 * All packs contain all List 1 and List 2 actions, differing solely by sip counts.
 */
export const DRINKING_CARDS: DrinkingCard[] = (['rookie', 'pro', 'hall_of_famer'] as PackType[]).flatMap(pack => {
  const config = PACK_SIP_CONFIGS[pack];
  return ALL_ACTION_DEFINITIONS.map(def => {
    const isRare = def.rarity === 'rare';
    return {
      id: `${pack}_${def.id}`,
      title: def.title,
      description: def.description,
      trigger: def.trigger,
      action: isRare ? config.rareAction : config.commonAction,
      pack,
      rarity: def.rarity,
      chugDuration: isRare ? config.chugDuration : undefined
    };
  });
});

/**
 * Checks whether a card qualifies as a Chug action card.
 */
export const isChugCard = (card: DrinkingCard | null | undefined): boolean => {
  if (!card) return false;
  if (typeof card.chugDuration === 'number' && card.chugDuration > 0) return true;
  const lowerAction = (card.action || '').toLowerCase();
  const lowerTitle = (card.title || '').toLowerCase();
  return lowerAction.includes('chug') || 
         lowerAction.includes('finish your drink') ||
         lowerTitle.includes('chug');
};

/**
 * Retrieves the countdown duration in seconds for a Chug card.
 */
export const getChugDuration = (card: DrinkingCard | null | undefined): number => {
  if (card?.chugDuration && card.chugDuration > 0) return card.chugDuration;
  if (!card) return 7;
  const match = card.action.match(/(\d+)\s*sec/i);
  if (match) return parseInt(match[1], 10);
  if (card.pack === 'hall_of_famer') return 7;
  if (card.pack === 'pro') return 5;
  return 5;
};

export const getRandomCardFromPack = (pack: PackType): DrinkingCard => {
  const filtered = DRINKING_CARDS.filter(c => c.pack === pack);
  return filtered[Math.floor(Math.random() * filtered.length)];
};

/**
 * Draws exactly 3 cards for a new hand from the specified pack.
 * RULE: Limit List 2 cards to a MAXIMUM OF ONE rare action per draw if any.
 * (50% chance of 1 rare action + 2 common actions, or 0 rare actions + 3 common actions)
 */
export const getThreeCardsFromPack = (pack: PackType): DrinkingCard[] => {
  const commonInPack = DRINKING_CARDS.filter(c => c.pack === pack && c.rarity === 'common');
  const rareInPack = DRINKING_CARDS.filter(c => c.pack === pack && c.rarity === 'rare');

  // Limit List 2 cards to a maximum of one rare action per draw if any
  const includeRare = Math.random() < 0.5 && rareInPack.length > 0;
  const selected: DrinkingCard[] = [];

  if (includeRare) {
    const randomRare = rareInPack[Math.floor(Math.random() * rareInPack.length)];
    selected.push(randomRare);

    const shuffledCommons = [...commonInPack].sort(() => 0.5 - Math.random());
    selected.push(shuffledCommons[0], shuffledCommons[1]);
  } else {
    const shuffledCommons = [...commonInPack].sort(() => 0.5 - Math.random());
    selected.push(shuffledCommons[0], shuffledCommons[1], shuffledCommons[2]);
  }

  // Shuffle selected cards so rare card is not always in a predictable slot
  return selected.sort(() => 0.5 - Math.random());
};

/**
 * Draws exactly one new card guaranteed to match the specified intensity pack.
 * RULE: Limit List 2 cards to a MAXIMUM OF ONE rare action per draw if any.
 * If the current hand already has a rare action, only common cards from List 1 are drawn.
 */
export const getOneNewCard = (pack: PackType, existingIds: string[]): DrinkingCard => {
  // Check if existing cards in current draw already contain a rare action
  const existingCards = DRINKING_CARDS.filter(c => 
    existingIds.some(id => id === c.id || id.startsWith(c.id + '_') || id.startsWith(c.id))
  );
  const hasRareAlready = existingCards.some(c => c.rarity === 'rare');

  const commonInPack = DRINKING_CARDS.filter(c => c.pack === pack && c.rarity === 'common');
  const rareInPack = DRINKING_CARDS.filter(c => c.pack === pack && c.rarity === 'rare');

  let candidates: DrinkingCard[];

  if (hasRareAlready) {
    // Current draw ALREADY contains a rare action: STRICTLY draw from common actions only!
    candidates = commonInPack.filter(c => !existingIds.includes(c.id));
    if (candidates.length === 0) {
      candidates = commonInPack;
    }
  } else {
    // Current draw does not have a rare action yet: maximum of 1 rare action allowed
    // 30% chance to draw a rare card if none exist yet
    const drawRare = Math.random() < 0.3 && rareInPack.length > 0;
    if (drawRare) {
      candidates = rareInPack.filter(c => !existingIds.includes(c.id));
      if (candidates.length === 0) {
        candidates = commonInPack.filter(c => !existingIds.includes(c.id));
      }
    } else {
      candidates = commonInPack.filter(c => !existingIds.includes(c.id));
    }
    if (candidates.length === 0) {
      candidates = DRINKING_CARDS.filter(c => c.pack === pack);
    }
  }

  const baseCard = candidates[Math.floor(Math.random() * candidates.length)];
  if (existingIds.includes(baseCard.id)) {
    return {
      ...baseCard,
      id: `${baseCard.id}_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`
    };
  }
  return baseCard;
};
