# Ideas

Parked ideas, not scheduled. Each line says why it is worth doing and what it costs. Check `HOWTODEV.md` (physics must sleep, ≤8 awake bodies, simple shapes, instanced draw) before building any of them.

## Physics gameplay (2026-11-29)

1. **Rolling oil drum** (Streets of Rage classic): a kick sends it rolling, it knocks down every enemy on its lane and can bounce back off a wall onto John. One Rapier cylinder; reuse the "hit by a fast object = knockdown" rule of the thrown trash can. Best fun/cost ratio.
2. **Vending machine spitting cans:** a heavy hit drops 3–4 rolling cans; one in three heals, the others can be picked up and thrown. Tactical choice mid-wave: hit the machine or defend.
3. **Hanging neon sign:** hung by two chains (joints), it swings when hit and falls on the third hit, stunning whoever stands below. A trap to set up; a platform sign in the metro. Needs careful placement so enemies walk under it.
4. **Crate stacks:** an enemy thrown into a stack of 4–5 crates topples it in cascade. Rewards throws, already central to the combat.
5. **Luggage cart** (metro): walk into it to push it, it rolls and knocks enemies down; an enemy can send it back at you.

6. **Biker enemy** (Streets of Rage bikers): rides one of the hover bikes (`assets/props/bikes.glb`) across the lane, knocks John down; jump or roll over. KAGE could make his entrance on the Gun Bike.

Not planned: physics ragdoll for character falls. Animated falls read better and the ragdoll track was dropped early in the project.
