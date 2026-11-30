# Course Overview: Strategic Diagnosis & Methodological Foundations (Class 1)
**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Course Level:** Executive Master & MBA  
**Academic Term:** Semester 2026–27 Term 1  
**Motto:** *"Make better decisions when other decision-makers are thinking too."*

---

## 1. Executive Summary & Core Philosophy

Class 1 establishes the guiding mental model and strategic diagnosis framework applied across the entire 12-class executive curriculum (**Classes 1–4 Map the Game**, **Classes 5–7 Shape Behavior**, **Classes 8–11 Design Deals & Information**, and **Class 12 Course Conclusion & Executive Synthesis**):

- **Think Strategically, Not in Isolation:** Traditional financial models (standalone NPV, static SWOT, fixed-share budgets) treat competitors as passive background scenery. In strategic markets, your decision changes rivals' incentives, and their rational response changes your optimal decision.
- **What Game Theory Is:** A disciplined analytical framework for reasoning when business outcomes depend on interacting decisions. It allows executives to anticipate rival best responses, detect self-enforcing equilibria and destructive traps, and reshape rules, commitments, and contracts to improve outcomes.
- **What Game Theory Is NOT:**
  - It is *not* a bag of manipulative tricks to "crush" rivals regardless of P&L economics.
  - It is *not* a guarantee that a single winning move always exists (many games have multiple equilibria or require randomization).
  - It is *not* abstract mathematics detached from real margins, capacity constraints, and contract terms.

---

## 2. The 5-Step Strategic Diagnosis Framework

Every business dilemma across Classes 1–12 follows one standardized diagnostic discipline before any equation is written:

```
1. Decision       --> Who must decide what? (Define the actionable corporate choice)
2. Game           --> Who are the players, and what feasible actions does each control?
3. Structure      --> What are the timing (simultaneous vs. sequential), horizon, information, and payoffs?
4. Analysis       --> What best responses, dominance patterns, or equilibria does the model predict?
5. Recommendation --> What should the executive do, and what single assumption reversal flips the answer?
```

> **Modelling Discipline Principle:**  
> *Select the model only after diagnosing the strategic problem. A mathematically flawless solution to the wrong game produces expensive boardroom mistakes.*

---

## 3. Worked 5-Step Diagnosis Walkthrough: Static NPV vs. Game Tree

Consider a regional specialty coffee chain deciding whether to launch a permanent 20% price cut against an equally matched rival.

- **Static Financial Forecast (No Strategic Response):** Finance estimates that cutting price while the rival holds price steals 18% market share and generates **+$4M incremental NPV** versus status quo (**$0M**). On a standalone DCF spreadsheet, "Cut Price" looks like an automatic approval.
- **Step 1 (Decision):** Should your chain launch a permanent 20% price cut or maintain current pricing?
- **Step 2 (Game):** Two players (Your Chain, Rival Chain); actions = `{Cut Price, Hold Price}`.
- **Step 3 (Structure):** **Sequential** — your new menu boards and app prices are publicly observable within hours, giving the rival a clear response node. Terminal incremental NPVs (Your Chain, Rival):
  - You Hold $\implies (\$0\text{M}, \$0\text{M})$.
  - You Cut $\to$ Rival Holds $\implies (+\$4\text{M}, -\$6\text{M})$.
  - You Cut $\to$ Rival Matches $\implies (-\$3\text{M}, -\$2\text{M})$.
- **Step 4 (Analysis — Backward Induction & Break-Even Belief):**
  1. At the rival's response node, the rival compares **Match** ($-\$2\text{M}$) against **Hold** ($-\$6\text{M}$). Because $-2 > -6$, matching is strictly optimal for the rival.
  2. Folding backward, cutting price yields $-\$3\text{M} < \$0\text{M}$ (Hold).
  3. **Break-Even Passivity Audit:** Let $p = \Pr(\text{Rival Holds})$. Cutting price breaks even against status quo only if:
     $$4p + (-3)(1 - p) \ge 0 \implies 7p - 3 \ge 0 \implies p^* = \frac{3}{7} \approx 42.9\%$$
     Unless you can point to a binding constraint (capacity ceiling, brand covenant, or franchise veto) that keeps the rival passive at least $42.9\%$ of the time, the standalone +$4M DCF projection is an illusion.
- **Step 5 (Recommendation & Reversal Condition):** **Hold list price** and compete via loyalty personalization rather than permanent price cuts. *Reversal condition:* Re-evaluate cutting only if the rival faces an observable cost floor or capacity cap that makes matching yield less than $-\$6\text{M}$.

---

## 4. Representation Checklist: Payoff Matrix vs. Game Tree

| Diagnostic Dimension | Payoff Matrix (Normal / Strategic Form) | Game Tree (Extensive Form) |
| :--- | :--- | :--- |
| **Defining Rule** | Players act **without observing** rivals' current moves | Later movers **observe** earlier actions before deciding |
| **Clock-Time Trap** | Moves can occur days apart and still be *simultaneous* if choices stay secret | Moves separated by seconds are *sequential* if the first move is visible |
| **Core Visual** | Rows (Player 1), Columns (Player 2), Cell pairs $(u_1, u_2)$ | Decision nodes, action branches, terminal payoff vectors |
| **Primary Solution Tool** | Best responses, Dominance, IESDS, Nash & Mixed Equilibria | Backward induction, Subgame Perfection, Credibility checks |
| **Real-World Examples** | Sealed-bid procurement, annual upfront ad budgets, simultaneous Black Friday markdowns | Market entry & retaliation, public capacity expansion, M&A tender counter-offers |
| **Formalized In** | **Class 2** (Foundations) & **Class 4** (Simultaneous Competition) | **Class 3** (Sequential Moves) & **Class 6** (Commitment) |

---

## 5. Payoff-Audit Guide: Ordinal Rankings vs. Cardinal Cash Flows

Before plugging numbers into a matrix or tree, audit what level of measurement your model actually requires:

| Analytical Model | Required Payoff Precision | Why It Matters in Executive Practice |
| :--- | :--- | :--- |
| **Strict Dominance, Pure Nash, IESDS (C2, C4)** | **Ordinal** (strict ordering $12 > 8 > 4 > 2$) | Changing payoffs from $(12, 8, 4, 2)$ to $(100, 50, 10, 1)$ does **not** alter pure best responses. |
| **Backward Induction in Pure Trees (C3)** | **Ordinal** (at each decision node) | Only the relative preference between branches at each node determines the folded-back path. |
| **Mixed Strategies & Indifference (C5)** | **Cardinal** (exact dollar / profit gaps) | Doubling one cell changes equilibrium mixing probabilities $p^*, q^*$ via expected payoffs $E[u]$. |
| **Strategic Commitment Net Value (C6)** | **Cardinal** (net of commitment cost $K$) | You must compare $\pi_{\text{Deter}} - K$ directly against $\pi_{\text{Accom}}$ in common currency units. |
| **Repeated Games & Bargaining (C7, C10)** | **Cardinal** (exact $T, R, P$ and surplus $F$) | Discount thresholds $\delta^* = \frac{T-R}{T-P}$ and Rubinstein splits depend on exact ratio magnitudes. |
| **Auctions & Signalling IC Bounds (C8, C9, C11)** | **Cardinal** (valuations $v_i$, premiums $\Delta P$, costs $c_H, c_L$) | Bid shading, Myerson reserves, and separating bounds $c_H \le \Delta P \le c_L$ require exact dollar figures. |

---

## 6. Six Common Modeling Pitfalls & Diagnostic Fixes

| Pitfall | Symptom in Boardroom Memos | Diagnostic Fix |
| :--- | :--- | :--- |
| **1. Static Rival Fallacy** | Using standalone DCF assuming rivals keep prices/budgets fixed | Explicitly add a rival response node or column before computing NPV |
| **2. Clock-Time Confusion** | Labeling sealed tenders "sequential" because bids arrive on different days | Classify by **information observation**, never by wall-clock timestamps |
| **3. Missing Key Players** | Modeling only two competitors while ignoring regulators or channel partners | Include every actor whose reaction materially shifts terminal cash flows |
| **4. Confusing Words with Payoffs** | Taking a rival's press-release threat at face value | Test whether carrying out the threat is rational *at the future decision node* |
| **5. Unverified Payoff Rankings** | Labeling every rivalry a "Prisoner's Dilemma" without checking margins | Prove $T > R > P > S$ empirically from unit economics and switching costs |
| **6. Stopping at the Equilibrium** | Accepting a bad equilibrium as fate | Ask which rule, horizon, or commitment lever transforms the game |

---

## 7. Complete 12-Class Curriculum Roadmap & Assessment Standards

- **Phase I — Map the Game (Classes 1–4):** Strategic diagnosis (C1), dominant strategies & Prisoner's Dilemma (C2), sequential trees & backward induction (C3), simultaneous Nash equilibrium, IESDS, Cournot & Bertrand oligopoly (C4).
- **Phase II — Shape Behavior (Classes 5–7):** Mixed strategies & cross-player indifference (C5), credible commitment devices & sunk costs (C6), repeated games, Grim Trigger thresholds $\delta^*$ & noisy-market forgiveness (C7).
- **Phase III — Design Deals & Information (Classes 8–11):** Auction formats, bid shading & Winner's Curse (C8), Myerson reserves, anti-collusion, GSP ads & SMRA bundles (C9), Nash & Rubinstein bargaining, BATNA & multi-issue packages (C10), adverse selection, moral hazard, signalling & screening (C11).
- **Executive Capstone (Class 12):** Five-Gate Master Diagnostic Checklist, 12-class assumption-reversal audit, PARTS game redesign, and multi-stage boardroom synthesis.

### Grading & Academic Integrity
- **Continuous Assessment (40%):** Weekly in-class cases, strategic mapping, simulations, negotiations, and discussions.
- **Team Project (20%):** Strategic interaction analysis of a recent business news event.
- **Final Examination (40%):** Open-book, case-based examination testing diagnosis, algebra, and boundary conditions.
- **AI Policy (Approach 1):** AI tools may not be used in graded learning activities or assessments. All submitted analysis must reflect independent student reasoning.

---

## 8. Five-Item Foundations Self-Check

1. **Q:** Firm A submits its sealed tender on Monday; Firm B submits its sealed tender on Friday without seeing Firm A's bid. Is this game simultaneous or sequential?  
   **A:** **Simultaneous** — timing is defined by *information observation*, not clock timestamps.
2. **Q:** When does a standalone DCF forecast agree with a game-theoretic recommendation?  
   **A:** Only when rivals are non-strategic price takers (perfect competition) or their optimal response is unchanged across all of your strategic choices.
3. **Q:** You multiply all payoffs in a 2×2 matrix by 10 and add 50. Does the pure-strategy Nash equilibrium change? Does a mixed-strategy Nash equilibrium change?  
   **A:** **Neither changes** — positive affine transformations ($a \cdot u + b$, $a > 0$) preserve both ordinal rankings and expected-utility indifference ratios.
4. **Q:** In Step 5 of the 5-Step Framework, why must every recommendation include a boundary condition?  
   **A:** Because strategic recommendations are conditional on payoff assumptions; naming the exact parameter flip tells leadership *when to pivot* if market data shifts.
5. **Q:** A CEO states, "Our rival has a $10B balance sheet, so their threat to start a price war must be credible." What diagnostic check is missing?  
   **A:** **Subgame incentive check** — balance-sheet size determines *ability* to fight, not *profitability* of fighting at the post-entry node. Test whether $u_{\text{Fight}} > u_{\text{Accom}}$.
