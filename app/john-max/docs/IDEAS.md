# Ideas

Parked ideas, not scheduled. Each line says why it is worth doing and what it costs. Check `HOWTODEV.md` (physics must sleep, ≤8 awake bodies, simple shapes, instanced draw) before building any of them.

## Physics gameplay (2026-11-29)

1. **Rolling oil drum** (Streets of Rage classic): a kick sends it rolling, it knocks down every enemy on its lane and can bounce back off a wall onto John. One Rapier cylinder; reuse the "hit by a fast object = knockdown" rule of the thrown trash can. Best fun/cost ratio.
2. **Vending machine spitting cans:** a heavy hit drops 3–4 rolling cans; one in three heals, the others can be picked up and thrown. Tactical choice mid-wave: hit the machine or defend.
3. **Hanging neon sign:** hung by two chains (joints), it swings when hit and falls on the third hit, stunning whoever stands below. A trap to set up; a platform sign in the metro. Needs careful placement so enemies walk under it.
4. **Crate stacks:** an enemy thrown into a stack of 4–5 crates topples it in cascade. Rewards throws, already central to the combat.
5. **Luggage cart** (metro): walk into it to push it, it rolls and knocks enemies down; an enemy can send it back at you.

6. **Biker enemy** (Streets of Rage bikers): rides a hover bike across the lane (needs a bike model; the Max Parata voxel bikes were tried as parked decor and removed in 0.13.3), knocks John down; jump or roll over. KAGE could make his entrance on the Gun Bike.

## Skill progression (2026-11-29)

Powerful moves unlocked with skill points instead of being available from the start.

- **Points:** stage grade (S = 3, A = 2, B = 1, C = 0), only the improvement counts (replaying an A stage for S gives +1, not +3); plus 2 challenges per stage, 1 point each, that teach overlooked mechanics (e.g. stage 1: 3 KOs by throw, a zone without being hit; stage 2: interrupt 5 attacks with a kick, bowl 2 enemies with a trash can). No points from cumulative score (rewards grinding, not skill). ~10 points with 2 stages, so the tree stays small.
- **Tree (6 skills):** Uppercut 1 (UP without gauge: launcher, juggle; the move exists in `combat.js` as `UPPERCUT` but is not playable yet), Knee strikes 1 (PUNCH during a grab: 2 knees before the throw), Diving jump kick 2 (in the air, down + KICK), Rapid punches 2 (tap PUNCH after the hook; Sketchfab "Rapid Punching Animation" by BPoole, CC-BY, to retarget), Charge level 2 (faster charge, wider shockwave), Gauge +25 % 2.
- **UI:** SKILLS screen after STAGE CLEAR, also from title and pause; challenges listed in pause, toast when one is done; saved in localStorage like records.
- **Animations:** uppercut, knees and dive kick from Mixamo (FBX without skin), rapid punches from Sketchfab; one retargeting script for all.

Not planned: physics ragdoll for character falls. Animated falls read better and the ragdoll track was dropped early in the project.
