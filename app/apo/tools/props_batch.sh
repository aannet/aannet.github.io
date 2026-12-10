#!/bin/bash
# Lot d'assets Poly Haven du niveau 3 : id cible [options]
cd /home/claude/apo
while read -r id tgt opts; do
  [ -z "$id" ] && continue
  python3 tools/ph_prop.py $id $tgt $opts 2>&1 | grep -E "^RESULT|Error" | head -2
done <<'LIST'
shrub_04 1200
shrub_03 800
fern_02 600
grass_medium_02 400
weed_plant_02 400
nettle_plant 500
periwinkle_plant 600
dead_tree_trunk 800
tree_stump_01 800
dry_branches_medium_01 600
tree_small_02 6000
concrete_road_barrier 700
concrete_road_barrier_02 700
old_tyre 400
trashbag 500
cardboard_box_01 400
plastic_crate_01 500
wooden_crate_01 500
old_military_crate 900
wooden_military_crate 900
metal_jerrycan 500
Barrel_01 500
barrel_03 500
cement_bag 200
compost_bags 900
hand_truck 600
street_lamp_01 900
utility_box_01 400
power_box_01 500
portable_generator 900
portable_searchlight 500
vintage_suitcase 700
wheelchair_01 1000
plastic_monobloc_chair_01 500
rollershutter_door 600 --split
rollershutter_window_01 600 --split
sofa_02 800
medical_box 400
fire_hydrant 700
modular_chainlink_fence 1500 --split
LIST
