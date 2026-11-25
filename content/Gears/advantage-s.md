+++
#date = '2026-01-07T09:09:46-05:00'
draft = false
title = 'Advantage-S'
cover = "/img/gears/advantage-s.png"
tags = ["Gear", "Skates", "Air Gear", "Standard"]
#keywords = ["", ""]
description = "The running gear."
showFullContent = false
readingTime = false
hideComments = true
[stats]
hide_table = true
fuel_type = "Air"
archetype = ["Standard"]
top_speed = ["172*", "185*", "198*"]
acceleration = "-3.525"
boost_speed = [200, 230, 250]
boost_cost = ["33 air", "40 air", "50 air"]
fuel_cap = ["100 air", "150 air", "200 air"]
passive_drain = ["None", "0 air"]
trick_modifier = []
shortcut_modifier = []
tornado_cost = ["33 air", "40 air", "50 air"]
drift_cost = ["6.96 air", "12 air", "16.98 air"]
dd_frames = ["60"]
drift_cap = ["250", "260", "270"]
drift_dash = ["+50", "+80", "+100"]
weight = "-0.25"
flags = [
]
abilities = [
  "Runs Faster: 190/210/220",
  "Can Charge Jump and Drift while Running",
  "Constantly in Run State"
]
# warning: this gear has some magic numbers in its specialized graph (run speed), make sure to change them aswell!
+++

## I like running better

placeholder

placeholder

Info                  | Specific details
----------------------|----------------
Fuel type             |{{< stat "fuel_type" >}}
Gear archetype        |{{< stat "archetype" >}}
Special flags         |{{< stat "flags" >}}
Mechanics             |{{< stat "abilities" >}}

<style>
.tg .tg-v1h3{font-weight:bold}
</style>
<table class="tg"><thead>
  <tr>
    <th>STATS</th>
    <th>Lvl 1</th>
    <th>Lvl 2</th>
    <th>Lvl 3</th>
  </tr></thead>
<tbody>
  <tr>
    <td class="tg-v1h3">Running Speed</td>
    <td>190</td>
    <td>225</td>
    <td>240</td>
  </tr>
  <tr>
    <td>Top speed</td>
    <td>{{< stat "top_speed" 0>}}</td>
    <td>{{< stat "top_speed" 1>}}</td>
    <td>{{< stat "top_speed" 2>}}</td>
  </tr>
  <tr>
    <td>Acceleration (speed/sec)</td>
    <td colspan="3">{{< stat "acceleration" >}}</td>
  </tr>
  <tr>
    <td>Boost speed</td>
    <td>{{< stat "boost_speed" 0>}}</td>
    <td>{{< stat "boost_speed" 1>}}</td>
    <td>{{< stat "boost_speed" 2>}}</td>
  </tr>
  <tr>
    <td>Boost cost</td>
    <td>{{< stat "boost_cost" 0>}}</td>
    <td>{{< stat "boost_cost" 1>}}</td>
    <td>{{< stat "boost_cost" 2>}}</td>
  </tr>
  <tr>
    <td>Fuel cap</td>
    <td>{{< stat "fuel_cap" 0>}}</td>
    <td>{{< stat "fuel_cap" 1>}}</td>
    <td>{{< stat "fuel_cap" 2>}}</td>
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
    <td colspan="3">{{< stat "shortcut_modifier" >}}</td>
  </tr>
  <tr>
    <td>Tornado cost</td>
    <td>{{< stat "tornado_cost" 0>}}</td>
    <td>{{< stat "tornado_cost" 1>}}</td>
    <td>{{< stat "tornado_cost" 2>}}</td>
  </tr>
  <tr>
    <td>Drift cost/sec</td>
    <td>{{< stat "drift_cost" 0>}}</td>
    <td>{{< stat "drift_cost" 1>}}</td>
    <td>{{< stat "drift_cost" 2>}}</td>
  </tr>
  <tr>
    <td>Frames to charge drift dash</td>
    <td colspan="3">{{< stat "dd_frames" >}}</td>
  </tr>
  <tr>
    <td>Drift dash speed cap</td>
    <td>{{< stat "drift_cap" 0>}}</td>
    <td>{{< stat "drift_cap" 1>}}</td>
    <td>{{< stat "drift_cap" 2>}}</td>
  </tr>
  <tr>
    <td>Drift dash speed</td>
    <td>{{< stat "drift_dash" 0>}}</td>
    <td>{{< stat "drift_dash" 1>}}</td>
    <td>{{< stat "drift_dash" 2>}}</td>
  </tr>
  <tr>
    <td>Weight modifier</td>
    <td colspan="3">{{< stat "weight" >}}</td>
  </tr>
</tbody></table>
