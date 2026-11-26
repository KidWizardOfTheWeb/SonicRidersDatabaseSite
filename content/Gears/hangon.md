+++
#date = '2026-01-06T18:11:21-05:00'
draft = false
title = 'Hang-On'
cover = "/img/gears/hangon.png"
tags = ["Gear", "Bike", "Ring Gear", "Standard", "High Boosting"]
#keywords = ["", ""]
description = "Let's go away."
showFullContent = false
readingTime = false
hideComments = true
[stats]
fuel_type = "Rings"
archetype = ["Standard", "High Boosting"]
top_speed = [185, 215, 235]
acceleration = "+0"
boost_speed = [230, 250, 265]
boost_cost = ["5 rings", "10 rings", "15 rings"]
fuel_cap = ["100 rings"]
passive_drain = ["Normal", "0.54 rings"]
trick_modifier = []
shortcut_modifier = []
tornado_cost = ["5 rings", "7 rings", "10 rings"]
drift_cost = ["0.25 rings", "0.3 rings", "0.5 rings"]
dd_frames = ["60"]
drift_cap = ["260", "270", "280"]
drift_dash = ["+50", "+80", "+100"]
weight = "0.3"
flags = [
  "Starts with 50 rings",
  "Cannot use [pits](/glossary/air-pit/)",
  "[Sticky Fingers](/glossary/stickyfingers/)",
  "[No speed loss while charging jump](/glossary/nslojc/)",
]
abilities = [
  "Manual Transmission",
  "Tornado Tank (at level 3)",
]
+++

## Better start learning manual buddy

A high-maintennance gear, based on Daytona USA's gear shifting mechanic. Shift your current gear level based on the situation to take advantage of different speeds, proportional to your ring drain.

Info                  | Specific details
----------------------|----------------
Fuel type             |{{< stat "fuel_type" >}}
Gear archetype        |{{< stat "archetype" >}}
Special flags         |{{< stat "flags" >}}
Mechanics             |{{< stat "abilities" >}}

## Manual Transmission System
Hang-On's claim to fame is it's *Manual Transmission System*. Instead of leveling up through the race based on laps or ring count, you can shift Hang-On's level from 1 to 3 using the D-Pad.

&nbsp;&nbsp;&nbsp;D-Pad left shifts to Level 1.  
&nbsp;&nbsp;&nbsp;D-Pad up shifts to level 2.  
&nbsp;&nbsp;&nbsp;D-Pad right shifts to level 3.  

The tradeoff is that higher levels beget a higher ring drain. For example, level 3 boasts an impressive 235 Top Speed and 265 Boost Speed, but eats through your rings much quicker compared to level 1 or 2.

Hang-On's game plan therefore revolves around smart usage of level shifting according to the situation and ring count. Taking a corner at level 1, then shifting back up to level 3 may be slower than just riding out level 3 for the whole turn, but you will end up with more rings for the next leg of the race.
### Golden Experience
Upon landing a hit with Hang-On, you will be locked to level 1 for three seconds. Evidenced by a yellow exhaust trail. In exchange, you will have *infinite* rings and a +11% boost chain modifier. At the conclusion of golden experience, you will be returned at level 1 with 99 rings.
### Gearshift lockout
While cruising or tricking, you can freely shift between each level. While boosting you may only shift up by one level at a time. After shifting up, you will encounter *Gearshift lockout*, indicated by a red trail. You cannot change levels during gearshift lockout. Once the trail disappears, you can change levels again.  
&nbsp;&nbsp;*Gearshift lockout timers for each combination:*  
&nbsp;&nbsp;&nbsp;Level 1->2 = 30 lockout frames.  
&nbsp;&nbsp;&nbsp;Level 1->2->3 = 30 lockout frames, then 40 lockout frames.  
&nbsp;&nbsp;&nbsp;Level 2->3 = 40 lockout frames.


When you shift levels in ascending order while boosting (nicknamed Shiftboosting), you will gain bonus boost speed depending on the shift order.  
&nbsp;&nbsp;*Shiftboosting boost speeds for each combination:*  
&nbsp;&nbsp;&nbsp;Level 1->2 = 230 -> 240 speed  
&nbsp;&nbsp;&nbsp;Level 1->2->3 = 230 -> 240 -> 245 speed  
&nbsp;&nbsp;&nbsp;Level 2->3 = 250 -> 255 speed


### Level-dependent ring cap
When you shift up, you will consume more rings, but your ring cap will also increase to match. While numerically you still cap out at 100 rings as normal, rings you collect while in level 2 or 3 are worth more than level 1. You have a 150% ring cap in level 2 compared to level 1, and a 200% ring cap in level 3.  
&nbsp;&nbsp;In other words,  
&nbsp;&nbsp;&nbsp;Level 1 rings are as normal  
&nbsp;&nbsp;&nbsp;Level 2 rings are worth **1.5x** a normal ring in level 1  
&nbsp;&nbsp;&nbsp;Level 3 rings are worth **2x** a normal ring in level 1  
  
This may not be apparent until you shift levels, if you were to have 50 rings in level 3, shifting down to level 1 would give you 100 rings.  
This also applies to ring boxes. A common strategy is to collect 30 ring boxes exclsuively in level 3, which gives your level 1 ring count 60 apparent rings.  
Your ring costs for boosts, etc remain accordant to the numeric value of your current level.
