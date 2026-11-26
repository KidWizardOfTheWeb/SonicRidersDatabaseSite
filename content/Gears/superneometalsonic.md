+++
#date = '2026-01-08T03:41:14-05:00'
draft = false
title = 'Super Neo Metal Sonic'
cover = "/img/gears/superneometalsonic.png"
tags = ["Gear", "Super", "Air Gear", "Transforming"]
#keywords = ["", ""]
description = "Metal overlord."
showFullContent = false
readingTime = false
hideComments = true
[stats]
hide_table = true
fuel_type = "Air"
archetype = ["Transforming"]
top_speed = ["190 | 230"]
acceleration = "+80"
boost_speed = ["230 | 260"]
boost_cost = ["33 | 55 air"]
fuel_cap = ["100 air", "150 air", "200 air"]
passive_drain = ["Normal", "0.96 air"]
trick_modifier = ["-15%"]
shortcut_modifier = ["-25% | -30%"]
tornado_cost = ["30 air"]
drift_cost = ["12 air"]
dd_frames = ["50"]
drift_cap = "250 | 260"
drift_dash = ["+100"]
weight = "0"
flags = []
abilities = [
  "[Speed type](/glossary/type/) in positive form",
  "Copied type in negative form",
  "Speed/copied type in super form",
  "Chaos Polarity",
]
# warning: this gear has some magic numbers in its specialized graph, make sure to change them aswell!
+++

## Absorb the chaos energy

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
    <th>Positive</th>
    <th>Negative</th>
    <th>Super</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Top speed</td>
    <td colspan="2">190</td>
    <td>230</td>
  </tr>
  <tr>
    <td>Acceleration (speed/sec)</td>
    <td colspan="3">{{< stat "acceleration" >}}</td>
  </tr>
  <tr>
    <td>Boost speed</td>
    <td colspan="2">230</td>
    <td>260</td>
  </tr>
  <tr>
    <td>Boost cost</td>
    <td colspan="2">33 air</td>
    <td>55 air</td>
  </tr>
  <tr>
    <td>Fuel cap</td>
    <td colspan="3">{{< stat "fuel_cap" >}}</td>
  </tr>
  <tr>
    <td>Passive fuel drain/sec</td>
    <td colspan="3">{{< stat "passive_drain" 1 >}}</td>
  </tr>
  <tr>
    <td>Trick air gain modifier</td>
    <td colspan="3">{{< stat "trick_modifier" >}}</td>
  </tr>
  <tr>
    <td>Shortcut air gain modifier</td>
    <td>-25%</td>
    <td>-</td>
    <td>-30%</td>
  </tr>
  <tr>
    <td>Tornado cost</td>
    <td colspan="3">{{< stat "tornado_cost" >}}</td>
  </tr>
  <tr>
    <td>Drift cost/sec</td>
    <td colspan="3">{{< stat "drift_cost" >}}</td>
  </tr>
  <tr>
    <td>Frames to charge drift dash</td>
    <td colspan="3">{{< stat "dd_frames" >}}</td>
  </tr>
  <tr>
    <td>Drift dash speed cap</td>
    <td>250</td>
    <td>260</td>
    <td>250</td>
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
    <td colspan="3">Daze (0 frames)</td>
  </tr>
  <tr>
    <td>Boost duration (frames)</td>
    <td colspan="3">180</td>
  </tr>
</tbody>
</table>
