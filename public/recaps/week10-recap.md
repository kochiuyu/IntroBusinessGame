# Week 10: Asymmetric Information — Adverse Selection, Moral Hazard, Signalling, and Screening

**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Instructor:** Prof. Chiu Yu Ko, CUHK Business School  
**Deck Size:** 28 Slides (20 Main Slides + 8 Supplementary Slides)

---

## 1. Executive Summary & Transition from Week 9 to Week 10

In **Week 9 (Bargaining & Negotiation)**, counterparties knew the structure of the surplus, their outside options, and patience levels, and focused on dividing value via offers and packages. 

In **Week 10 (Asymmetric Information)**, we uncover a deeper friction that precedes value division: **what if one side knows something relevant that the other side cannot observe?**
- **Ex-Ante Hidden Information (Adverse Selection):** One side knows product quality, borrower credit risk, or worker ability *before* signing a contract.
- **Ex-Post Hidden Action (Moral Hazard):** One side's effort, care, or risk-taking cannot be monitored *after* the agreement is executed.

> **Core Maxim:** *"Before dividing value, ask whether the parties even know the same relevant facts."*

---

## 2. Opening Decision: The Unknown Used Device Market

Consider a marketplace for used smartphones where buyers cannot inspect internal quality before purchase:
- **50%** of devices are **High Quality**, worth **HK\$10,000** to buyers.
- **50%** of devices are **Low Quality** ("lemons"), worth **HK\$2,000** to buyers.

### The Initial Expected Value Calculation
Before anyone exits, a buyer's expected valuation is:
$$\mathbb{E}[V] = 0.50 \times \text{HK\$10,000} + 0.50 \times \text{HK\$2,000} = \text{HK\$6,000}$$

### Why Treating the 50–50 Pool as Fixed Fails!
Suppose high-quality owners require more than **HK\$6,000** (say, HK\$7,500) to part with their well-maintained phones:
1. When buyers offer **HK\$6,000**, high-quality sellers **refuse to sell and exit** the market.
2. Only low-quality sellers remain willing to accept HK\$6,000.
3. Rational buyers anticipate this exit, realize the remaining pool is strictly low quality, and revise their willingness to pay down to **HK\$2,000**!

**Continuous Lemons Unraveling (Supplementary Slide 22):** If quality $q$ is uniformly distributed on $[0, 100]$, the initial average is $50$. Offering $50$ drives out sellers with $q > 50$, shrinking the pool to $[0, 50]$ (average $25$). Repeating this logic collapses the market toward the lowest qualities!

> **Teaching Point:** *Price affects participation, and participation changes the expected quality underlying the next price.*

---

## 3. Adverse Selection vs. Moral Hazard

Always diagnose the **timing** of the information problem first:

| Dimension | Adverse Selection | Moral Hazard |
| :--- | :--- | :--- |
| **Hidden Problem** | Hidden **type** or **quality** | Hidden **action** or **effort** |
| **Timing** | **Before** the agreement (*ex-ante*) | **After** the agreement (*ex-post*) |
| **Classic Example** | Risky borrowers disproportionately apply for generous unsecured loans | Borrower takes reckless risks *after* receiving the bank's funds |
| **Typical Remedy** | **Signal**, **Screen**, **Certify** | **Monitor inputs**, **Reward output**, **Share risk** |

---

## 4. Moral Hazard Remedies: Monitor Inputs or Reward Outputs?

When an employer or principal wants an agent to exert unobservable effort after contracting, there are two fundamental designs:

1. **Monitor Inputs:** Track attendance, deploy monitoring software, or conduct direct operational audits.
   - *Pros:* Generates direct verification without exposing workers to random luck.
   - *Cons:* Direct monitoring and auditing can be financially and culturally expensive.
2. **Reward Outputs:** Tie pay to sales commissions, performance bonuses, or customer complaint metrics.
   - *Pros:* Lower direct supervision cost; aligns pay with realized performance.
   - *Cons:* Output is noisy (exposing risk-averse agents to external shocks) and incentivizes **metric gaming** or **neglect of unmeasured tasks**.

---

## 5. Signalling vs. Screening (and Pooling vs. Separating)

### Signalling (Informed Side Moves First)
An informed party chooses an observable, costly action to credibly shift the uninformed party's beliefs:
- **Examples:** Manufacturer warranties, collateral/retained founder equity, audited financials, independent certifications, academic credentials.
- **Separating Incentive Conditions (Credibility Test):**
  A signal $s$ successfully separates High types ($H$) from Low types ($L$) over no-signal ($n$) if and only if:
  $$U_H(s) \ge U_H(n) \quad \text{AND} \quad U_L(n) \ge U_L(s)$$
  The signal must be attractive for the genuine strong type to adopt, yet **prohibitively costly for the weak type to imitate**.

### Screening (Uninformed Side Moves First)
The uninformed party designs tests, requirements, or **contract menus** so that hidden types reveal themselves via self-selection:
- **Illustrative Loan Menu:**
  - **Contract A:** Lower interest rate, higher collateral (targeted at *Safe* borrowers).
  - **Contract B:** Higher interest rate, lower collateral (targeted at *Risky* borrowers).
  - Self-selection succeeds iff $U_{\text{safe}}(A) \ge U_{\text{safe}}(B)$ and $U_{\text{risky}}(B) \ge U_{\text{risky}}(A)$.
  - *Wealth Confounder:* High collateral requirements can unintentionally exclude creditworthy borrowers who happen to be asset-poor!

### Pooling vs. Separating Outcomes
- **Pooling Outcome:** Both good and bad types choose the same observable action $\implies$ action reveals zero information.
- **Separating Outcome:** Good and bad types choose distinct actions $\implies$ uninformed side accurately distinguishes types.

---

## 6. Unintended Consequences: Solving One Problem Can Create Another

Information remedies alter behavior both *before* and *after* contracting:

| Mechanism | Information Problem It Helps | Unintended New Problem to Check |
| :--- | :--- | :--- |
| **Generous Warranty** | Hidden product quality (*Adverse Selection*) | Buyer carelessness & return claim abuse (*Moral Hazard*) |
| **High Collateral** | Borrower screening & lender protection | Excludes good but asset-poor borrowers |
| **Output-Based Pay** | Hidden worker effort (*Moral Hazard*) | Metric gaming & neglect of unmeasured quality tasks |
| **Tough KPI Menu** | Self-selection of high performers | Excessive risk-taking or exit of risk-averse talent |

---

## 7. Supporting Institutions: Reviews, Certification, Audit & Reputation

Markets deploy institutional mechanisms to bridge trust gaps:
- **Customer Reviews:** Reveal historical experience to future buyers.
- **Certification:** Independent third-party proof of quality or safety standards.
- **Auditing:** Verifies financial or operational reports submitted by insiders.
- **Reputation:** Leverages repeat interaction so historical performance sustains future price premiums.
*Crucial Requirement:* Verification only restores trust when the reviewer, certifier, or auditor is itself credible and free from conflicts of interest.

---

## 8. The 6-Step Practical Information-Problem Canvas

1. **Who knows what?** Identify the exact informational asymmetry.
2. **Before or after agreement?** Classify as *Adverse Selection* (hidden type) or *Moral Hazard* (hidden action).
3. **Behavioral prediction:** How does it alter price, participation, effort, or risk?
4. **Design mechanism:** Choose Signalling, Screening, Monitoring, or Certification.
5. **Credibility check:** Explain why the wrong type cannot imitate the mechanism cheaply.
6. **Unintended consequence:** Identify one new moral-hazard or participation problem created by the remedy.

---

## 9. Case Application: Rebuilding Trust in the HK Phone

* **Scenario:** A smartphone brand has substantially improved internal hardware reliability, yet customers remember past failures and cannot observe today's true build quality prior to purchase.
* **Diagnosis:** *Adverse Selection* caused by unobservable quality and depressed legacy market beliefs.
* **Credible Mechanism:** Offer a comprehensive **2-Year Free Replacement Warranty** backed by escrow or third-party lab certification.
* **Why Imitation Fails:** A low-quality competitor facing a 40% failure rate incurs 8× higher replacement claim liabilities than a genuinely reliable brand with a 5% failure rate, making imitation unprofitable.
* **Unintended Consequence Check:** Generous no-questions-asked replacement creates *buyer moral hazard* (dropping phones carelessly or fraudulent claims), requiring sensible exclusions for physical abuse or modest deductibles.

---

## 10. Five Common Errors to Avoid (Slide 28)

1. **Treating expected quality as fixed after sellers exit:** Always recalculate market beliefs after participation changes.
2. **Calling every expensive action a credible signal:** Verify whether weak types could also imitate profitably.
3. **Treating adverse selection and moral hazard as identical:** Diagnose hidden *type* before contracting vs. hidden *action* afterward.
4. **Assuming monitoring is always superior:** Compare direct monitoring costs against the cost and noise of output measures.
5. **Solving one problem and stopping:** Always audit whether the proposed remedy triggers a new participation or incentive distortion.
