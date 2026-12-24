---
source: "tahapan-proyek-machine-learning"
title: "Machine Learning Project Stages and Timeline"
seoTitle: "Machine Learning Project Stages and How Long They Take"
description: "Learn how to estimate a machine learning project timeline from data readiness, model testing, integration, and handover of the results to your team."
keywords: "machine learning project stages, machine learning project timeline, how long does a machine learning project take, machine learning services"
excerpt: "Learn how to estimate a machine learning project timeline from data readiness, model testing, integration, and handover of the results."
coverAlt: "Illustration of the sequence of data checks, model building, and prediction testing"
ogImageAlt: "How long does a machine learning project take? Data, model, and testing stages"
image:
  src: "/static/images/blog/tahapan-proyek-machine-learning-en.webp"
  width: 1200
  height: 630
---

How long a machine learning project takes depends on how ready the data is, how the predictions will be tested, and the work needed to bring the results into the company's processes. When you use machine learning services, ask for separate time estimates for data review, model building, testing, and deployment. A completion date becomes more useful once the team has seen sample data and knows when the predictions can be checked.

Take a distributor that wants to estimate how much stock each branch needs. The purchasing team sends orders to suppliers on Friday and needs a demand estimate before the ordering meeting. If the report only arrives after the meeting, even an accurate model cannot help with that week's decision.

Besides the time it takes to build a model, there is time spent waiting until sales results are actually recorded. Understanding this difference helps project owners read the schedule a developer proposes.

<h2>Define the decision you want to support</h2>

Start the meeting by showing how the team places orders today. Show what information is available before the meeting, who decides the quantities, and when the decision can no longer change. Ask what makes estimating hardest for the buyers.

Maybe some items run out too often just before the weekend. Or maybe the warehouse fills up because certain products are ordered in excess. The two problems have different consequences when an estimate misses. The branch manager needs to explain which error disrupts the work most for each product group.

The output of this stage should be a task description everyone can review together. For example, the team wants to see the estimated demand for each product at one branch before the Friday meeting, with a flag on items that need a manual check. A scope like that makes it easier for the developer to work out which records need to be available.

<h2>Check the data by trying to replay one past decision</h2>

Pick an ordering meeting that has already taken place. Ask the team to gather the records that were actually available just before that meeting. Then compare them with the report you can download today for the same date.

The system may store transaction corrections under the original sale date. A report pulled today already includes those corrections, while the buyers did not know about them during the meeting. If the corrections are used to test past predictions, the test results can give a false impression of what the model can do.

Also check the days when sales were recorded as zero. The branch may have been closed, the product may have been out of stock, or the delivery records may not have come in yet. Each of these means something different to the person deciding how much stock to order next.

You can estimate how long this stage will take once the data owner answers a few questions.

- Who can provide sales and inventory history for the same period?
- Do the product codes from the warehouse and the branches match?
- How can you tell when a piece of information first became available?
- Who can explain corrections or changes in how records were kept?

If some records need to be tracked down again, put that work on the schedule along with the person responsible. The modeling team cannot always finish it on its own.

<h2>Compare the model with the current way of working</h2>

Before you train a model, write down how the buyer usually estimates demand. They might take the sales volume from the previous period and adjust it for promotions that are already scheduled. Use that method as the baseline.

Pick several past periods that represent different working conditions. Provide only the records that could be used up to each meeting's deadline. Ask the team to produce estimates with the old method and with the model, then match both against the results that became known afterward.

Look at the cases where the model and the buyer suggest different things. If the model suggests ordering more while the buyer knows the branch is about to be renovated, find out whether the renovation plan is available to the system. Discussions like this help you decide what information to add and when human judgment is still needed.

If the business team wants to understand the terms used during evaluation, the article on [prediction and forecasting with machine learning](/en/blog/business-forecasting-with-machine-learning) is a good starting point before you review sample results.

<h2>Account for the time spent waiting for evidence</h2>

Suppose the team agrees to run the model alongside the old method for one ordering cycle. On Friday, the buyers place orders as usual. The project team saves the predictions at the same time so they can be checked later.

The results can only be compared after the predicted sales period ends and the branch records are complete. If the company waits for reconciliation before using sales figures, the reconciliation date also determines when the evaluation can happen.

This is one reason to ask for a schedule that separates working time from waiting time. Adding developers may help produce reports faster. You still need to account for the date when branch records close.

Also ask the project owner whether one cycle is enough to make a decision. If the company wants to check how the model behaves during promotions, the test schedule needs to include the relevant periods or use reliable promotion history.

<h2>Separate model handover from deployment in the company</h2>

A model that an analyst can run still needs a few more steps before its results reach the buyer's desk. You need a way to get the latest data, run the calculation before the meeting, and show the results in a format users understand.

Decide what should happen when the data is incomplete. For example, buyers could keep using the old calculation for branches that send their records late. The report should show which branches are affected so users do not assume all results have been updated.

Braincore lists model building, deployment, and custom project needs on its [machine learning services](/en/machine-learning-services) page. When you ask for a quote, describe the form of the results you need. If the team wants to receive regular reports, discuss who will set up that process and who will handle changes to the data format after handover.

<h2>Ask for a schedule that can be updated as you learn more</h2>

Bring an anonymized sample report, the dates of your ordering meetings, and a note on when sales results are considered complete to an [AI project consultation](/en/consultation). Ask each prospective provider to write down, for every stage, what can start right away, what is still pending, and what evidence shows the stage is finished.

Agree on a time to revisit the estimate after the data review. If the product codes are already consistent, the team can move straight to building the tests. If empty stock history cannot yet be told apart from missing data, decide whether to narrow the testing to branches with more complete records.

That way, when leadership asks when the project can be used, you can explain when sample predictions will be available, when the results can be evaluated, and when buyers can use them in a real meeting.
