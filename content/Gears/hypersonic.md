+++
#date = '2026-01-08T05:12:24-05:00'
draft = false
title = 'Hyper Sonic'
cover = "/img/gears/hypersonic.png"
tags = ["Gear", "Super", "Ring Gear", "Air Gear", "Transforming"]
#keywords = ["", ""]
description = "Wield the power of the Super Emeralds."
showFullContent = false
readingTime = false
hideComments = true
[stats]
hide_table = true
fuel_type = "Air"
archetype = ["Transforming"]
top_speed = ["200 | 210"]
acceleration = "+80"
boost_speed = ["235 | 260"]
boost_cost = ["40 air"]
fuel_cap = ["110 -> 200 air"]
passive_drain = ["Normal", "0.84 air"]
trick_modifier = []
shortcut_modifier = ["-10%"]
tornado_cost = ["25 air"]
drift_cost = ["15.94 air"]
dd_frames = ["50"]
drift_cap = "270"
drift_dash = ["+50"]
weight = "0"
flags = []
abilities = [
  "Boost mode",
  "Dynamic Air Gauge: More rings equals larger air cap",
]
# warning: this gear has some magic numbers in its specialized graph, make sure to change them aswell!
+++

## The ultimate form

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
    <th>Boost</th>
  </tr>
</thead>
<tbody>
  <tr>
    <td>Top speed</td>
    <td>200</td>
    <td>210</td>
  </tr>
  <tr>
    <td>Acceleration (speed/sec)</td>
    <td colspan="2">{{< stat "acceleration" >}}</td>
  </tr>
  <tr>
    <td>Boost speed</td>
    <td>235</td>
    <td>260</td>
  </tr>
  <tr>
    <td>Boost cost</td>
    <td colspan="2">{{< stat "boost_cost" >}}</td>
  </tr>
  <tr>
    <td>Fuel cap</td>
    <td colspan="2">{{< stat "fuel_cap" >}}</td>
  </tr>
  <tr>
    <td>Passive fuel drain/sec</td>
    <td colspan="2">{{< stat "passive_drain" 1 >}}</td>
  </tr>
  <tr>
    <td>Trick air gain modifier</td>
    <td colspan="2">{{< stat "trick_modifier" >}}</td>
  </tr>
  <tr>
    <td>Shortcut air gain modifier</td>
    <td colspan="2">{{< stat "shortcut_modifier" >}}</td>
  </tr>
  <tr>
    <td>Tornado cost</td>
    <td colspan="2">{{< stat "tornado_cost" >}}</td>
  </tr>
  <tr>
    <td>Drift cost/sec</td>
    <td colspan="2">{{< stat "drift_cost" >}}</td>
  </tr>
  <tr>
    <td>Frames to charge drift dash</td>
    <td colspan="2">{{< stat "dd_frames" >}}</td>
  </tr>
  <tr>
    <td>Drift dash speed cap</td>
    <td colspan="2">{{< stat "drift_cap" >}}</td>
  </tr>
  <tr>
    <td>Drift dash speed</td>
    <td colspan="2">{{< stat "drift_dash" >}}</td>
  </tr>
  <tr>
    <td>Weight modifier</td>
    <td colspan="2">{{< stat "weight" >}}</td>
  </tr>
  <tr>
    <td>Attack type</td>
    <td colspan="2">Daze (0 frames)</td>
  </tr>
  <tr>
    <td>Boost duration (frames)</td>
    <td>150</td>
    <td>180</td>
  </tr>
</tbody>
</table>
