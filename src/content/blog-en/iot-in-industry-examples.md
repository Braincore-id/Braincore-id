---
source: "penerapan-iot-di-industri"
title: "IoT in Industry: An Example and How to Get Started"
seoTitle: "IoT in Industry: An Example and How to Get Started"
description: "Start an IoT project from an on-site monitoring need. Walk through a water meter reading example, device testing, and a maintenance plan for your site."
keywords: "iot in industry examples, industrial iot, iot services, iot water meter monitoring, iot project"
excerpt: "Start an IoT project from an on-site monitoring need. Learn from a water meter reading example, device testing, and maintenance planning."
coverAlt: "Illustration of a water meter and its readings changing over time"
ogImageAlt: "Reading water meter data in the field, with an illustration of a water meter"
image:
  src: "/static/images/blog/penerapan-iot-di-industri-en.webp"
  width: 1200
  height: 630
---

One example of IoT in industry is sending water meter readings from a work site to a monitoring screen, so staff can check usage across periods. To get started, pick one measuring point and decide what decision you will make from its numbers. When you talk to an IoT services provider, bring a sample of your manual records and explain when staff need to know about changes on site.

Picture a food processing site that records its water meter at every shift change. One morning, the difference between meter readings is larger than usual. Staff want to know whether the change happened during the washing process or after it ended. The start-of-shift and end-of-shift records cannot answer that.

That need gives the first trial a clear direction. The team wants to match the timing of water use with activities on site. Before choosing a device, they need to agree on how to read the numbers that will be sent.

<h2>Separate the meter reading from usage during an activity</h2>

A meter that shows total usage since it was first installed keeps carrying the value from earlier periods. To find usage during the washing process, staff need to compare the readings before and after the activity. Both records must come from the same meter and use the same unit.

Now look at the staff worksheet. Do they write down the number shown on the meter, or a difference they have already calculated? If both kinds of numbers go into the same column, whoever reads the daily report may misinterpret a change.

Create a sample record that includes the measuring point name, reading time, the value shown, the unit, and the activity on site. Add space to note special conditions such as a meter replacement. You will use this record to compare the device readings with human observations during the trial.

<h2>Decide when the data needs to be available</h2>

A department head who prepares the monthly report may only need total usage per day. Staff who want to check the washing process need records spaced more closely around the time of the activity. Ask when each person opens the report and how long they still have to take action.

For example, washing starts after production work finishes. If the start time shifts from day to day, an hourly chart alone may not answer the staff's question. The team also needs to record when washing actually starts and ends.

Choose a few events you want to tell apart, then ask prospective developers to explain how often the device needs to read and send data. Keep the time of the reading separate from the time the data is received. A record received in the morning may describe activity from the night before.

<h2>Check the conditions at the installation point</h2>

Bring the developer and the staff member responsible for the site to inspect the meter you plan to use. Point out the meter type, where staff read the numbers, and what the surroundings look like while the activity is running. Note whether the point is easy to reach for routine checks.

The following questions can help during the inspection.

- What information does the current meter provide, and how will the proposed device read it?
- Where does the device get power, and who checks that the power is available?
- How will staff know that data has stopped arriving?
- Can staff still read the meter directly after the device is installed?
- Who will check that the device suits the workplace conditions?

Ask about options that can be tested with the facilities you already have. If a proposal requires replacing the meter or extra work on site, discuss that scope separately with the person in charge of the facility.

<h2>Run both recording methods side by side</h2>

During the trial, let staff keep recording the way they usually do. Agree on common reading times so you can compare the manual results with the data on screen fairly. Note the time difference if staff only get to read the meter after the activity has started.

Check one example from start to finish. Find the number staff saw, locate the device record for the same time, and then calculate the usage difference during the activity. Ask the person who prepares the report to do this check themselves.

If the results differ, trace the source of the difference before concluding that the device is faulty. Staff may have rounded the number when writing it in the logbook. Or the screen may show the time the data was received, which means the two records being compared describe different activities.

Agree on how to handle empty records. On the monitoring screen, a period with no data sent must be distinguishable from a period when the meter was read and the value stayed the same. Ask the developer to demonstrate both states when the team reviews the test results.

<h2>Choose the display based on the staff's questions</h2>

In the food processing example, staff want to mark the start and end of washing on the same time range as the meter readings. The department head wants to compare several similar activities. A report designer can use the same sample record to show both views.

As a starting point for discussion, the [Water Meter Dashboard in the Braincore portfolio](/en/portfolio/water-meter-dashboard) shows an example of monitoring water use through a meter. That project page lists it under computer vision. If you want to apply a similar concept at your workplace, ask separately about how the data is captured, which devices are used, and how often the data is sent.

For examples from other fields, the [Braincore portfolio](/en#portfolio) also includes an IoT device for agriculture. The article on [using AI in agriculture](/en/blog/ai-in-agriculture) discusses how data collection relates to analysis. In a water monitoring project, you can start by checking whether the available records already answer the staff's questions before discussing further analysis.

<h2>Plan maintenance from the first trial</h2>

Imagine the staff member who usually reads the meter is on leave. Ask the replacement to find the right measuring point, check when data was last received, and explain what to record if the number in the field differs from the screen. Any difficulty they run into can go straight into the work instructions.

Braincore lists device assembly and maintenance, as well as projects with special requirements, on its [IoT development services](/en/iot-development) page. When you request a quote, ask what work is included in the initial installation, what needs periodic checks, and who records changes when a device is replaced.

Prepare site photos you are allowed to share, sample manual records, and your open questions for a [project needs consultation](/en/consultation). Use one washing event for the demonstration. If staff can find the usage during the activity, recognize missing records, and explain when a field check is needed, your team has a basis for deciding whether to expand to the next measuring point.
