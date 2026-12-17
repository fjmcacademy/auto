// Chain of Responsibility / Sequential Gatekeeper Algorithm
class AutoSystemEngine {
    constructor() {
        this.autoInterval = null;
        this.cycleCount = 0;

        // Define the 6 sequential algorithmic conditions
        this.conditions = [
            {
                id: 1,
                name: "Authentication Check",
                evaluate: (data) => data.isAuthenticated === true,
                failReason: "Invalid or expired API token"
            },
            {
                id: 2,
                name: "Data Integrity Check",
                evaluate: (data) => data.integrityScore >= 80,
                failReason: "Data integrity below 80% threshold"
            },
            {
                id: 3,
                name: "Metric Range Algorithm",
                evaluate: (data) => data.metricValue >= 20 && data.metricValue <= 80,
                failReason: "Metric value out of safe bounds (20-80)"
            },
            {
                id: 4,
                name: "Anomaly & Risk Scoring",
                evaluate: (data) => data.riskScore <= 30,
                failReason: "Calculated risk score exceeds 30"
            },
            {
                id: 5,
                name: "System Resource Quota",
                evaluate: (data) => data.resourceLoad <= 85,
                failReason: "Server load too high (>85%)"
            },
            {
                id: 6,
                name: "Policy Compliance",
                evaluate: (data) => data.isCompliant === true,
                failReason: "Policy compliance flag is false"
            }
        ];
    }

    // Step 1: Collect current input state
    gatherInputs() {
        return {
            isAuthenticated: document.getElementById("c1_auth").value === "true",
            integrityScore: Number(document.getElementById("c2_integrity").value),
            metricValue: Number(document.getElementById("c3_threshold").value),
            riskScore: Number(document.getElementById("c4_risk").value),
            resourceLoad: Number(document.getElementById("c5_quota").value),
            isCompliant: document.getElementById("c6_approval").value === "true"
        };
    }

    // Reset UI state before each cycle
    resetGates() {
        for (let i = 1; i <= 6; i++) {
            const gateEl = document.getElementById(`gate-${i}`);
            gateEl.className = "gate";
            gateEl.querySelector(".status").textContent = "WAITING";
        }
    }

    // Helper delay to visualize step-by-step evaluation
    sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    // Step 2: Run all 6 conditions sequentially (Short-circuit on first failure)
    async executePipeline() {
        this.cycleCount++;
        const currentCycle = this.cycleCount;
        const inputs = this.gatherInputs();
        const banner = document.getElementById("finalOutcome");

        this.resetGates();
        banner.className = "result-banner";
        banner.textContent = `Cycle #${currentCycle}: Evaluating 6 algorithmic gates...`;

        for (const condition of this.conditions) {
            const gateEl = document.getElementById(`gate-${condition.id}`);
            gateEl.classList.add("checking");
            gateEl.querySelector(".status").textContent = "CHECKING...";

            await this.sleep(220); // Visual step delay

            const passed = condition.evaluate(inputs);

            if (passed) {
                gateEl.classList.remove("checking");
                gateEl.classList.add("passed");
                gateEl.querySelector(".status").textContent = "PASSED";
            } else {
                // Halt execution immediately if any condition fails
                gateEl.classList.remove("checking");
                gateEl.classList.add("failed");
                gateEl.querySelector(".status").textContent = "FAILED";

                const msg = `Cycle #${currentCycle} ABORTED at Gate ${condition.id} (${condition.name}): ${condition.failReason}`;
                banner.className = "result-banner error";
                banner.textContent = msg;
                this.appendLog(msg, false);
                return false;
            }
        }

        // Step 3: Trigger Final Automated Action only when ALL 6 pass
        this.triggerFinalAction(currentCycle, inputs);
        return true;
    }

    triggerFinalAction(cycleId, inputs) {
        const banner = document.getElementById("finalOutcome");
        const compositeScore = ((inputs.integrityScore + (100 - inputs.riskScore)) / 2).toFixed(1);
        const successMsg = `Cycle #${cycleId} SUCCESS: All 6 conditions satisfied! Automated Action Executed (Efficiency Index: ${compositeScore}%).`;

        banner.className = "result-banner success";
        banner.textContent = successMsg;
        this.appendLog(successMsg, true);
    }

    appendLog(message, isSuccess) {
        const logList = document.getElementById("logList");
        const li = document.createElement("li");
        const timestamp = new Date().toLocaleTimeString();
        li.textContent = `[${timestamp}] ${message}`;
        li.className = isSuccess ? "log-pass" : "log-fail";
        logList.prepend(li);
    }

    randomizeInputs() {
        document.getElementById("c1_auth").value = Math.random() > 0.15 ? "true" : "false";
        document.getElementById("c2_integrity").value = Math.floor(Math.random() * 35) + 70; // 70-104
        document.getElementById("c3_threshold").value = Math.floor(Math.random() * 90) + 10; // 10-99
        document.getElementById("c4_risk").value = Math.floor(Math.random() * 45); // 0-44
        document.getElementById("c5_quota").value = Math.floor(Math.random() * 60) + 35; // 35-94
        document.getElementById("c6_approval").value = Math.random() > 0.15 ? "true" : "false";
    }
}

// Initialize System & Bind UI Events
const autoSystem = new AutoSystemEngine();

document.getElementById("runOnceBtn").addEventListener("click", () => {
    autoSystem.executePipeline();
});

document.getElementById("randomizeBtn").addEventListener("click", () => {
    autoSystem.randomizeInputs();
});

document.getElementById("clearLogsBtn").addEventListener("click", () => {
    document.getElementById("logList").innerHTML = "";
});

const toggleAutoBtn = document.getElementById("toggleAutoBtn");
toggleAutoBtn.addEventListener("click", () => {
    if (autoSystem.autoInterval) {
        clearInterval(autoSystem.autoInterval);
        autoSystem.autoInterval = null;
        toggleAutoBtn.textContent = "Start Auto-Loop (Every 3s)";
        toggleAutoBtn.classList.remove("active");
    } else {
        autoSystem.executePipeline();
        autoSystem.autoInterval = setInterval(() => {
            autoSystem.executePipeline();
        }, 3000);
        toggleAutoBtn.textContent = "Stop Auto-Loop";
        toggleAutoBtn.classList.add("active");
    }
});
