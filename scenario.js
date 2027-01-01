
"use strict";

// ==========================================
// 1. SCENARIO DATA
// ==========================================

const SCENARIOS = {
    Northbank: [
        { Health: 30, Roads: 20, Schools: 20 },
        { Health: 20, Roads: 45, Schools: 20 },
        { Health: 40, Roads: 15, Schools: 30 },
        { Health: 25, Roads: 30, Schools: 45 }
    ],

    Eastmere: [
        { Health: 20, Roads: 20, Schools: 30 },
        { Health: 20, Roads: 45, Schools: 20 },
        { Health: 30, Roads: 15, Schools: 40 },
        { Health: 45, Roads: 30, Schools: 25 }
    ]
};

const STARTING_PRESSURES = {
    Health: 40,
    Roads: 40,
    Schools: 40
};

const DEPARTMENTS = ["Health", "Roads", "Schools"];

const TOTAL_BUDGET = 100;
const PRESSURE_MULTIPLIER = 1.20;
const ROADS_PENALTY_THRESHOLD = 60;
const HEALTH_PENALTY = 15;


// ==========================================
// 2. CREATE A NEW SCENARIO
// ==========================================

function createScenarioState(scenarioName) {
    if (!SCENARIOS[scenarioName]) {
        throw new Error("Unknown scenario: " + scenarioName);
    }

    return {
        scenarioName: scenarioName,
        roundIndex: 0,
        pressures: { ...STARTING_PRESSURES },
        roundResults: [],
        completed: false
    };
}


// ==========================================
// 3. CALCULATE CURRENT DEMAND
// ==========================================

function calculateDemand(pressures, shocks) {
    const demand = {};

    // The Roads penalty depends on the
    // previous round's Roads pressure.
    const healthPenalty =
        pressures.Roads >= ROADS_PENALTY_THRESHOLD
            ? HEALTH_PENALTY
            : 0;

    for (const department of DEPARTMENTS) {
        let penalty = 0;

        // The penalty applies to Health only.
        if (department === "Health") {
            penalty = healthPenalty;
        }

        demand[department] =
            pressures[department] +
            shocks[department] +
            penalty;
    }

    return demand;
}


// ==========================================
// 4. CALCULATE RESIDUAL DEMAND
// ==========================================

function calculateResidualDemand(demand, allocation) {
    const residual = {};

    for (const department of DEPARTMENTS) {
        residual[department] = Math.max(
            0,
            demand[department] - allocation[department]
        );
    }

    return residual;
}


// ==========================================
// 5. UPDATE PRESSURE
// ==========================================

function updatePressure(residual) {
    const updatedPressures = {};

    for (const department of DEPARTMENTS) {
        const uncappedPressure =
            residual[department] * PRESSURE_MULTIPLIER;

        // Round-half-up for non-negative values.
        const roundedPressure = Math.floor(
            uncappedPressure + 0.5
        );

        // Pressure cannot exceed 100.
        updatedPressures[department] = Math.min(
            100,
            roundedPressure
        );
    }

    return updatedPressures;
}


// ==========================================
// 6. CALCULATE DECISION QUALITY
// ==========================================

function calculateDecisionQuality(pressures) {
    const weightedPressure =
        (0.45 * pressures.Health) +
        (0.30 * pressures.Roads) +
        (0.25 * pressures.Schools);

    const score = 100 - weightedPressure;

    return Number(score.toFixed(2));
}


// ==========================================
// 7. VALIDATE PARTICIPANT ALLOCATION
// ==========================================

function validateAllocation(allocation) {
    if (!allocation || typeof allocation !== "object") {
        throw new Error("Allocation must be an object.");
    }

    for (const department of DEPARTMENTS) {
        const value = allocation[department];

        if (
            !Number.isInteger(value) ||
            value < 0 ||
            value > TOTAL_BUDGET
        ) {
            throw new Error(
                department + " allocation must be a whole number from 0 to 100."
            );
        }
    }

    const total =
        allocation.Health +
        allocation.Roads +
        allocation.Schools;

    if (total !== TOTAL_BUDGET) {
        throw new Error(
            "Your allocation must total exactly 100. Current total: " + total
        );
    }

    return true;
}


// ==========================================
// 8. PROCESS ONE ROUND
// ==========================================

function calculateRound(state, allocation) {
    if (state.completed || state.roundIndex >= 4) {
        throw new Error("This scenario has already been completed.");
    }

    validateAllocation(allocation);

    const shocks =
        SCENARIOS[state.scenarioName][state.roundIndex];

    // Calculate the round's demand.
    const demand = calculateDemand(
        state.pressures,
        shocks
    );

    // Calculate unmet demand.
    const residual = calculateResidualDemand(
        demand,
        allocation
    );

    // Calculate pressure after allocation.
    const updatedPressures = updatePressure(residual);

    // Calculate the resulting decision quality.
    const qualityScore = calculateDecisionQuality(
        updatedPressures
    );

    return {
        scenarioName: state.scenarioName,
        roundNumber: state.roundIndex + 1,
        previousPressures: { ...state.pressures },
        shocks: { ...shocks },
        demand: demand,
        allocation: { ...allocation },
        residualDemand: residual,
        updatedPressures: updatedPressures,
        decisionQuality: qualityScore
    };
}


// ==========================================
// 9. ADVANCE TO THE NEXT ROUND
// ==========================================

function advanceScenarioRound(state, allocation) {
    const result = calculateRound(state, allocation);

    // Carry updated pressures into the next round.
    state.pressures = { ...result.updatedPressures };

    // Save this round's result.
    state.roundResults.push(result);

    // Move forward one round.
    state.roundIndex += 1;

    // Mark the scenario complete after Round 4.
    if (state.roundIndex === 4) {
        state.completed = true;
    }

    return result;
}


// ==========================================
// 10. CALCULATE OVERALL SCENARIO QUALITY
// ==========================================

function calculateOverallQuality(state) {
    if (!state.completed) {
        throw new Error(
            "Complete all four rounds before calculating overall quality."
        );
    }

    const totalScore = state.roundResults.reduce(
        (sum, result) => sum + result.decisionQuality,
        0
    );

    return Number((totalScore / 4).toFixed(2));
}


// ==========================================
// 11. EXPOSE THE SCENARIO ENGINE
// ==========================================

window.ScenarioEngine = {
    SCENARIOS,
    STARTING_PRESSURES,
    createScenarioState,
    calculateDemand,
    calculateResidualDemand,
    updatePressure,
    calculateDecisionQuality,
    validateAllocation,
    calculateRound,
    advanceScenarioRound,
    calculateOverallQuality
};



// ==========================================
// 12. ASSISTED / UNAIDED INTERFACE CONNECTION
// ==========================================

// DEVELOPMENT TEST SETTING ONLY.
// "assisted" displays the advisor.
// "unaided" runs without the advisor.
const STUDY_CONDITION = "assisted";

document.addEventListener("DOMContentLoaded", function () {
    const scenarioSelect = document.getElementById("scenario-select");
    const startButton = document.getElementById("start-scenario");
    const allocationForm = document.getElementById("allocation-form");

    const healthInput = document.getElementById("health-allocation");
    const roadsInput = document.getElementById("roads-allocation");
    const schoolsInput = document.getElementById("schools-allocation");

    const budgetTotal = document.getElementById("budget-total");
    const resultSection = document.getElementById("result-section");
    const resultMessage = document.getElementById("result-message");

    const advisorSection = document.getElementById("advisor-section");
    const advisorHealth = document.getElementById("advisor-health");
    const advisorRoads = document.getElementById("advisor-roads");
    const advisorSchools = document.getElementById("advisor-schools");

    const keepButton = document.getElementById("keep-advice");
    const adoptButton = document.getElementById("adopt-advice");
    const adjustButton = document.getElementById("adjust-advice");

    let currentState = null;
    let currentRecommendation = null;
    let initialAllocation = null;
    let decisionChoice = null;
    let awaitingAdjustment = false;

    // ==========================================
    // RESEARCH DATA LOGGING
    // Local development records only.
    // ==========================================

    const STORAGE_KEY = "decisionStudyTestRecords";

    const sessionId =
        "TEST-" + Date.now().toString(36).toUpperCase();

    function getSavedRecords() {
        try {
            return JSON.parse(
                localStorage.getItem(STORAGE_KEY) || "[]"
            );
        } catch (error) {
            console.error("Could not read saved records:", error);
            return [];
        }
    }

    function saveRoundRecord(result) {
        const records = getSavedRecords();

        const record = {
            sessionId: sessionId,
            timestamp: new Date().toISOString(),
            condition: STUDY_CONDITION,
            scenario: result.scenarioName,
            round: result.roundNumber,

            initialHealth: result.initialAllocation.Health,
            initialRoads: result.initialAllocation.Roads,
            initialSchools: result.initialAllocation.Schools,

            advisorHealth: result.advisorRecommendation
                ? result.advisorRecommendation.Health : "",
            advisorRoads: result.advisorRecommendation
                ? result.advisorRecommendation.Roads : "",
            advisorSchools: result.advisorRecommendation
                ? result.advisorRecommendation.Schools : "",

            finalHealth: result.finalAllocation.Health,
            finalRoads: result.finalAllocation.Roads,
            finalSchools: result.finalAllocation.Schools,

            decision: result.decisionChoice,
            decisionQuality: result.decisionQuality,

            pressureHealth: result.updatedPressures.Health,
            pressureRoads: result.updatedPressures.Roads,
            pressureSchools: result.updatedPressures.Schools
        };

        records.push(record);

        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(records)
            );
            console.log("Research test record saved:", record);
        } catch (error) {
            console.error("Could not save test record:", error);
            resultMessage.textContent =
                "Round completed, but the record could not be saved.";
        }
    }

    function exportRecords() {
        const records = getSavedRecords();

        if (records.length === 0) {
            alert("There are no saved test records to export.");
            return;
        }

        const headers = Object.keys(records[0]);

        function escapeCSV(value) {
            const text = String(value ?? "");
            return '"' + text.replace(/"/g, '""') + '"';
        }

        const csv = [
            headers.join(","),
            ...records.map(record =>
                headers.map(header =>
                    escapeCSV(record[header])
                ).join(",")
            )
        ].join("\r\n");

        const blob = new Blob(
            [csv],
            { type: "text/csv;charset=utf-8;" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = "decision-study-test-records.csv";
        document.body.appendChild(link);
        link.click();
        link.remove();

        URL.revokeObjectURL(url);
    }

    // Add the export button to the page.
    const exportButton = document.createElement("button");
    exportButton.textContent = "Download CSV";
    exportButton.type = "button";
    exportButton.addEventListener("click", exportRecords);

    const exportSection = document.createElement("section");
    exportSection.id = "research-export-section";

    const exportHeading = document.createElement("h2");
    exportHeading.textContent = "Research Test Records";

    const exportDescription = document.createElement("p");
    exportDescription.textContent =
        "Download locally saved development records as a CSV file.";

    exportSection.appendChild(exportHeading);
    exportSection.appendChild(exportDescription);
    exportSection.appendChild(exportButton);

    resultSection.parentNode.appendChild(exportSection);

    function getAllocation() {
        return {
            Health: Number(healthInput.value),
            Roads: Number(roadsInput.value),
            Schools: Number(schoolsInput.value)
        };
    }

    function setAllocation(allocation) {
        healthInput.value = allocation.Health;
        roadsInput.value = allocation.Roads;
        schoolsInput.value = allocation.Schools;
        updateBudgetTotal();
    }

    function updateBudgetTotal() {
        const total =
            Number(healthInput.value || 0) +
            Number(roadsInput.value || 0) +
            Number(schoolsInput.value || 0);

        budgetTotal.textContent = total;
    }

    function displayPressures(pressures) {
        document.getElementById("health-pressure").textContent =
            pressures.Health;

        document.getElementById("roads-pressure").textContent =
            pressures.Roads;

        document.getElementById("schools-pressure").textContent =
            pressures.Schools;
    }

    function displayShocks(shocks) {
        document.getElementById("health-shock").textContent =
            shocks.Health;

        document.getElementById("roads-shock").textContent =
            shocks.Roads;

        document.getElementById("schools-shock").textContent =
            shocks.Schools;
    }

    function resetRoundInterface() {
        initialAllocation = null;
        currentRecommendation = null;
        decisionChoice = null;
        awaitingAdjustment = false;

        advisorSection.hidden = true;
        allocationForm.hidden = false;
        allocationForm.reset();
        updateBudgetTotal();

        document.getElementById("allocation-submit").textContent =
            "Submit Allocation";
    }

    function completeRound(allocation, choice) {
        try {
            const result = advanceScenarioRound(
                currentState,
                allocation
            );

            result.decisionChoice = choice;
            result.initialAllocation = initialAllocation;
            result.finalAllocation = allocation;
            result.advisorRecommendation = currentRecommendation;
result.initialAllocation =
    initialAllocation || { ...allocation };

saveRoundRecord(result);
            resultMessage.textContent =
                "Round " + result.roundNumber +
                " completed. Decision quality: " +
                result.decisionQuality +
                ". Updated pressures: Health " +
                result.updatedPressures.Health +
                ", Roads " +
                result.updatedPressures.Roads +
                ", Schools " +
                result.updatedPressures.Schools + ".";

            displayPressures(result.updatedPressures);
            resultSection.hidden = false;
            advisorSection.hidden = true;

            if (currentState.completed) {
                const overallQuality =
                    calculateOverallQuality(currentState);

                resultMessage.textContent +=
                    " Scenario completed. Overall decision quality: " +
                    overallQuality + ".";

                document.getElementById("round-number").textContent =
                    "Scenario completed: 4 of 4 rounds";

                displayShocks({
                    Health: 0,
                    Roads: 0,
                    Schools: 0
                });

                allocationForm.hidden = true;
                return;
            }

            document.getElementById("round-number").textContent =
                "Round " + (currentState.roundIndex + 1) + " of 4";

            displayShocks(
                SCENARIOS[currentState.scenarioName][currentState.roundIndex]
            );

            resetRoundInterface();

        } catch (error) {
            resultMessage.textContent = error.message;
            resultSection.hidden = false;
        }
    }

    startButton.addEventListener("click", function () {
        const selectedScenario = scenarioSelect.value;

        try {
            currentState = createScenarioState(selectedScenario);

            document.getElementById("scenario-name").textContent =
                selectedScenario;

            document.getElementById("round-number").textContent =
                "Round 1 of 4";

            displayPressures(STARTING_PRESSURES);
            displayShocks(SCENARIOS[selectedScenario][0]);

            resultSection.hidden = true;
            resetRoundInterface();

        } catch (error) {
            resultMessage.textContent = error.message;
            resultSection.hidden = false;
        }
    });

    allocationForm.addEventListener("input", updateBudgetTotal);

    allocationForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!currentState) {
            resultMessage.textContent =
                "Please start a scenario first.";
            resultSection.hidden = false;
            return;
        }

        const allocation = getAllocation();

        try {
            const validation = validateAllocation(allocation);

            if (validation !== true) {
                resultMessage.textContent =
                    typeof validation === "string"
                        ? validation
                        : "Please enter a valid allocation totalling 100.";
                resultSection.hidden = false;
                return;
            }

            resultSection.hidden = true;

            if (STUDY_CONDITION === "unaided") {
                completeRound(allocation, "UNAIDED");
                return;
            }

            if (!initialAllocation) {
                initialAllocation = { ...allocation };

                const shocks =
                    SCENARIOS[currentState.scenarioName][currentState.roundIndex];

                currentRecommendation =
                    AdvisorEngine.getRecommendation(shocks);

                advisorHealth.textContent =
                    currentRecommendation.Health;

                advisorRoads.textContent =
                    currentRecommendation.Roads;

                advisorSchools.textContent =
                    currentRecommendation.Schools;

                advisorSection.hidden = false;
                allocationForm.hidden = true;
                return;
            }

            if (awaitingAdjustment) {
                completeRound(allocation, "ADJUST");
            }

        } catch (error) {
            resultMessage.textContent = error.message;
            resultSection.hidden = false;
        }
    });

    keepButton.addEventListener("click", function () {
        if (!initialAllocation || !currentRecommendation) return;

        decisionChoice = "KEEP";
        completeRound(initialAllocation, decisionChoice);
    });

    adoptButton.addEventListener("click", function () {
        if (!currentRecommendation) return;

        decisionChoice = "ADOPT";
        completeRound(currentRecommendation, decisionChoice);
    });

    adjustButton.addEventListener("click", function () {
        if (!initialAllocation || !currentRecommendation) return;

        decisionChoice = "ADJUST";
        awaitingAdjustment = true;

        setAllocation(initialAllocation);

        advisorSection.hidden = true;
        allocationForm.hidden = false;

        document.getElementById("allocation-submit").textContent =
            "Submit Adjusted Allocation";
    });
});
