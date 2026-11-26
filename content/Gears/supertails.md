+++
#date = '2026-01-08T03:40:55-05:00'
draft = false
title = 'Super Tails'
cover = "/img/gears/supertails.png"
tags = ["Gear", "Super", "Air Gear", "Ring Gear", "Transforming"]
#keywords = ["", ""]
description = "Fly high."
showFullContent = false
readingTime = false
hideComments = true
[stats]
hide_table = true
fuel_type = "Air & Rings"
archetype = ["Transforming"]
top_speed = ["200 | 240 | 220"]
acceleration = "+0 | +100"
boost_speed = ["200 | 245 | 270"]
boost_cost = ["20 air | 20 rings"]
fuel_cap = ["110 air | 100 rings"]
passive_drain = ["Normal", "0.96 air | 0.54 rings"]
trick_modifier = []
shortcut_modifier = []
tornado_cost = ["20 air | 8 rings"]
drift_cost = ["10 air | 0.54 rings"]
dd_frames = ["50"]
drift_cap = "250 | 260"
drift_dash = ["+100"]
weight = "0"
flags = [
  "Various flags depending on mode"
]
abilities = [
  "[Fly type](/glossary/type/) in base/tailwind form",
  "Speed/Fly type in super form",
  "Transformation",
  "Tailwind",
]
# warning: this gear has some magic numbers in its specialized graph, make sure to change them aswell!
+++

## placeholder

Placeholder

Placeholder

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
    <th>Tailwind</th>
    <th>Super</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Top speed</td>
    <td>200</td>
    <td>240</td>
    <td>220</td>
  </tr>
  <tr>
    <td>Acceleration (speed/sec)</td>
    <td colspan="2">+0</td>
    <td>+100</td>
  </tr>
  <tr>
    <td>Boost speed</td>
    <td>200</td>
    <td>245</td>
    <td>270</td>
  </tr>
  <tr>
    <td>Boost cost</td>
    <td colspan="2">20 air</td>
    <td>20 rings</td>
  </tr>
  <tr>
    <td>Fuel cap</td>
    <td colspan="3">{{< stat "fuel_cap" >}}</td>
  </tr>
  <tr>
    <td>Passive fuel drain/sec</td>
    <td colspan="2">0.96 air</td>
    <td>0.54 rings</td>
  </tr>
  <tr>
    <td>Trick air gain modifier</td>
    <td colspan="3">-</td>
  </tr>
  <tr>
    <td>Shortcut air gain modifier</td>
    <td colspan="3">-</td>
  </tr>
  <tr>
    <td>Tornado cost</td>
    <td colspan="2">20 air</td>
    <td>8 rings</td>
  </tr>
  <tr>
    <td>Drift cost/sec</td>
    <td colspan="2">10 air</td>
    <td>0.54 rings</td>
  </tr>
  <tr>
    <td>Frames to charge drift dash</td>
    <td colspan="3">0</td>
  </tr>
  <tr>
    <td>Drift dash speed cap</td>
    <td colspan="2">250</td>
    <td>260</td>
  </tr>
  <tr>
    <td>Drift dash speed</td>
    <td colspan="3">{{< stat "drift_dash" >}}</td>
  </tr>
  <tr>
    <td>Weight modifier</td>
    <td colspan="3">{{< stat "weight" >}}</td>
  </tr>
  <tr>
    <td>Attack type</td>
    <td colspan="2">Level 1 attack</td>
    <td>Shock (90 frames)</td>
  </tr>
  <tr>
    <td>Boost duration (frames)</td>
    <td colspan="3">120</td>
  </tr>
</tbody>
</table>
