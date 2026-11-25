+++
#date = '2026-01-07T17:00:57-05:00'
draft = false
title = 'Cover-F'
cover = "/img/gears/cover-f.png"
tags = ["Gear", "Bike", "Air Gear", "Transforming", "Level Locked"]
#keywords = ["", ""]
description = "The mode switching gear."
showFullContent = false
readingTime = false
hideComments = true
[stats]
hide_table = true
fuel_type = "Air"
archetype = ["Transforming", "Level Locked"]
top_speed = ["185 | 160 | 190 | 175"]
acceleration = "+2.449"
boost_speed = ["200 | 260 | 240 | 235"]
boost_cost = ["30 air | 75 air | 30 air | 30 air"]
fuel_cap = ["150 air"]
passive_drain = ["Normal", "0.96 air"]
trick_modifier = []
shortcut_modifier = []
tornado_cost = ["30 air"]
drift_cost = ["9.96 air"]
dd_frames = ["60"]
drift_cap = "260"
drift_dash = ["+80"]
weight = "0.3"
flags = [
]
abilities = [
  "Gear archetype swapping",
  "Temporary buff depending on previous mode",
  "Locked at level 2"
]
+++

## Switch for the Situation

Placeholder.

Info                  | Specific details
----------------------|----------------
Fuel type             |{{< stat "fuel_type" >}}
Gear archetype        |{{< stat "archetype" >}}
Special flags         |{{< stat "flags" >}}
Mechanics             |{{< stat "abilities" >}}

<table><thead>
  <tr>
    <th>STATS</th>
    <th>Base</th>
    <th>High Boosting</th>
    <th>Combat</th>
    <th>Drift</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Top speed</td>
    <td>185</td>
    <td>160</td>
    <td>190</td>
    <td>175</td>
  </tr>
  <tr>
    <td>Acceleration (speed/sec)</td>
    <td colspan="4">{{< stat "accleration" >}}</td>
  </tr>
  <tr>
    <td>Boost speed</td>
    <td>200</td>
    <td>260</td>
    <td>240</td>
    <td>235</td>
  </tr>
  <tr>
    <td>Boost cost</td>
    <td>30 air</td>
    <td>75 air</td>
    <td>30 air</td>
    <td>30 air</td>
  </tr>
  <tr>
    <td>Fuel cap</td>
    <td colspan="4">{{< stat "fuel_cap" >}}</td>
  </tr>
  <tr>
    <td>Passive fuel drain/sec</td>
    <td colspan="4">{{< stat "passive_drain" 1 >}}</td>
  </tr>
  <tr>
    <td>Trick air gain modifier</td>
    <td colspan="4">{{< stat "trick_modifier" >}}</td>
  </tr>
  <tr>
    <td>Shortcut air gain modifier</td>
    <td colspan="4">{{< stat "shortcut_modifier" >}}</td>
  </tr>
  <tr>
    <td>Tornado cost</td>
    <td colspan="4">{{< stat "tornado_cost" >}}</td></td>
  </tr>
  <tr>
    <td>Drift cost/sec</td>
    <td colspan="4">{{< stat "drift_cost" >}}</td>
  </tr>
  <tr>
    <td>Frames to charge drift dash</td>
    <td colspan="3">{{< stat "dd_frames" >}}</td>
    <td>-</td>
  </tr>
  <tr>
    <td>Drift dash speed cap</td>
    <td colspan="3">{{< stat "drift_cost" >}}</td>
    <td>-</td>
  </tr>
  <tr>
    <td>Drift dash speed</td>
    <td colspan="3">{{< stat "drift_dash" >}}</td>
    <td>-</td>
  </tr>
  <tr>
    <td>Weight modifier</td>
    <td colspan="4">{{< stat "weight" >}}</td>
  </tr>
</tbody>
</table>
