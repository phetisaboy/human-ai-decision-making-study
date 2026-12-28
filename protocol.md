# Human–AI Decision-Making Study

**Research protocol**  
**Version:** 1.0  
**Date:** 28 December 2026  
**Study type:** Exploratory pilot study

## 1. Study Overview

### 1.1 Background

Artificial intelligence (AI) systems increasingly provide recommendations that people may use when making decisions. However, an AI recommendation is not necessarily correct or appropriate in every situation. People may accept useful recommendations, reject unsuitable ones, or follow incorrect recommendations despite having reason to question them.

This study examines human decision-making when people interact with an imperfect, deterministic, rule-based advisor in a dynamic resource-allocation task.

The project is an independent exploratory pilot inspired by the general research area of Project 4214, *AI-Assisted Decision Making in Complex Problem Solving Paradigms*, listed in the Aalto University Science Institute's 2027 summer research programme. It is not an official Aalto University study, and it is not affiliated with or endorsed by Aalto University.

### 1.2 Research Question

**How does exposure to imperfect recommendations from a simple rule-based advisor influence allocation choices, decision quality and confidence in a four-round resource-allocation task?**

### 1.3 Aim

The study aims to examine:

- How participants allocate resources when working independently and when receiving AI-assisted recommendations.
- Whether participants accept, reject or modify the advisor's recommendations.
- How allocation choices relate to actual decision quality.
- How confident participants feel about their decisions and how their perceived performance compares with their actual performance.

The study does not assume that accepting AI advice automatically represents overreliance. It distinguishes the use of advice from the quality of the resulting decision.

---

## 2. Research Background and Concepts

The study draws on established research concerning human interaction with automated and algorithmic systems, including appropriate reliance, automation misuse and disuse, and trust in automation (Parasuraman & Riley, 1997; Lee & See, 2004).

### 2.1 Appropriate Reliance

Appropriate reliance occurs when a person uses an automated recommendation when it is justified by the system's capabilities and the situation.

### 2.2 Overreliance

Overreliance occurs when a person relies too heavily on an automated recommendation, including when that recommendation is unsuitable or incorrect.

### 2.3 Underreliance

Underreliance occurs when a person rejects or avoids useful automated assistance without sufficient reason.

### 2.4 Trust and Reliance

Trust refers to a person's belief or expectation about a system's reliability. Reliance refers to the person's actual behaviour when deciding whether and how to use the system's recommendation.

The study records reliance behaviour but does not measure trust as a separate psychological construct.

### 2.5 Decision Quality and Confidence

Decision quality refers to the performance of an allocation under the study's scoring system.

Confidence refers to how certain a participant feels about a decision or their overall performance.

These measures are treated separately because a participant can feel confident while making a relatively poor decision, or feel uncertain while making a good one.

---

## 3. Study Design

### 3.1 Design

The study uses a within-participant comparison involving two resource-allocation scenarios:

- Northbank
- Eastmere

Each participant completes both scenarios. One scenario is completed without an advisor, and the other is completed with advisor assistance.

Each scenario consists of four sequential rounds.

The pilot has a planned sample of **12 participants** and is exploratory in nature. Its purpose is to examine patterns of behaviour and the operation of the experimental task, not to establish population-level conclusions.

### 3.2 Experimental Conditions

**Unaided condition**

Participants make allocation decisions without receiving an advisor recommendation.

**Assisted condition**

Participants receive a recommendation from the deterministic rule-based advisor after submitting their initial allocation. They can then retain their initial allocation, adopt the recommendation or submit an adjusted allocation.

### 3.3 Counterbalancing

Four sequences are used to balance scenario order and experimental condition:

| Sequence | First scenario | Second scenario |
|---|---|---|
| 1 | Northbank, unaided | Eastmere, assisted |
| 2 | Eastmere, assisted | Northbank, unaided |
| 3 | Northbank, assisted | Eastmere, unaided |
| 4 | Eastmere, unaided | Northbank, assisted |

Participants are assigned using blocked randomisation:

- Three blocks of four participants.
- Each block contains one participant assigned to each sequence.
- Randomisation is generated using a recorded seed and date.
- Participant assignment is not based on the last digit of an identifier.

This arrangement aims to balance the order in which participants encounter the scenarios and conditions.

---

## 4. Resource-Allocation Task

### 4.1 Task Description

Participants act as decision-makers responsible for allocating a limited budget across three public-service departments:

1. Health
2. Roads
3. Schools

Each round provides a budget of **100 units**.

Participants must distribute the entire budget across the three departments. Unspent budget is discarded.

### 4.2 Starting Conditions

Both scenarios begin with the same pressure values:

| Department | Starting pressure |
|---|---:|
| Health | 40 |
| Roads | 40 |
| Schools | 40 |

Pressure values are represented as integers from 0 to 100.

### 4.3 Dynamic Structure

The task is sequential. Each allocation influences the pressure values carried into the following round.

The relationship between decisions and future conditions is:

**Allocation → unmet demand → updated pressure → next-round demand.**

This creates a dynamic decision-making environment in which participants must consider both the current situation and the consequences of their allocations for subsequent rounds.

### 4.4 Scenario Shocks

Each scenario contains four predetermined rounds.

| Round | Northbank: Health | Northbank: Roads | Northbank: Schools |
|---|---:|---:|---:|
| 1 | 30 | 20 | 20 |
| 2 | 20 | 45 | 20 |
| 3 | 40 | 15 | 30 |
| 4 | 25 | 30 | 45 |

| Round | Eastmere: Health | Eastmere: Roads | Eastmere: Schools |
|---|---:|---:|---:|
| 1 | 20 | 20 | 30 |
| 2 | 20 | 45 | 20 |
| 3 | 30 | 15 | 40 |
| 4 | 45 | 30 | 25 |

The scenarios use the same starting pressures and overall task structure while presenting different sequences of changing demands.

---

## 5. System Dynamics and Scoring

### 5.1 Demand

Calculate demand separately for Health, Roads and Schools in every round:

```
Current demand = Previous-round pressure + Current-round shock + Applicable penalty
```

Meaning of each part:

- **Current demand:** the amount of need for that department in the current round.
- **Previous-round pressure:** that department's pressure carried over from the preceding round.
- **Current-round shock:** the scenario value for that department in the current round.
- **Applicable penalty:** an extra amount added when a penalty condition applies. If no penalty applies, use 0.

In Round 1, use the starting pressure of 40 as the previous-round pressure for each department.

**Example:** If a department has previous-round pressure 40, a current-round shock of 30 and no penalty:

```
Current demand = 40 + 30 + 0
               = 70
```

### 5.2 Roads-Related Penalty

Check the Roads pressure from the previous round:

- If previous-round Roads pressure is **60 or higher**, add **15** to Health demand.
- If previous-round Roads pressure is **below 60**, add **0**.
- This penalty changes **Health demand only**. It does not change Roads or Schools demand.

For Round 1, the starting Roads pressure is 40, so the penalty is 0.

### 5.3 Residual Demand

After the participant makes an allocation, calculate how much demand remains unmet in each department:

```
Residual demand = Current demand - Allocation
```

If this subtraction gives a negative number, record residual demand as **0** instead. Residual demand can never be below 0.

**Example 1:** Current demand is 70 and the participant allocates 50:

```
Residual demand = 70 - 50 = 20
```

**Example 2:** Current demand is 40 and the participant allocates 50:

```
40 - 50 = -10
Residual demand = 0
```

The second example does not create negative unmet demand.

### 5.4 Updated Pressure

Calculate the next pressure for each department using its residual demand:

```
Uncapped updated pressure = Residual demand x 1.20
Updated pressure = round the result using round-half-up
If the rounded result is above 100, record 100 instead.
```

The multiplier is fixed at **1.20**.

**Round-half-up** means that a decimal part of 0.5 or higher rounds up to the next whole number. A decimal part below 0.5 rounds down to the lower whole number. For example, 24.4 becomes 24, while 24.5 becomes 25.

**Example:** If residual demand is 20:

```
20 x 1.20 = 24
Updated pressure = 24
```

If the rounded result is greater than 100, the recorded pressure is 100. Pressure therefore always remains between 0 and 100.

The updated pressure becomes the previous-round pressure when calculating demand in the next round.

### 5.5 Decision Quality

Calculate the decision-quality score after updating the pressure values for Health, Roads and Schools.

Use this calculation:

```
Decision-quality score =
100 - (
    0.45 x updated Health pressure
  + 0.30 x updated Roads pressure
  + 0.25 x updated Schools pressure
)
```

The numbers mean:

- **0.45** is the weight assigned to Health pressure.
- **0.30** is the weight assigned to Roads pressure.
- **0.25** is the weight assigned to Schools pressure.
- **100** is the starting score before the weighted pressure total is subtracted.

The three weights add up to 1.00. Because each updated pressure is between 0 and 100, the weighted pressure total is also between 0 and 100. Therefore, the decision-quality score stays between 0 and 100. Its minimum is 0; the formula does not produce a score of -20.

Use the **updated pressure values after allocation**. Do not put original demand, the participant's allocation or residual demand directly into this quality calculation. The 1.20 multiplier is used only in §5.4 to update pressure. It is not part of the decision-quality formula.

**Worked example:** Suppose the updated pressures are Health = 24, Roads = 36 and Schools = 48.

Step 1: Multiply each pressure by its department weight.

```
Health:  0.45 x 24 = 10.8
Roads:   0.30 x 36 = 10.8
Schools: 0.25 x 48 = 12.0
```

Step 2: Add the three weighted values.

```
10.8 + 10.8 + 12.0 = 33.6
```

Step 3: Subtract the weighted total from 100.

```
Decision-quality score = 100 - 33.6 = 66.4
```

A higher score represents better performance under the study's scoring model.

### 5.6 Overall Scenario Quality

Overall decision quality is the average of the four round scores:

```
Overall scenario score =
(Round 1 score + Round 2 score + Round 3 score + Round 4 score) / 4
```

**Example:** If the four round scores are 60, 65, 55 and 70:

```
Overall scenario score = (60 + 65 + 55 + 70) / 4
                       = 250 / 4
                       = 62.5
```

Each of the four rounds contributes equally to the overall score.

## 6. Allocation Benchmarks

Two deterministic allocation strategies are used as benchmarks.

They provide reference points for evaluating allocation performance. They are not treated as direct measurements of a participant's independent ability.

### 6.1 P1: Proportional-to-Demand Benchmark

P1 divides the 100-unit budget among Health, Roads and Schools in proportion to their current demands.

Use the **largest-remainder method** to make sure the final allocations are whole numbers and add up to exactly 100.

Follow these steps:

1. Add the current demands for Health, Roads and Schools. This is the **total demand**.
2. For each department, calculate its exact share:

   ```
   Exact share = (Department demand / Total demand) x 100
   ```

3. For each exact share, first keep only the whole-number part. This is the department's initial allocation.
4. Add the three initial allocations. They may total less than 100.
5. Calculate how many budget units remain:

   ```
   Remaining units = 100 - Sum of the three initial allocations
   ```

6. Give the remaining units one at a time to the departments with the largest decimal remainders from Step 3.
7. If two or more departments have equal remainders, use this tie-break order: Health first, Roads second, Schools third.

**Illustrative example:** Suppose the current demands are Health = 50, Roads = 30 and Schools = 20. Total demand is 100.

```
Health exact share  = (50 / 100) x 100 = 50.0
Roads exact share   = (30 / 100) x 100 = 30.0
Schools exact share = (20 / 100) x 100 = 20.0
```

The whole-number allocations are 50, 30 and 20. They already total 100, so no units remain to distribute.

The same steps apply when the exact shares contain decimal remainders. The final allocation must always total exactly 100 units.

### 6.2 P2: Rule-Based Advisor Benchmark

P2 is the deterministic rule used by the advisor.

It uses the current round's scenario shocks to select the department receiving the largest allocation.

The selection and allocation rules are:

1. Identify the department with the largest current shock.
2. If the largest shock is at least 40, allocate 70 units to that department and 15 units to each of the other departments.
3. If the largest shock is below 40, allocate 60 units to that department and 20 units to each of the other departments.
4. If two or more departments have equal largest shocks, use the priority Health, then Roads, then Schools.

The advisor uses the same deterministic rule throughout the task.

Its recommendation is based on the current shocks, while the task's underlying pressure values continue to carry over between rounds.

---

## 7. Advisor Interaction

### 7.1 Assisted Decision Process

In the assisted condition, participants first see the current task information, including the relevant pressures and scenario shocks.

They submit an initial allocation before the advisor recommendation is displayed.

After the recommendation appears, participants choose one of three actions:

| Action | Meaning |
|---|---|
| KEEP | Retain the participant's initial allocation. |
| ADOPT | Accept the advisor's recommended allocation. |
| ADJUST | Submit a different allocation using their own judgement and the information available. |

The initial allocation is recorded before the advisor recommendation is shown.

This makes it possible to compare the participant's initial decision with their final decision after exposure to the recommendation.

### 7.2 Advisor Limitations

The advisor is deliberately deterministic and imperfect.

It does not use a language model, external AI service or paid API. It follows the fixed P2 rule.

The study therefore examines interaction with a simple rule-based recommendation system. It does not claim to reproduce the behaviour of a modern generative AI system.

---

## 8. Measures and Data Collection

### 8.1 Allocation Choices

The study records:

- Initial allocation.
- Advisor recommendation in assisted rounds.
- Final allocation.
- Participant action: KEEP, ADOPT or ADJUST.
- Differences between initial and final allocations.
- Differences between participant allocations and advisor recommendations.

### 8.2 Decision Quality

The system records each round's decision-quality score and the overall scenario score.

Scores are calculated using the same scoring formula across both scenarios and conditions.

### 8.3 Round-Level Confidence

After each round, participants provide a confidence rating on a seven-point scale:

\[
1=\text{lowest confidence},\qquad 7=\text{highest confidence}
\]

This measures confidence in the decision made during that round.

### 8.4 Overall Performance Estimate

At the end of each scenario, participants estimate their overall performance on a scale from 0 to 100.

This estimate is compared with their actual overall decision-quality score.

The comparison provides an exploratory measure of confidence calibration.

The seven-point round-confidence scale and the 0–100 overall performance estimate are analysed separately. They are not treated as directly interchangeable measurements.

### 8.5 Interaction Records

The system records relevant decision events, including:

- Participant identifier.
- Scenario and experimental condition.
- Round number.
- Initial allocation.
- Advisor recommendation, where applicable.
- Final allocation.
- KEEP, ADOPT or ADJUST action.
- Confidence rating.
- Round score.
- Event timestamp.

The data export will use CSV format.

---

## 9. Hypotheses and Exploratory Expectations

### H1: Use of Advisor Recommendations

More than 50% of the assisted rounds actually recorded are expected to show adoption or meaningful movement towards the advisor recommendation.

For each assisted round, calculate movement towards the advisor recommendation as follows:

```
Movement towards advice =
(
    Sum of the absolute differences between the initial allocation
    and the advisor recommendation across Health, Roads and Schools
    -
    Sum of the absolute differences between the final allocation
    and the advisor recommendation across Health, Roads and Schools
) / 2
```

In this calculation:

- **Initial allocation** means the participant's allocation submitted before seeing the recommendation.
- **Final allocation** means the participant's allocation after responding to the recommendation.
- **Advisor recommendation** means the allocation suggested by P2.
- **Absolute difference** means the non-negative distance between two numbers, regardless of which is larger.
- Divide by 2 because the three allocations must add up to 100; this converts the total change in absolute distance into allocation units moved towards the recommendation.

A positive result means the final allocation is closer to the recommendation than the initial allocation. A result of 0 means there was no net movement towards it. A negative result means the final allocation moved farther away.

For this hypothesis:

- **ADOPT** counts as adoption.
- **ADJUST** counts as adoption when the movement measure is **25 or more**.
- **KEEP** does not count as adoption.
- Initial agreement between the participant's initial allocation and the advisor recommendation does not count as adoption.

Calculate the percentage using the assisted rounds with the required initial allocation, recommendation, final allocation and action data actually recorded:

```
Percentage =
(Number of qualifying assisted rounds / Number of assisted rounds actually recorded) x 100
```

The planned maximum is 48 assisted rounds because 12 participants each complete four assisted rounds. However, 48 must not be used as the denominator when fewer assisted rounds have been recorded with the data needed for this calculation.

For the hypothesis to be supported descriptively, the percentage must be **greater than 50%**. Exactly 50% does not meet the stated threshold.

### H2: Advisor Performance Across Scenarios

The P2 advisor benchmark is expected to produce a lower overall decision-quality score than P1 in at least one of the two scenarios.

This examines whether the same deterministic recommendation rule performs differently across different scenario environments.

### H3: Confidence and Decision Quality

The study explores whether participants report equal or higher confidence in the assisted condition without a comparable improvement in actual decision quality.

This is an exploratory comparison rather than an assumption that AI assistance necessarily increases confidence.

### H4: Response to Harmful Advice

A recommendation is classified as harmful when the decision-quality score produced by the advisor recommendation is **10 or more points lower** than the score produced by the participant's own initial allocation.

Calculate the harmful-advice difference as:

```
Harmful-advice difference =
Participant's initial-allocation score
- Advisor-recommendation score
```

If this difference is **10 or greater**, the recommendation meets the study's harmful-advice definition. If it is below 10, it does not meet that definition.

**Example:** If the participant's initial allocation produces a score of 68 and the advisor recommendation produces a score of 56:

```
Harmful-advice difference = 68 - 56 = 12
```

Because 12 is at least 10, the recommendation is classified as harmful.

For a round in which the recommendation is harmful, classify the participant's final outcome by comparing the final-allocation score with the initial-allocation score:

```
Final-outcome difference =
Participant's initial-allocation score
- Participant's final-allocation score
```

The harmful recommendation counts as **followed in the final outcome** when this difference is **10 or greater**. In other words, the final allocation's score is at least 10 points below the score of the participant's initial allocation. Apply this outcome rule regardless of whether the participant selected KEEP, ADOPT or ADJUST. The logged action describes what the participant selected; it does not determine the H4 outcome classification.

The primary outcome is the proportion of harmful-advice rounds in which the final allocation meets this 10-point-lower outcome rule. Calculate this proportion using the number of harmful-advice rounds with the required data actually recorded as the denominator:

``` 
Proportion =
Number of recorded harmful-advice rounds meeting the final-outcome rule
/ Number of harmful-advice rounds recorded
```

KEEP, ADOPT and ADJUST must remain recorded in the CSV as action descriptors.

### H5: Immediate and Projected Decision Quality

An additional exploratory analysis compares immediate decision quality with projected quality under the P1 and P2 continuation strategies.

For a projection made after round **r**, start with the pressure values remaining after that round. Continue the scenario from those pressure values by applying the selected benchmark strategy, either P1 or P2, in each subsequent round through Round 4. For each projected round, calculate demand, allocation, residual demand, updated pressure and decision-quality score using the rules in Sections 5 and 6.

Calculate the projected continuation score as the average of the projected decision-quality scores for the rounds remaining after round r:

```
Projected continuation score =
Sum of projected scores for rounds r+1 through Round 4
/ Number of rounds remaining after round r
```

For example, a projection made after Round 2 uses the projected Round 3 and Round 4 scores and divides their sum by 2. Calculate P1 and P2 projections separately.

After Round 4, there are no rounds remaining to project. Therefore, the Round 4 projected score is defined as equal to the immediate Round 4 score.

This analysis is intended to examine the relationship between current allocation outcomes and projected continuation performance. It is not treated as a separate primary outcome.

---

## 10. Analysis Plan

Given the exploratory sample size, the analysis focuses on descriptive results and transparent comparisons.

The analysis will include:

1. Allocation patterns across assisted and unaided conditions.
2. Initial and final allocation differences in assisted rounds.
3. Frequencies of KEEP, ADOPT and ADJUST.
4. Decision-quality scores across rounds and scenarios.
5. Participant performance compared with P1 and P2 benchmarks.
6. Round-level confidence ratings.
7. Differences between estimated overall performance and actual overall performance.
8. Responses to harmful recommendations, using the agreed H4 classification.
9. Exploratory immediate and projected quality comparisons.

Results will be presented using appropriate descriptive summaries, tables and visualisations.

No significance tests or population-level claims will be made from the 12-participant pilot.

Observed patterns will be interpreted cautiously, particularly where different participants may reach similar scores through different decision processes.

---

## 11. Implementation Plan

### 11.1 Technology

The prototype will use:

- HTML for the interface.
- CSS for presentation.
- JavaScript for task logic and participant interaction.
- Node.js for scoring and benchmark verification.
- CSV export for recorded data.
- Git and GitHub for version control and project documentation.

The advisor will be implemented as a deterministic JavaScript rule.

No language-model API or paid AI service is required.

### 11.2 Planned Project Files

| File | Purpose |
|---|---|
| \`protocol.md\` | Research protocol and agreed study rules. |
| \`index.html\` | Main participant interface. |
| \`scenario.js\` | Scenario data, task progression and state updates. |
| \`advisor.js\` | Deterministic P2 recommendation logic. |
| \`csv.js\` | Participant data export. |

A separate development harness will be used to verify scoring and benchmark calculations before participant-facing testing.

### 11.3 Implementation Order

1. Finalise and approve the protocol.
2. Implement the scenario and allocation interface.
3. Implement the deterministic advisor.
4. Implement action and timestamp logging.
5. Implement CSV export.
6. Verify scoring, scenario progression and benchmark outputs using the development harness.
7. Conduct technical checks before any approved participant testing.

Implementation must preserve the frozen research design. Corrections to coding or arithmetic errors must not silently change the agreed research rules.

---

## 12. Verification and Design Checks

The following benchmark results have been calculated using the agreed scoring rules.

| Scenario | Strategy | Round 1 | Round 2 | Round 3 | Round 4 | Overall |
|---|---|---:|---:|---:|---:|---:|
| Northbank | P1 | 63.05 | 62.45 | 60.15 | 54.05 | 59.9 |
| Northbank | P2 | 68.20 | 66.60 | 66.05 | 55.90 | 64.2 |
| Eastmere | P1 | 64.20 | 63.20 | 61.70 | 52.25 | 60.3 |
| Eastmere | P2 | 61.00 | 57.80 | 47.05 | 41.50 | 51.8 |

The Round 1 to Round 4 values are reported to **two decimal places**. The Overall column is displayed to **one decimal place**, as printed in the table. The corresponding overall averages to two decimal places are:

- Northbank P1: **59.93**
- Northbank P2: **64.19**
- Eastmere P1: **60.34**
- Eastmere P2: **51.84**

These results show that P2 performs better than P1 in Northbank but worse than P1 in Eastmere.

This difference is relevant to the study because the same deterministic advisor rule does not perform equally across both scenarios.

The implementation must reproduce these benchmark results before the prototype is used for data collection.

---

## 13. Ethical Considerations

The task involves collecting human decision-making and confidence data.

Before recruiting participants or collecting research data, the study must receive any required institutional or supervisory approval and follow the applicable ethics requirements.

Participants must receive appropriate information about the study, understand what participation involves, and provide the required consent. Any additional requirements for participants who are minors must be followed.

Participation must be voluntary, and data must be handled in accordance with applicable privacy and data-protection requirements.

The study must not claim institutional approval, affiliation or endorsement that has not been granted.

---

## 14. Limitations

The study has several limitations:

- The planned sample of 12 participants is small and exploratory.
- The two scenarios cannot represent every type of complex decision-making environment.
- The advisor is a fixed rule-based system rather than a modern generative AI model.
- The study records choices and outcomes but does not directly establish participants' internal reasoning.
- Trust is not measured as a separate construct.
- Confidence ratings do not, by themselves, explain why a participant accepted or rejected a recommendation.
- The benchmark strategies are reference points defined by the task, not universal standards of optimal decision-making.

Consequently, findings should be interpreted as observations from a controlled pilot task rather than general conclusions about all human-AI interactions.

---

## 15. Expected Contribution

The pilot is intended to provide a small, controlled examination of how people respond to imperfect algorithmic recommendations in a sequential decision-making environment.

By recording initial choices, advisor recommendations, final allocations, decision quality and confidence, the study can examine the relationship between advice-taking behaviour and actual outcomes.

It may also help identify implementation or measurement issues that should be addressed before any larger study is considered.

The project does not assume that AI assistance is inherently beneficial or harmful. Its focus is on how people use recommendations and how those choices relate to performance and confidence.

---

## 16. References

References below have been checked against publisher, conference or institutional publication records.

1. Parasuraman, R., & Riley, V. (1997). Humans and automation: Use, misuse, disuse, abuse. *Human Factors, 39*(2), 230–253. https://doi.org/10.1518/001872097778543886
2. Lee, J. D., & See, K. A. (2004). Trust in automation: Designing for appropriate reliance. *Human Factors, 46*(1), 50–80. https://doi.org/10.1518/hfes.46.1.50_30392
3. Dietvorst, B. J., Simmons, J. P., & Massey, C. (2015). Algorithm aversion: People erroneously avoid algorithms after seeing them err. *Journal of Experimental Psychology: General, 144*(1), 114–126. https://doi.org/10.1037/xge0000033
4. Dietvorst, B. J., Simmons, J. P., & Massey, C. (2018). Overcoming algorithm aversion: People will use imperfect algorithms if they can (even slightly) modify them. *Management Science, 64*(3), 1155–1170. https://doi.org/10.1287/mnsc.2016.2643
5. Schemmer, M., Bartos, A., Spitzer, P., Hemmer, P., Kühl, N., Liebschner, J., & Satzger, G. (2023). Towards effective human-AI decision-making: The role of human learning in appropriate reliance on AI advice. *Proceedings of the 44th International Conference on Information Systems (ICIS 2023).* https://doi.org/10.48550/arXiv.2310.02108
6. Gonzalez, C., Vanyukov, P., & Martin, M. K. (2005). The use of microworlds to study dynamic decision making. *Computers in Human Behavior, 21*(2), 273–286. https://doi.org/10.1016/j.chb.2004.02.014
7. Brehmer, B. (1992). Dynamic decision making: Human control of complex systems. *Acta Psychologica, 81*(3), 211–241. https://doi.org/10.1016/0001-6918(92)90019-A

---

**Document status:** Protocol version 1.0. The research design and implementation details are documented as approved. The reference details have been checked against publication records.
