+++
#date = '2026-01-08T21:38:43-05:00'
draft = false
title = 'Drift Overcharge'
#description = " "
showFullContent = false
+++


When you drift dash above your drift cap, your new speed is calculated as the current speed traveled minus the drift cap and all multiplied by 0.5 (50%) added to the current speed. 
Assuming current speed is **S**, drift cap is **C**:
S + ((S-C)*0.5) = new current speed. 
So if current speed was 300 and drift cap was 260:
300 + ((300-260) * 0.5) = 320.

Slide booster is an exception to this rule, instead multiplying the given total added to current speed by 0.15 (15%) before adding it. 


















