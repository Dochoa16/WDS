# Security Spec: Goal & Gulp

## Data Invariants
- A match must always have a status and an adminId.
- A player must belong to an existing match.
- Only the match admin can add game events.
- Players can only update their own drink counts and readiness.
- Game events are immutable once created.

## Dirty Dozen Payloads (Rejection Targets)
1. Creating a match with another person as adminId.
2. Updating another player's drink count.
3. Adding a game event if you are not the match admin.
4. Changing the match's adminId after creation.
5. Deleting a match if not the admin.
6. Injecting a massive string into a team name.
7. Joining a match with a fake UID.
8. Updating a game event (they should be immutable).
9. Creating a player without a valid displayName.
10. Setting your own drinkPoints to 999999 on join.
11. Updating match scores if not admin.
12. Creating a match without home/away teams.

## Global Consistency
- Creation of a Player sub-document requires verify check that `matches/$(matchId)` exists.
