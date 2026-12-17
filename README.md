# 6-Stage Multi-Condition AutoSystem

An interactive, sequential gatekeeper automation project built with HTML, CSS, and JavaScript.

## How It Works
The system uses a **Chain of Responsibility (Sequential Gatekeeper)** algorithm:
1. **Gate 1 (Authentication):** Checks for a valid API/Auth token.
2. **Gate 2 (Data Integrity):** Verifies input quality is `>= 80%`.
3. **Gate 3 (Metric Range):** Ensures the target value stays within `[20, 80]`.
4. **Gate 4 (Risk Algorithm):** Confirms anomaly/risk score is `<= 30`.
5. **Gate 5 (Resource Quota):** Ensures system load is `<= 85%`.
6. **Gate 6 (Policy Compliance):** Validates final compliance rules.

If **all 6 conditions** are satisfied, the final automated action triggers. If any gate fails, the pipeline halts immediately and logs the exact failure point.

## How to Run
1. Open `index.html` in any modern web browser.
2. Click **Run Single Cycle** to test the current input values, or **Start Auto-Loop** to watch it run continuously every 3 seconds.
