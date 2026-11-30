# Game Theory for Business Strategy — Complete 12-Class Course Compendium (Classes 1–12)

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

---

# Class 2: The Nature of Strategic Interaction
**Subtitle:** Strategic Games, Dominant Strategies, and the Prisoner's Dilemma  
**Guiding Idea:** *When your best decision depends on what someone else decides.*

---

## Learning Outcomes

By the end of Class 2, you should be able to:
1. Define a strategic game using **players**, **strategies**, and **payoffs**.
2. Read and construct a two-player **payoff matrix**.
3. Identify each player's **best responses**.
4. Identify whether a player has a **dominant strategy**.
5. Explain the **Prisoner's Dilemma** and defend its payoff assumptions.

---

## 1. Diagnose the Pricing Game

Two competing firms choose prices simultaneously—neither observes the other's current choice before deciding.

- **Players:** two competing firms (You as Row player; Rival as Column player).
- **Strategies:** **Maintain** price or **Cut** price.
- **Payoffs:** profits (or ordinal rankings) from each outcome.
- **Structure:** one-shot and simultaneous.

> **Key Distinction:** *Simultaneous does not mean the same clock time.* It means neither firm observes the other's current choice before deciding.

### Reading the Payoff Matrix

| You (Row) \\ Rival (Col) | Rival: Maintain | Rival: Cut |
| :--- | :---: | :---: |
| **You: Maintain** | $(8, 8)$ | $(2, 12)$ |
| **You: Cut** | $(12, 2)$ | $(4, 4)$ |

- First payoff = **Row player (You)**; second payoff = **Column player (Rival)**.
- Always compare **one player's payoffs at a time**.

---

## 2. Solve the Game: Best Responses & Dominant Strategies

### Best Response (Hold the Rival's Choice Fixed)
A player's **best response** is the action giving the highest payoff for a particular action chosen by the rival.
- If the rival **maintains**: Maintain gives $8$, Cut gives $12$ $\implies$ Best response: **Cut** ($12 > 8$).
- If the rival **cuts**: Maintain gives $2$, Cut gives $4$ $\implies$ Best response: **Cut** ($4 > 2$).

### Strictly Dominant Strategy
A strategy is **strictly dominant** if it gives a higher payoff than every alternative, whatever the other player chooses. Because **Cut** is your best response against every rival action, you can solve your choice without guessing what the rival will do. (In other games, a player may have no dominant strategy.)

### The Prisoner's Dilemma
By symmetry, **Cut** is also strictly dominant for the rival, so both firms cut and end at $(4, 4)$. Yet both would earn more under mutual price maintenance $(8, 8)$.

> **The Strategic Dilemma:** Individually rational choices need not produce the best collective outcome.

### Solving the Model vs. Checking the Model
- **Solve the Model:** What follows if the stated strategies and payoffs are correct?
- **Check the Model:** Are the strategies and payoff rankings credible in the actual business setting? What evidence or changed assumption could reverse the conclusion?
- *A correct solution can still produce poor advice if the assumptions are wrong.*

---

## 3. Classroom Applications

1. **Food-Delivery Vouchers:** Two delivery platforms simultaneously decide whether to offer a costly weekend voucher. Unilateral vouchers may attract users, while matching vouchers erode margins. Explain the four outcomes in words before numbering them, and test whether the Prisoner's-Dilemma label is justified.
2. **Investment in AI Hardware:** Two competing firms simultaneously decide whether to make a large AI-hardware investment. Compare which business assumption makes this game similar to, or different from, the voucher game.
3. **Optional Extension — Airline Baggage Policy:** Two airlines simultaneously decide whether to charge separately for checked baggage. Symmetric low-cost incentives can generate a Prisoner's-Dilemma-type outcome, whereas asymmetric brand positioning (such as a premium carrier differentiating with free bags) produces different best responses.

> **Managerial Lesson:** Solving a matrix is often easy. Constructing and defending the payoff ranking is the demanding part.

---

## 4. Main Takeaways & Looking Ahead

1. A strategic game identifies players, strategies, and payoffs.
2. A payoff matrix represents the outcomes of interacting choices.
3. A best response is the best action against a particular rival action.
4. A dominant strategy is best against every rival action.
5. Individually rational choices may be collectively poor.
6. Business recommendations depend on defensible payoff assumptions.

**Mantra:** *Model the game. Compare payoffs. Identify dominance. Question the assumptions.*

**Looking Ahead to Class 3:** *What changes when one player moves first and the other observes that action?*

---

## Optional Supplementary Notes (Appendix)

### Strict, Weak, and No Dominance
| Case | Comparison of $A$ with $B$ | Conclusion |
| :--- | :--- | :--- |
| **Strict dominance** | $A$ gives a higher payoff than $B$ against every rival choice. | $A$ is strictly dominant. |
| **Weak dominance** | $A$ is never worse and is better against at least one rival choice. | $A$ is weakly dominant. |
| **No dominance** | $A$ is better against one rival choice, while $B$ is better against another. | Neither dominates. |

*Common Error:* A strategy is not dominant merely because it produces the single highest payoff somewhere in the matrix.

### Where Do the Pricing Payoffs Come From?
The values are illustrative profit indices encoding the ranking $T = 12 > R = 8 > P = 4 > S = 2$:
- **Cut while rival maintains (12):** Benchmark $8$ plus customer-capture gain of $4$.
- **Both maintain (8):** Both preserve price and margin (benchmark).
- **Both cut (4):** Competitive discounting reduces the benchmark by $4$.
- **Maintain while rival cuts (2):** Lost demand reduces the benchmark by $6$.

### What Could Reverse the Pricing Result?
- **Weak customer response to price cuts:** Payoff $12$ may fall below $8$.
- **Capacity limits:** Firm cannot serve captured demand, shrinking the gain from unilateral cutting.
- **Severe margin or brand damage:** Makes both mutual and unilateral cutting far less attractive.
- **Strong differentiation or loyalty:** Cushions the loss from maintaining while a rival cuts (raising payoff $2$).


---

# Course Recap: Sequential Games and Backward Induction

The second class reviewed strategic interdependence, dominant strategies, and the prisoner’s dilemma before introducing **sequential games**, in which players move in a particular order. The main focus was how the timing of decisions affects strategic behavior and how players can anticipate future responses when making current decisions.

### Review of Strategic Interdependence

The class began by revisiting the idea that a player’s best decision depends on what other players are expected to do. Examples such as price competition illustrated how individually rational choices can produce poor outcomes for everyone.

Although cooperation may improve the collective outcome, it can be difficult to sustain when each player has an incentive to act in their own short-term interest. Trust, shared norms, repeated interaction, and changes in incentives may help players avoid these outcomes.

### Simultaneous and Sequential Games

The class distinguished between two types of games:

- **Simultaneous games:** Players choose their actions without observing the current choices of others.
- **Sequential games:** Players move in turn, and later players observe earlier actions before making their decisions.

In a sequential game, the order of moves matters because an earlier action can influence how another player responds. Players must therefore look ahead and anticipate the consequences of each possible action.

Business examples included product launches, market entry, pricing decisions, lending rates, and production decisions. These examples demonstrated that the value of moving first or waiting depends on the structure of the particular game.

### Representing Sequential Games with Game Trees

Sequential games can be represented using a **game tree**. A game tree identifies:

- the players;
- the order in which they move;
- the actions available at each decision point;
- the possible paths generated by those actions; and
- the payoffs at the end of each path.

Each decision point is represented by a node, while the branches represent the available actions. A finite game tree has a clear beginning and ends at terminal nodes, where the players’ payoffs are specified.

Constructing the game tree requires careful judgment about who moves first, what later players observe, and which actions are realistically available. An incorrectly specified sequence of moves can lead to an incorrect strategic prediction.

### Actions and Strategies

The class also distinguished between an **action** and a **strategy**. An action is a particular choice made at one decision point. A strategy is a complete plan describing what a player would do at every decision point at which they might be called upon to act.

When a player moves only once, the distinction between an action and a strategy may not appear important. When a player may move more than once or may need to respond to different earlier actions, however, a complete strategy must specify the player’s intended response in every possible situation.

### Backward Induction

The main analytical technique introduced in the class was **backward induction**. Rather than beginning at the start of the game and simply predicting what might happen next, backward induction begins with the final decision.

The method involves three steps:

1. Identify the last player required to make a decision.
2. Determine which action that player would choose at each possible final decision point.
3. Work backward through the game tree, using these predicted choices to determine what earlier players should do.

By anticipating how later players will respond, an earlier player can select the action that produces the most favorable eventual outcome. Backward induction therefore connects present decisions with their future strategic consequences.

### Market Entry and the Incumbent’s Response

Market entry was used as a central example. A potential entrant first decides whether to enter a market. If entry occurs, the incumbent firm must decide whether to **fight** the entrant or **accommodate** its entry.

The entrant should not base its decision only on the incumbent’s stated threat to fight. Instead, it should examine the incumbent’s payoffs after entry has already occurred. If accommodating entry would be more profitable than fighting, a rational incumbent would accommodate at that stage.

The entrant can anticipate this response through backward induction. If entry followed by accommodation gives the entrant a favorable payoff, it may choose to enter despite the incumbent’s threat.

This example shows that strategic decisions should be based on what another player will have an incentive to do when the relevant decision point is reached, rather than simply on what that player currently claims it will do.

### Credible and Non-Credible Threats

The market-entry example introduced the importance of **credibility**. A threat can influence another player’s behavior only if carrying it out would be rational when the time comes.

An incumbent may announce that it will respond aggressively to any entrant. However, if fighting is costly and accommodation becomes more profitable after entry, the threat may not be credible. A rational entrant should therefore distinguish between the incumbent’s words and its actual future incentives.

A threat becomes more credible when the player has made a commitment that changes those incentives or makes retreat difficult. Investments in excess capacity, contractual obligations, established policies, and reputational concerns may make a threatened response more believable.

### First-Mover and Second-Mover Advantages

The class examined whether moving first creates a strategic advantage. A first mover may shape the game by making an early commitment, securing customers or resources, or limiting the choices of later players.

However, moving first is not always better. A later mover may observe the first mover’s action, learn from its experience, and adjust accordingly. Waiting may allow a firm to avoid early mistakes, improve its product, or respond more effectively to market conditions.

Whether there is a **first-mover advantage** or **second-mover advantage** therefore depends on the specific payoffs, information, and available responses in the game.

### Technology Launch Timing

The timing of a technology launch provided an application of sequential-game analysis. A firm may choose to launch early or wait until competitors reveal their products and the market provides more information.

Launching early may allow a firm to:

- establish a market position;
- attract users before competitors;
- build a reputation as an innovator; and
- influence subsequent industry development.

Waiting may allow a firm to:

- observe the performance of an early entrant;
- learn from its successes and failures;
- improve the technology before launching; and
- avoid some of the uncertainty and cost of pioneering a new market.

The appropriate choice depends on how competitors are expected to respond and how the benefits of early entry compare with the informational advantages of waiting.

### Platform Entry and Regulatory Responses

The class also applied game-tree analysis to decisions involving platforms and regulators. A platform might choose among entry methods such as organic expansion, acquisition, or partnership, after which a regulator may approve, restrict, or challenge the chosen approach.

To analyze such a situation, the model must clearly identify:

- the platform and regulator as players;
- the sequence of their decisions;
- the entry methods available to the platform;
- the possible regulatory responses; and
- the payoffs associated with each final outcome.

The platform should anticipate how the regulator is likely to respond to each entry method. This expected regulatory response then influences the platform’s initial choice.

### Practical Role of Economic Models

The class emphasized that game trees are simplified representations of business situations. Their purpose is not to reproduce every detail of reality, but to isolate the most important strategic relationships.

A useful model should identify the relevant players, actions, timing, information, and payoffs clearly enough to explain the logic behind a decision. Assumptions and payoff assignments should be justified because different assumptions may generate different predicted outcomes.

## Overall Academic Takeaway

The central lesson of the second class was that **timing changes strategic incentives**. In a sequential game, a player should anticipate how later players will respond before selecting an initial action.

Backward induction provides a systematic method for doing this. It begins with the final decisions, determines what rational players would do at those points, and then works backward to identify the optimal earlier choices.

The analysis also demonstrated that threats are strategically relevant only when they are credible and that moving first is not automatically advantageous. The value of moving early, waiting, committing, fighting, or accommodating depends on the structure and payoffs of the particular game.


---

# Course Recap: Games with Simultaneous Moves and Nash Equilibrium

The third class in **Strategic Thinking (Game Theory for Business Strategy)** advanced from sequential interactions to **simultaneous-move games**, in which decision-makers must choose their actions without observing the current decisions of their competitors. The session established the formal mathematics of best responses, iterated elimination of strictly dominated strategies (IESDS), the concept of strategic stability through **Nash Equilibrium**, the four archetypal 2x2 games, and the foundational oligopoly models of Cournot (quantity) and Bertrand (price) competition.

---

### 1. The Nature of Simultaneous Moves

In strategic business decision-making, "simultaneous" does not necessarily mean that actions are taken at the exact same second on a clock. Rather, it means that **neither decision-maker can observe the other's choice before making their own commitment**. 

Real-world business environments characterized by simultaneous interaction include:
- **Procurement and Government Tenders:** Sealed-bid auctions for infrastructure contracts or spectrum rights.
- **Retail Holiday Promotions:** E-commerce platforms finalizing their Black Friday discounts without knowing competitors' exact flash-sale markdown tiers.
- **Semiconductor Foundry Allocations:** Semiconductor giants committing annual wafer fab allocations across leading-edge nodes without observing rival fab roadmaps.
- **Platform Hardware Launch Pricing:** Sony and Microsoft setting launch prices for new console generations (PS5 vs. Xbox Series X).

Because decision-makers cannot observe rival actions in real time, they cannot simply react. Instead, each firm must formulate a rational belief (conjecture) about what rivals are likely to do, and optimize against those expectations.

---

### 2. The Normal Form (Payoff Matrix) Representation

A simultaneous-move game is formally characterized by three foundational elements:
1. **Players ($N$):** The set of strategic decision-makers (e.g., Airbus and Boeing).
2. **Strategy Spaces ($S_i$):** The complete set of actions available to each player $i$.
3. **Payoff Functions ($u_i$):** The valuation, profit, or market share that player $i$ receives from every possible combination of chosen strategies.

In a two-player game, this is represented by a **Payoff Matrix (Bimatrix)**, where row choices represent Player 1's strategies, column choices represent Player 2's strategies, and each cell contains the payoff pair $(u_1, u_2)$. By convention, the first number belongs to the Row player, and the second belongs to the Column player.

---

### 3. Best Responses and Dominance

The core analytical building block of simultaneous-move games is the **Best Response Function**, denoted $BR_i(s_{-i})$.

- **Definition of Best Response:** An action $s_i^*$ is player $i$'s best response to rival strategy $s_{-i}$ if and only if:
 $$u_i(s_i^*, s_{-i}) \ge u_i(s_i, s_{-i}) \quad \forall s_i \in S_i$$
- **Strictly Dominant Strategy:** An action that is a best response to *every* possible strategy the rival might play. If an executive possesses a strictly dominant strategy, they should play it regardless of rival intentions.
- **Strictly Dominated Strategy:** An action for which another strategy always delivers a strictly higher payoff, regardless of what competitors choose.

#### The Law of Rationality:
> **Rational executives never play strictly dominated strategies.**

---

### 4. Iterated Elimination of Strictly Dominated Strategies (IESDS)

When games feature multiple complex options, decision-makers can simplify the strategic landscape using **Iterated Elimination of Strictly Dominated Strategies (IESDS)**:
1. Identify and eliminate any action that is strictly dominated for either player.
2. In the resulting smaller game, re-evaluate remaining actions. Previously viable options may now be strictly dominated because the pruned rival actions are no longer credible threats.
3. Repeat the process until no strictly dominated actions remain.

**Key Mathematical Theorem:** IESDS never eliminates any Nash Equilibrium. If IESDS reduces the game to a single outcome, the game is **Dominance Solvable**, and the outcome is the unique, predictable Nash equilibrium.

---

### 5. Nash Equilibrium: Strategic Stability

Named after Nobel laureate John Forbes Nash Jr. (1950), a **Nash Equilibrium** is a strategy profile $(s_1^*, s_2^*, \dots, s_n^*)$ in which every player's strategy is simultaneously a best response to the strategies chosen by everyone else:
$$u_i(s_i^*, s_{-i}^*) \ge u_i(s_i, s_{-i}^*) \quad \forall i, \; \forall s_i \in S_i$$

#### Strategic Characteristics of Nash Equilibrium:
- **No Unilateral Regret:** Given what competitors have done, no firm has an individual incentive to alter its choice.
- **Self-Enforcing:** An equilibrium does not require external legal enforcement; each player's self-interest naturally sustains the outcome.
- **Stability $\ne$ Optimality:** Crucially, a Nash equilibrium guarantees stability, but NOT collective efficiency. In the Prisoner's Dilemma, rational equilibrium produces mutual destruction.

---

### 6. The Four Archetypal 2x2 Simultaneous Games

Executives must instantly recognize four archetypal market structures:

| Game Archetype | Strategic Structure | Corporate Reality | Resolution Mechanism |
| :--- | :--- | :--- | :--- |
| **1. The Prisoner's Dilemma** | Strictly dominant defection; unique Pareto-inferior Nash Eq | Price wars, coupon battles, ad spending arms race | Binding contracts, long-term repeated interaction, structural differentiation |
| **2. Coordination Game** | Multiple pure Nash Eq along diagonal; miscoordination is disastrous | Standard wars (NACS vs. CCS, Blu-ray vs. HD-DVD) | Focal points (Schelling points), industry consortia, early commitment |
| **3. Hawk-Dove / Chicken** | Two asymmetric Nash Eq; mutual aggression leads to mutual ruin | Aggressive price wars, capacity flooding, labor strikes | Credible commitment to stand firm, burning bridges, preemption |
| **4. Matching Pennies** | Zero-sum; cyclic best responses; NO pure strategy Nash Eq | Cybersecurity auditing, tax compliance, soccer penalty kicks | Mixed strategies (Class 5): deliberate randomization to maintain unpredictability |

---

### 7. Oligopolistic Competition: Cournot vs. Bertrand

In oligopoly markets, the dimension of simultaneous competition fundamentally determines profit margins and industry structure:

#### Cournot Competition (Quantity / Capacity):
- Firms choose production volumes or capacities $q_1, q_2$ simultaneously.
- Market price adjusts to clear total industry supply $P(Q) = a - b(q_1 + q_2)$.
- Quantities are **strategic substitutes**: when a competitor expands output, your optimal response is to contract.
- Equilibrium price settles strictly between Monopoly and Perfect Competition:
 $$P_{\text{monopoly}} > P_{\text{cournot}} > P_{\text{competitive}} = MC$$
- **Real-World Domain:** Capital-intensive industries with irreversible capacity build-ups (commercial aircraft assembly, semiconductor foundries, petrochemicals).

#### Bertrand Competition (Price):
- Firms choose prices $p_1, p_2$ simultaneously for homogeneous goods.
- Consumers purchase exclusively from the lowest-priced supplier.
- Any firm priced above rival gets 0 demand; undercutting by $0.01 captures 100% of the market.
- **The Bertrand Paradox:** With only two firms, price collapses to marginal cost:
 $$p_1^* = p_2^* = MC, \quad \Pi_1 = \Pi_2 = 0$$
- **Escaping the Bertrand Trap:** High-margin executives escape cutthroat price competition via product differentiation, brand moats, switching costs, capacity caps, or repeated tacit cooperation.

---

### 8. Executive Decision-Making Checklist

Before committing resources in simultaneous competitive markets:
1. **Never play dominated moves:** Audit every project; discard strategies that lose under all rival scenarios.
2. **Anticipate competitor rationality:** Do not rely on competitor incompetence; model their best responses rigorously.
3. **Seek self-enforcing stability:** Partnerships that conflict with private incentives will unravel.
4. **Choose your competitive dimension:** Compete on capacity and differentiation rather than unconstrained price.
5. **Transform the game when trapped:** If stuck in an aggressive Prisoner's Dilemma, redesign payoffs through loyalty programs, exclusive channels, or regulatory standards.


---

# Course Recap: Mixed Strategies & Strategic Randomisation

The fourth class in **Strategic Thinking (Game Theory for Business Strategy)**, directly addressed the fundamental strategic dilemma: **what should an executive do when no pure-strategy Nash equilibrium exists?** When deterministic actions create predictable vulnerabilities that competitors can exploit, rational play requires **deliberate strategic randomisation** (Mixed Strategies).

> **Core Maxim:** *"When predictability makes you exploitable, randomisation can be rational."* — Strategic Principle

---

### 1. Opening Intuition: From Rock-Paper-Scissors to Cyclic Instability

In sequential games (Class 3), players look ahead and reason backward. In simultaneous games with pure strategies (Class 4), players identify best responses and seek stable cells. But what happens when best responses form an endless cycle?

#### The Rock-Paper-Scissors Dilemma (Slide 3)
- Rock is beaten by Paper; Paper is beaten by Scissors; Scissors is beaten by Rock.
- Always playing Rock is exploitable; always playing Paper is exploitable; always playing Scissors is exploitable.
- **The Only Stable Behavior:** Play each action with probability $\frac{1}{3}$. When the opponent cannot forecast your action, they cannot profit from targeting a counter-move.
- **Insight:** Randomisation is not careless gambling; it is a calculated commitment that **removes the exploitable pattern**.

---

### 2. The Core Lecture Case: Coffee Chain Promotion Timing (Slides 5–13)

To ground mixed strategies in competitive business strategy, the lecture examined a simultaneous scheduling duel between competing coffee chains:

#### The Situation & Payoff Matrix
A coffee chain chooses whether to run its weekly promotion on **Monday** or **Wednesday**. Its main rival simultaneously chooses which day to prepare and staff a defensive counter-campaign:

| Coffee Chain \ Rival | Rival: Prepare Mon ($q$) | Rival: Prepare Wed ($1-q$) |
| :--- | :---: | :---: |
| **Promote Monday ($p$)** | $(3, 3)$ | $(6, 0)$ |
| **Promote Wednesday ($1-p$)** | $(5, 1)$ | $(3, 2)$ |

*First payoff: Coffee Chain; Second payoff: Rival.*

#### Economic Logic Behind the Numbers (Slide 6 & 22)
- **Payoff Formula:** $\text{Payoff} = \text{Customer Gross Contribution} - \text{Promotion or Defense Cost}$.
- **Monday Demand Advantage:** Monday baseline consumer foot traffic is substantially higher than Wednesday.
- **Defensive Preparedness:** A prepared defensive campaign blunts the promotion's effectiveness:
 - $\text{Mon–Mon } (3, 3)$: High demand, but the defense limits promotional conversion.
 - $\text{Wed–Wed } (3, 2)$: The defense works, but protects a smaller baseline market opportunity.
- **Wrong-Day Defensive Preparation:** Preparing counter-promotions is fixed and costly:
 - $\text{Mon–Wed } (6, 0)$: Chain captures the large Monday opportunity completely undefended; rival wastes defensive resources.
 - $\text{Wed–Mon } (5, 1)$: Chain gains open traffic on Wednesday, while the rival salvages minimal customers on Monday.

#### Best-Response Cycling (Slide 7)
1. At $[\text{Mon}, \text{Mon}]$, the chain wants to switch to Wednesday to evade defense ($(5, 1)$).
2. At $[\text{Wed}, \text{Mon}]$, the rival wants to shift defense to Wednesday ($(3, 2)$).
3. At $[\text{Wed}, \text{Wed}]$, the chain wants to switch back to Monday to capture peak volume ($(6, 0)$).
4. At $[\text{Mon}, \text{Wed}]$, the rival wants to defend Monday ($(3, 3)$).

> **Conclusion:** No cell has overlapping underlines. **No pure-strategy Nash equilibrium exists.**

---

### 3. The Indifference Principle & Equilibrium Derivation (Slides 9–13)

#### Cardinal Utility & Expected Payoffs
An expected payoff is a probability-weighted average of uncertain outcomes:
$$E(u) = \sum_{j} \Pr(j) \cdot u_j$$

#### The Core Principle (Slide 10)
In a fully mixed equilibrium, every pure strategy played with positive probability must yield the **exact same expected payoff**. If one action yielded even a penny more in expectation, a rational player would select that action with 100% certainty, destroying the mixed equilibrium.

> **The Fundamental Rule:** Your mixing probability is determined by equalising the **OTHER** player's payoffs!
> - Find the chain's probability $p$ by equalising the **rival's** expected payoffs.
> - Find the rival's probability $q$ by equalising the **chain's** expected payoffs.

#### Step 1: Solve Chain's Mix $p$ (Slide 11)
Let $p = \Pr(\text{Promote Monday})$. The chain chooses $p$ to make the **rival indifferent** between its two preparation days:
- $E(\text{Rival Prepare Mon}) = 3p + 1(1-p) = 1 + 2p$
- $E(\text{Rival Prepare Wed}) = 0p + 2(1-p) = 2 - 2p$

Equating the rival's payoffs:
$$1 + 2p = 2 - 2p \implies 4p = 1 \implies \mathbf{p^* = 0.25}$$

$$\text{Chain promotes Monday with } 25\%, \text{ Wednesday with } 75\%.$$

#### Step 2: Solve Rival's Mix $q$ (Slide 12)
Let $q = \Pr(\text{Prepare Monday})$. The rival chooses $q$ to make the **chain indifferent** between its two promotion days:
- $E(\text{Chain Promote Mon}) = 3q + 6(1-q) = 6 - 3q$
- $E(\text{Chain Promote Wed}) = 5q + 3(1-q) = 3 + 2q$

Equating the chain's payoffs:
$$6 - 3q = 3 + 2q \implies 5q = 3 \implies \mathbf{q^* = 0.60}$$

$$\text{Rival prepares Monday with } 60\%, \text{ Wednesday with } 40\%.$$

#### Step 3: Verify Expected Payoffs & Strategic Interpretation (Slide 13)
- **Chain's Equilibrium Payoff:** $E[u_{\text{Chain}}] = 6 - 3(0.60) = 5(0.60) + 3(0.40) = \mathbf{4.2}$
- **Rival's Equilibrium Payoff:** $E[u_{\text{Rival}}] = 1 + 2(0.25) = 2 - 2(0.25) = \mathbf{1.5}$

#### The Counter-Intuitive Managerial Insight
- Monday is the **larger baseline market opportunity**, so the rival defends Monday the majority of the time ($q^* = 60\%$).
- Anticipating this heavy defensive barrier, the rational coffee chain **promotes on Wednesday three times more frequently** ($p^* = 25\%$ Mon, $75\%$ Wed) to harvest unguarded demand!

---

### 4. A Reliable 6-Step Mixed-Strategy Workflow (Slide 14)

The lecture laid out a structured algorithmic workflow for solving any two-by-two game:

```
1. Mark pure best responses ──> Confirm no pure equilibrium exists
2. Define variables in words ──> p = Pr(Row Action 1), q = Pr(Col Action 1)
3. Use Column player's payoffs ─> Solve Row's p* (Equalise Col's choices)
4. Use Row player's payoffs ───> Solve Col's q* (Equalise Row's choices)
5. Check probabilities ────────> Confirm 0 <= p*, q* <= 1 and sum to 1
6. Substitute back ────────────> Verify indifference and calculate E(u)
```

#### Common Traps to Avoid (Slide 25)
1. **Never Assume 50–50:** Equilibrium probabilities depend on payoff differentials, not coin flips.
2. **Never Use Your Own Payoffs to Solve Your Probability:** Row mixes to keep Column indifferent; Column mixes to keep Row indifferent.
3. **Never Mix Over Dominated Actions:** Strictly dominated strategies always receive 0 probability.
4. **Indifference Does Not Mean Paralysis:** Being indifferent makes a player willing to randomize; their randomization sustains the opponent's equilibrium behavior.

---

### 5. Corporate Applications & Managerial Tradeoffs (Slides 15–18)

#### Application 1: Promotion & Product Launch Scheduling
- **Context:** Launching promotions, scheduling flash discounts, allocating digital ad spend, or selecting product reveal windows.
- **Offensive Goal:** Catch competitors off-guard when defenses are dispersed.
- **Defensive Goal:** Anticipate and neutralize offensive customer acquisition.

#### Application 2: Inspection and Deterrence (Slide 16)
- **Structure:** Regulatory Inspector (Audit vs. No Audit) vs. Corporation (Comply vs. Violate).
- **The Deterrence Paradox:** Increasing penalties for non-compliance does not lower the corporate violation rate in equilibrium; it allows the regulator to audit **less frequently** ($q^*$) while preserving identical deterrence!

#### Application 3: BOGO (Buy-One-Get-One) Duel (Slide 19)
- Two rival retail chains choose between Monday and Friday BOGO promotions. When one chain's timing is anticipated, margins collapse; when surprise is achieved, unit volume surges.

#### Managerial Cost-Benefit Framework (Slide 17)

| Strategic Benefits of Randomisation | Potential Costs & Execution Risks |
| :--- | :--- |
| **Reduce rival pre-emption:** Keeps competitors guessing. | **Operational complexity:** Harder for frontline staff to execute unpredictable shifts. |
| **Preserve surprise & deterrence:** Protects margin spikes. | **Customer confusion:** Frustrates buyers who expect consistent pricing. |
| **Test demand elasticity:** Gathers empirical data across times. | **Information leakage:** Internal teams may leak schedules. |
| **Prevent exploitation:** Breaks predictable vulnerability loops. | **Platform/legal constraints:** Fair-trading rules restrict price discrimination. |

---

### 6. Exit Ticket & Synthesis (Slide 20–21)

1. **A mixed strategy is a formal probability distribution** over pure strategies.
2. **Mixing is relevant whenever deterministic behavior is unstable or exploitable.**
3. **Expected payoff is a probability-weighted average** of cardinal outcomes.
4. **Supported strategies must yield equal maximum expected payoffs.**
5. **Your probability is discovered by equalising the OTHER player's payoffs.**
6. **Equilibrium probabilities reflect underlying demand and cost structures, rarely 50–50.**

> **Exit Ticket Challenge:**
> *"Why is your equilibrium probability calculated using the other player's payoffs? Why must the other player be indifferent?"*
> 
> **Answer:** If your opponent strictly preferred one pure strategy over another ($E[u] > E[u']$), they would play that strategy 100% of the time with certainty. Once they become predictable, your own incentives to randomize would collapse. Therefore, you must calibrate your probability $p^*$ so that the opponent has zero incentive to deviate from their randomized posture.


---

# Course Recap: Commitment and Strategic Moves

The fifth class in **Strategic Thinking (Game Theory for Business Strategy)**, addressed one of the most powerful concepts in executive decision-making: **how to change the rules of the game before your rivals move**. While Class 5 focused on managing predictability through mixed strategies (making rivals indifferent to avoid exploitation), Class 6 shifts to **restricting flexibility to force a favorable response from competitors**.

> **Core Maxim:** *"Commitment changes the game; cheap talk describes the game you wish existed."* — Strategic Principle

---

### 1. From Class 5 to Class 6: Two Strategic Philosophies (Slide 2)

| Dimension | Class 5: Mixed Strategies | Class 6: Strategic Commitment |
| :--- | :--- | :--- |
| **Strategic Goal** | Randomise actions; eliminate exploitable patterns | Restrict flexibility; force favorable rival choices |
| **Timing** | Simultaneous decisions | Sequential moves (act *before* the rival) |
| **Incentives** | Make the rival indifferent between alternatives | Change your *own* future incentives so threats/promises are credible |
| **Flexibility** | Preserves optionality across probability distributions | Deliberately destroys or penalises future alternatives |

---

### 2. Opening Dilemma: Can a Threat Deter Entry? (Slides 3, 11–13)

#### The Baseline Entry Game: Why Empty Threats Fail (Slide 11)
Consider a potential market entrant ($E$) deciding whether to **Enter** or **Stay Out** of a lucrative market currently monopolised by an incumbent ($I$). If the entrant enters, the incumbent chooses whether to **Fight** (launch a damaging price or advertising war) or **Accommodate** (share the market as a duopoly).

```
 [ Entrant ]
 / \
 (Enter) (Stay Out)
 / \
 [ Incumbent ] (0, 5) [End]
 / \
(Fight) (Accommodate)
 / \
(-1, -1) (2, 2)
```
*(Payoffs: Entrant, Incumbent)*

1. **Subgame Analysis at the Incumbent's Node:**
 - If entry occurs, the incumbent compares $u_I(\text{Accommodate}) = 2$ against $u_I(\text{Fight}) = -1$.
 - Because $2 > -1$, a rational incumbent **always accommodates**.
2. **Backward Induction by the Entrant:**
 - The entrant looks ahead and anticipates that the incumbent's threat to fight is an **empty bluff**.
 - Comparing $u_E(\text{Enter}) = 2$ against $u_E(\text{Stay Out}) = 0$, the entrant chooses **Enter**.
3. **Equilibrium Outcome:** Entry occurs and is accommodated. The incumbent's pre-entry warning (*"If you enter, we will crush you"*) is pure **cheap talk** with zero deterrent power.

---

### 3. Transforming the Game Through Strategic Commitment (Slides 12–13)

To deter entry, the incumbent must alter its future incentives **before** the entrant moves.

#### The Strategic Commitment Action
Suppose the incumbent pays an upfront capital cost $K = 1$ for dedicated plant capacity or exclusive supplier contracts. This prior commitment alters post-entry operational economics:
- With expanded dedicated capacity, the marginal cost of aggressive production drops, raising the fighting payoff from $-1$ to $1$.
- Accommodation is now less attractive or constrained, yielding $0$.

#### The Altered Post-Commitment Subgame
```
 [ Entrant ]
 / \
 (Enter) (Stay Out)
 / \
 [ Incumbent ] (0, 4) [End: 5 - K=1]
 / \
(Fight) (Accommodate)
 / \
(-1, 0) (2, -1)
[Note: Incumbent net payoffs after K=1: Fight yields 1-1=0; Accommodate yields 0-1=-1]
```

1. **Backward Induction Post-Commitment:**
 - Now, facing entry, the incumbent compares $u_I(\text{Fight}) = 0$ against $u_I(\text{Accommodate}) = -1$.
 - **Fighting is now the dominant, credible response!**
2. **Entrant's Decision:**
 - The entrant foresees that entering leads directly to an incumbent price war ($u_E = -1 < 0$).
 - The rational entrant chooses **Stay Out** ($u_E = 0$).
3. **Incumbent's Net Payoff Comparison (Slide 13):**
 - **Without Commitment:** Entry accommodated $\implies \text{Incumbent Profit} = \mathbf{2}$.
 - **With Commitment:** Entry deterred $\implies \text{Incumbent Profit} = 5 - K = 5 - 1 = \mathbf{4}$.
 - Because $4 > 2$, investing $K = 1$ in the strategic commitment device is an optimal, high-return executive decision.

---

### 4. What Is Strategic Commitment? (Slide 5)

> **Formal Definition:** A strategic commitment is an **observable earlier action** that changes a player's **future incentives or feasible choices** and therefore changes how others respond.

#### The 4 Critical Pillars of Commitment:
1. **Prior:** Executed before the rival's relevant choice point.
2. **Observable:** The rival can clearly verify or reliably infer the commitment.
3. **Irreversible (or Costly to Reverse):** Withdrawal triggers substantial legal, financial, or reputational penalties.
4. **Payoff-Relevant:** Fundamentally reshapes continuation payoffs, constraints, or available actions.

---

### 5. Testing Credibility at the Future Decision Node (Slide 6)

A strategic move is only as strong as its **credibility**. The lecture highlighted the cardinal test:

- **Credible Move:** The promised or threatened action will be **strictly optimal (or unavoidable)** when the future decision node is actually reached.
- **Non-Credible Move:** The player will privately prefer to renege or abandon the announcement once the rival has acted.

$$\text{Credibility Rule: Always evaluate incentives at the FUTURE decision node, NOT at the announcement stage!}$$

---

### 6. Sunk Costs: Important but Often Misunderstood (Slides 8, 24)

Executive teams frequently confuse past expenditures with credible commitments. The lecture unpacked the boundary between the **sunk-cost fallacy** and **true strategic commitments**:

#### The Sunk-Cost Fallacy
*"We have already spent $50M on this project, so we cannot afford to back out now."*
- If an expenditure $K$ is unrecoverable regardless of whether you fight or accommodate in the future, it reduces all continuation payoffs equally ($u - K$).
- In marginal decision-making, common past expenses drop out of the comparison:
 $$(u_{\text{Fight}} - K) > (u_{\text{Accommodate}} - K) \iff u_{\text{Fight}} > u_{\text{Accommodate}}$$
- **A pure historical expense does NOT create credibility.**

#### When Capital Expenditure Becomes a Strategic Commitment
A past expenditure only deters rivals if it **changes future continuation options**:
- Building a specialised semiconductor fab changes future **marginal cost** and **production capacity**.
- Entering a long-term supply agreement with non-refundable minimum take-or-pay clauses adds **penalties for withdrawal**.
- The mechanism is the **changed continuation game**, not the historical expense!

---

### 7. Costly Signalling vs. Strategic Commitment (Slides 7, 27)

| Feature | Costly Signal (Information) | Commitment Device (Incentives/Game) |
| :--- | :--- | :--- |
| **Primary Mechanism** | Alters rival's **beliefs** about private information, type, or cost structure. | Alters player's **future payoffs, action space, or constraints**. |
| **Key Requirement** | Single-crossing property: costly action must be cheaper or more beneficial for strong types. | Irreversibility: reversing the action is prohibitively costly. |
| **Example** | Heavy brand advertising to signal product durability. | Building excess production capacity or signing take-or-pay contracts. |

---

### 8. The Four Commitment Devices (Slide 9)

1. **Capacity & Physical Infrastructure:** Expanding factories, warehouses, or dedicated GPU clusters lowers marginal expansion costs and makes aggressive market defense self-enforcing.
2. **Contracts & Financial Penalties:** Most-favored-nation clauses, liquidated damages, or long-term exclusivity contracts lock in commitments through third-party enforcement.
3. **Reputational Bonding & Public Stances:** Visible CEO declarations, public quality guarantees, or policy stances create severe audience and brand costs if abandoned.
4. **Burning Bridges & Cutting Off Retreat:** Deliberately removing exit options (the classic Cortés strategy) leaves fighting as the only available action.

---

### 9. Commitment vs. Flexibility Trade-Off (Slide 17)

Commitment is a double-edged sword: by restricting your own future options, you gain bargaining leverage but forfeit adaptation.

| Commitment Is More Valuable When... | Flexibility Is More Valuable When... |
| :--- | :--- |
| Rival response is highly sensitive to future incentives. | Demand, technological paths, or regulations are volatile. |
| First-mover advantages or scarce resources can be locked in early. | Assets face rapid technological obsolescence. |
| Reversal would destroy executive credibility. | Staged learning, prototyping, and option value are critical. |
| Rivals cannot easily duplicate or bypass the commitment. | Competitors can cheaply bypass or imitate the commitment. |

---

### 10. Real-World Applications & Case Studies (Slides 15, 16, 19)

#### Case 1: TSMC's Leading-Edge Fab Expansion
TSMC commits tens of billions in capital expenditures (CapEx) years in advance to next-generation lithography (e.g., 2nm/A16). Once fabs are constructed, marginal wafer production cost is exceptionally low, deterring competitors from attempting capacity wars.

#### Case 2: Platform Exclusivity Contracts Backfiring (Slide 16)
Signing long-term exclusive content contracts establishes platform credibility, but if consumer tastes shift or vendor quality degrades, the platform is locked into costly, non-renegotiable agreements.

#### Case 3: The Hong Kong Tech Startup AI Infrastructure Decision (Slide 19)
- **Option A (Dedicated Hardware):** High upfront sunk CapEx, zero incremental unit costs, high deterrence against rival startups, but massive obsolescence risk.
- **Option B (Long-Term Cloud Contract):** Contractual take-or-pay commitment with volume discounts; moderate flexibility.
- **Option C (On-Demand Cloud):** Maximum flexibility and minimal upfront risk, but zero deterrent credibility against aggressive entrants.

---

### 11. Class 6 Main Takeaways & Exit Ticket (Slides 20, 21)

1. **Strategic Commitment:** An earlier, observable move that alters the continuation game to elicit a favorable rival response.
2. **Credibility Test:** Evaluate incentives at the future decision node using backward induction.
3. **Sunk Cost vs. Commitment:** Past spending only matters if it alters future marginal revenues, marginal costs, or constraints.
4. **Strategic Moves Rule:** Commit when deterrence or first-mover advantage exceeds the loss of flexibility option value ($V_{\text{Commit}} - K > V_{\text{No Commit}}$).

#### Exit Ticket Question:
> *"Why is 'We have already spent too much to stop' not a valid commitment argument by itself? What additional change could make continued action credible?"*
> 
> **Answer:** Past expenditures are sunk and unrecoverable across both paths. To establish genuine credibility, the firm must show that prior spending lowered continuation marginal costs, unlocked proprietary assets, or introduced contractual/reputational penalties that make continuing strictly better than aborting.

#### Looking Ahead to Class 7:
**Repeated Games & Dynamic Enforcement:** How repeated interactions, trigger strategies, and the shadow of the future enable cooperation without external contracts.


---

# Course Recap: Repeated Games — Cooperation, Punishment, and the Value of the Future

**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Lecture:** Class 7  
**Instructor:** Prof. Chiu Yu Ko  
**Academic Term:** Semester 2026–27 Term 1  
**Core Maxim:** *"Future interaction can change what is rational today."*  
**Chinese Maxim:** *未來的策略互動，能夠從根本上改變今天的理性選擇。*

---

## 1. Executive Overview: From Commitment to Repetition

Class 7 transitions from **Strategic Moves and Irreversible Commitments** (Class 6) to **Dynamic Games and Repeated Interaction**. 

| Dimension | Class 6: Strategic Commitment | Class 7: Repeated Games |
| :--- | :--- | :--- |
| **Primary Action** | Act now by sinking capital ($K$) or restricting choices | Play a stage game repeatedly over multiple time horizons |
| **Mechanism** | Change future continuation incentives upfront | Observe past behaviour and condition future actions on history |
| **Strategic Goal** | Influence a rival's subsequent choice in a sequential tree | Reward past cooperation and credibly punish opportunistic deviations |
| **Flexibility** | Deliberately destroys or penalises own future flexibility | Preserves options while aligning ongoing incentives |
| **Core Axiom** | *Commitment changes the future game* | *Repetition makes the future discipline the present* |

In static games (Class 2 and Class 4), the Prisoner's Dilemma predicts inevitable margin destruction. When competitors know they will face each other again tomorrow, the promise of sustained mutual profitability—backed by the credible threat of retaliatory price wars—can transform cutthroat rivals into disciplined, tacitly cooperating partners.

---

## 2. Opening Decision: Price Competition Revisited

### The Baseline Stage Game
Two competing firms simultaneously decide whether to **Maintain** price margins or offer a secret **Discount** in each operating period:

| Your Firm \ Rival | Rival: Maintain ($C$) | Rival: Discount ($D$) |
| :--- | :---: | :---: |
| **You: Maintain ($C$)** | $(4, 4)$ | $(1, 5)$ |
| **You: Discount ($D$)** | $(5, 1)$ | $(2, 2)$ |

*First payoff: Row Player (Your Firm); Second payoff: Column Player (Rival).*

### Strategic Properties of the One-Shot Interaction:
1. **Dominant Strategy:** For each firm, discounting yields a strictly higher immediate payoff:
   - If rival Maintains: $5 > 4$ (Discounting grabs rival's customers and boosts market share).
   - If rival Discounts: $2 > 1$ (Discounting defends market share from complete collapse).
2. **Nash Equilibrium:** Both firms play their dominant strategy $[D, D]$, producing an equilibrium payoff of $(2, 2)$.
3. **Collective Inefficiency:** Mutual maintenance $[C, C]$ yields $(4, 4)$—earning each firm double the profit.
4. **The Central Strategic Question:** *Can the prospect of future interaction sustain Maintain–Maintain today without illegal explicit cartels?*

---

## 3. Today’s 6 Learning Outcomes

By mastering Class 7, an executive can:
1. **Distinguish** a single-period stage game from a dynamic repeated game.
2. **Explain** why a known final period unravels cooperation through backward induction.
3. **Compare** finite, indefinite, and infinite horizons in commercial relationships.
4. **Contrast** the deterrence of Grim Trigger against the responsiveness of Tit for Tat.
5. **Interpret** the economic meaning of the discount factor $\delta$ (cost of capital, continuation probability).
6. **Calculate** the minimum discount factor $\delta^*$ required to sustain mutual cooperation.

---

## 4. Why a Known Final Period Unravels Cooperation

Consider repeating the Prisoner's Dilemma for a fixed, publicly known number of rounds $T$ (e.g., a 10-year procurement contract expiring on December 31):

1. **At Period $T$ (The Final Round):**  
   There is no future tomorrow. No punishment can ever be executed. Period $T$ reduces identically to a one-shot game. Both firms' dominant strategy is to **Discount** (payoff $(2, 2)$).
2. **At Period $T - 1$:**  
   Both firms look ahead and recognize that period $T$ will inevitably end in $[D, D]$ regardless of what happens today. Maintaining price at $T - 1$ cannot protect tomorrow’s cooperation. Consequently, the incentive to discount at $T - 1$ is unconstrained. Both firms Discount at $T - 1$.
3. **Backward Induction Unraveling:**  
   The exact same backward-induction logic cascades all the way back to Period 1.

> **The Backward-Induction Theorem:**  
> *In any finitely repeated Prisoner's Dilemma with a known, fixed terminal date, mutual defection repeats in every single period.*

---

## 5. Three Ways to Model the Time Horizon

To discipline opportunistic behavior in the present, players must face an **indefinite horizon** where the game never possesses an obvious "last round":

| Horizon | Formal Meaning | Strategic Implication | Real-World Domain |
| :--- | :--- | :--- | :--- |
| **Finite, Known End** | Everyone knows the exact terminal period $T$. | Backward induction unravels cooperation completely from period 1. | Lame-duck CEOs, expiring short-term construction joint ventures. |
| **Indefinite Horizon** | The interaction continues to next period with probability $p \in (0, 1)$. | There is never a certain final period; future discipline remains potent in every round. | Ongoing corporate supplier networks, platform partner ecosystems. |
| **Infinite Horizon** | Theoretical benchmark with no terminal period ($t \to \infty$). | Tractable mathematical proxy for ongoing long-term business relationships. | Sovereign debt, global container shipping alliances, duopoly airline routes. |

*Crucial Insight:* The essence of repeated-game cooperation is **not literal immortality**, but rather **the absence of a known final interaction**.

---

## 6. Two Foundational Repeated-Game Strategies

A repeated-game strategy is a complete plan of action conditioning today's choice on the entire history of past play:

### 1. Grim Trigger (Friedman 1971)
- **Rule:** Begin by cooperating. Continue cooperating as long as nobody has ever defected. If the rival discounts even once, switch to cutthroat competition ($D$) **forever**.
- **Strength:** Creates the maximum possible deterrent penalty, lowering the required patience ($\delta^*$) needed to maintain peace.
- **Weakness:** Exceptionally fragile. A single data error, miscommunication, or external demand shock triggers permanent price war destruction.

### 2. Tit for Tat (Axelrod 1984)
- **Rule:** Begin by cooperating. In every subsequent period, exactly copy the rival's action from the previous period.
- **Strength:** Highly forgiving and transparent. Punishment ceases immediately once the rival resumes cooperation.
- **Weakness:** Vulnerable to echoing retaliation cycles (defects trigger alternating counter-defects).

---

## 7. The Discount Factor $\delta$: Patience & The Value of the Future

The discount factor $\delta \in [0, 1]$ measures how strongly a decision-maker values future earnings relative to cash in hand today:

$$\delta = \frac{p}{1 + r}$$

Where:
- $p$ is the probability that the business relationship continues into the next period.
- $r$ is the firm's cost of capital / interest rate per period.

### Interpretation:
- A payoff of $4$ received next period is worth $4\delta$ today.
- A payoff of $4$ received two periods later is worth $4\delta^2$ today.
- **High $\delta$ ($\delta \to 1$):** High patience, low interest rates, highly stable and ongoing market relationship $\implies$ **Cooperation is easy**.
- **Low $\delta$ ($\delta \to 0$):** High short-term pressure, quarterly earnings desperation, high risk of disruption $\implies$ **Cooperation collapses**.

---

## 8. Step-by-Step Mathematical Derivations

### Derivation 1: Value of Cooperating Forever ($V_C$)
Under mutual cooperation $[C, C]$, each firm earns $4$ in every period:

$$V_C = 4 + 4\delta + 4\delta^2 + 4\delta^3 + \dots = \sum_{t=0}^{\infty} 4\delta^t$$

Using the geometric series formula $\sum_{t=0}^{\infty} a r^t = \frac{a}{1 - r}$ for $|r| < 1$:

$$V_C = \frac{4}{1 - \delta}$$

### Derivation 2: Value of Deviating Once under Grim Trigger ($V_D$)
If your firm chooses to cheat by offering a secret discount in Period 1:
- Today ($t=0$): You capture the unilateral temptation payoff of $5$ (while rival gets $1$).
- Tomorrow onward ($t \ge 1$): The rival observes the discount and triggers permanent retaliatory punishment. Both firms discount forever, yielding $2$ in every continuation period.

$$V_D = 5 + 2\delta + 2\delta^2 + 2\delta^3 + \dots = 5 + \frac{2\delta}{1 - \delta}$$

### Derivation 3: The Critical Threshold $\delta^*$
Cooperation is self-enforcing if and only if the present value of lasting cooperation is at least as large as the value of cheating:

$$V_C \ge V_D \iff \frac{4}{1 - \delta} \ge 5 + \frac{2\delta}{1 - \delta}$$

Multiplying both sides by $(1 - \delta)$:
$$4 \ge 5(1 - \delta) + 2\delta$$
$$4 \ge 5 - 5\delta + 2\delta$$
$$4 \ge 5 - 3\delta$$
$$3\delta \ge 1 \iff \mathbf{\delta \ge \frac{1}{3}}$$

> **Economic Meaning of $\delta \ge \frac{1}{3}$:**  
> As long as firms discount the future by less than $66.7\%$ per period (or probability of continuing exceeds $33.3\%$), the threat of future margin collapse from $4$ down to $2$ completely overcomes the one-time temptation to pocket an extra $5 - 4 = 1$.

---

### Derivation 4: General Grim Trigger Formula

Let:
- $R$ = Reward for mutual cooperation (e.g. $4$)
- $T$ = Temptation payoff from unilateral deviation (e.g. $5$)
- $P$ = Punishment payoff under punishment equilibrium (e.g. $2$)
- $S$ = Sucker's payoff when cheated (e.g. $1$)

The incentive constraint:
$$\frac{R}{1 - \delta} \ge T + \frac{\delta P}{1 - \delta} \iff R \ge T(1 - \delta) + \delta P \iff \delta(T - P) \ge T - R$$

$$\mathbf{\delta^* = \frac{T - R}{T - P}}$$

#### Strategic Sensitivities:
1. **Temptation Gain ($T - R$):** As the short-term prize from cheating increases, $\delta^*$ rises (cooperation becomes harder).
2. **Punishment Severity ($R - P$):** As the punishment payoff $P$ decreases (harsher retaliatory pain), $\delta^*$ drops (cooperation becomes easier).

---

### Derivation 5: Asymmetric Relationships & Dual Thresholds

In many supply chain partnerships, one firm is a dominant buyer and the other is a small supplier:

$$\delta_1^* = \frac{T_1 - R_1}{T_1 - P_1}, \qquad \delta_2^* = \frac{T_2 - R_2}{T_2 - P_2}$$

$$\mathbf{\text{Binding Condition: } \delta \ge \max(\delta_1^*, \delta_2^*)}$$

Both parties must be sufficiently patient. The player with the larger temptation gain or milder punishment payoff is the **weakest link** whose threshold dictates whether the partnership survives.

---

### Derivation 6: Tit-for-Tat Alternating Retaliation

If a firm deviates against exact Tit for Tat, play alternates between $[D, C]$ and $[C, D]$:
Payoff sequence: $5, 1, 5, 1, \dots$

$$V_{TFT} = 5 + \delta + 5\delta^2 + \delta^3 + \dots = \frac{5 + \delta}{1 - \delta^2}$$

Comparing $\frac{4}{1 - \delta} \ge \frac{5 + \delta}{1 - \delta^2} \implies \frac{4(1 + \delta)}{1 - \delta^2} \ge \frac{5 + \delta}{1 - \delta^2} \implies 4 + 4\delta \ge 5 + \delta \implies 3\delta \ge 1 \implies \mathbf{\delta \ge \frac{1}{3}}$.

---

## 9. Practical Realities: Monitoring & Recovery

In theoretical models, actions are observed with $100\%$ precision without delay. In executive reality:

1. **The Monitoring Problem:**
   - Secret volume rebates, non-price perks, and customized enterprise bundling mask cheating.
   - External market downturns (e.g., industry demand drop) look indistinguishable from competitor price cuts.
2. **The Recovery Problem:**
   - Permanent Grim Trigger punishment destroys trillions in enterprise value after a simple false positive.
   - Sustainable commercial alliances require **monitoring conventions** (industry transparency indices, audits) and **forgiving reset mechanisms** (e.g., Contrite Tit-for-Tat, finite punishment phases).

---

## 10. Common Executive Pitfalls to Avoid

| Common Mistake | Executive Correction |
| :--- | :--- |
| **Treating repeated play as independent one-shot rounds** | Explicitly define how tomorrow's action depends on yesterday's history. |
| **Ignoring the known contract expiration date** | Anticipate end-of-contract unraveling; restructure contracts with automatic renewals or performance earnouts. |
| **Adding future profits without discounting** | Weight period $t$ payoffs by $\delta^t$; cash today is not cash in 5 years. |
| **Checking only one player in asymmetric alliances** | Always compute separate thresholds for both buyer and supplier. |
| **Assuming punishment is automatic and costless** | Ensure retaliatory threats are observable, attributable, and credible to execute. |


---

# Course Recap: Auctions I — Bidding, Information, and Auction Rules (Class 8)

**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Course Level:** Executive Master & MBA  
**Academic Term:** Semester 2026–27 Term 1  
**Motto:** *"When values are private, auction rules shape what bidders reveal and how aggressively they compete."*  
**Instructor:** Prof. Chiu Yu Ko  

---

## 1. Executive Summary & The Transition from Class 7 to Class 8

| Dimension | Class 7: Repeated Games | Class 8: Auctions & Mechanism Design |
| :--- | :--- | :--- |
| **Information Structure** | Symmetrical or historical observation | **Private Information** (private valuations & signals) |
| **Strategic Levers** | Future rewards and punishments, patience ($\delta$) | **Allocation and Payment Rules** |
| **Strategy Space** | History-dependent actions across time | **Strategic Bidding Functions** $b_i(v_i)$ |
| **Core Principle** | *Repetition changes incentives across time* | *Auctions change incentives through rules* |

Auctions are formal economic mechanisms that map submitted bids into **allocations** (who gets what) and **payments** (who pays what). In conventional competitive markets, buyers are price-takers. In an auction, buyers actively determine or influence transaction prices under severe uncertainty about rivals' private valuations.

---

## 2. Opening Executive Decision: A Licence Worth HK$100,000

Consider an opening dilemma: Your firm and a competitor submit sealed bids for an exclusive commercial operating licence. Your corporate valuation of the licence is **HK$100,000**. You do not know your rival's valuation or planned bid.

- **Rule A (First-Price):** Highest bid wins; winner pays their **own bid**.
- **Rule B (Second-Price):** Highest bid wins; winner pays the **highest losing bid** (second price).

### Key Insight:
Should you submit the exact same bid under both rules? **No!**
- Under Rule A, bidding HK$100,000 guarantees **zero profit** even if you win ($100,000 - 100,000 = 0$). You must strategically **shade your bid** below HK$100,000.
- Under Rule B, your bid decides only **whether you win**, not **what you pay**. Bidding your exact valuation of HK$100,000 is a **weakly dominant strategy**.

---

## 3. Valuation Environments: Private Value vs. Common Value

Before analyzing bidding rules, an executive must classify the **informational environment**:

| Environment | Economic Definition | Corporate Examples | Strategic Question |
| :--- | :--- | :--- | :--- |
| **Private Value** | A bidder's valuation depends exclusively on its own internal preferences, cost structure, or end-use utility. Learning rivals' valuations would not alter own value. | Art acquired for personal enjoyment, custom manufacturing equipment, proprietary internal software licenses. | *"What is this asset worth to my specific business?"* |
| **Common Value** | The underlying asset possesses a shared, objective monetary value across all competitors, but bidders hold imperfect, noisy private signals or engineering estimates. | Offshore oil drilling blocks, company acquisition for resale, 5G wireless spectrum rights, government mineral extraction. | *"Would learning rivals' signals change my estimate of the asset's true value?"* |

---

## 4. The Four Canonical Auction Formats

Every auction mechanism consists of an **allocation rule** and a **payment rule**:

```
                       ┌───────────────────────────────┐
                       │    Canonical Auction Formats  │
                       └──────────────┬────────────────┘
                                      │
            ┌─────────────────────────┴─────────────────────────┐
            ▼                                                   ▼
     [ Sealed Bids ]                                     [ Open Formats ]
   ┌────────────────────────────────┐                  ┌────────────────────────────────┐
   │ 1. First-Price Sealed Bid      │                  │ 3. English Ascending           │
   │    Highest bid wins, pays own  │                  │    Price rises until 1 remains │
   │ 2. Second-Price Sealed (Vickrey│                  │ 4. Dutch Descending Clock      │
   │    Highest bid wins, pays 2nd  │                  │    Price drops until 1 accepts │
   └────────────────────────────────┘                  └────────────────────────────────┘
```

### Strategic Equivalence Pairs:
1. **English Open Ascending $\approx$ Second-Price Sealed Bid (Vickrey):**  
   In an English ascending auction with private values, each bidder remains active until the standing price reaches their valuation. The auction terminates the instant the second-highest bidder drops out. The winner acquires the asset at approximately the second-highest valuation!
2. **Dutch Open Descending $\approx$ First-Price Sealed Bid:**  
   In a Dutch clock auction, no information is revealed while the clock ticks downward. The first bidder to hit the buzzer wins and immediately pays that standing clock price. Deciding when to stop the clock requires balancing the exact same trade-off as choosing a sealed bid in a first-price auction.

---

## 5. Second-Price Auction: Why Truthful Bidding ($b=v$) is Weakly Dominant

In a private-value Second-Price (Vickrey) auction, **bidding your true valuation ($b^* = v$) is a weakly dominant strategy**. It yields a payoff at least as high as any alternative bid, regardless of the highest rival bid $r$.

### Mathematical Dominance Proof:
Let your true valuation be $v$, your submitted bid be $b$, and the highest rival bid be $r$:

1. **Scenario 1: Highest Rival Bid Below Your Value ($r < v$):**
   - You want to win because the transaction is profitable: Surplus $= v - r > 0$.
   - **Bidding $b = v$:** Wins and pays $r$, yielding positive surplus $v - r > 0$.
   - **Underbidding ($b < v$):** If you underbid below $r$ ($b < r < v$), you **lose** the auction, earning $0$ instead of $v - r$. If you underbid above $r$ ($r < b < v$), you still pay $r$. Underbidding never reduces your payment; it only creates the risk of losing profitable deals!

2. **Scenario 2: Highest Rival Bid Above Your Value ($r > v$):**
   - You want to lose because winning requires paying more than the item is worth: $v - r < 0$.
   - **Bidding $b = v$:** Loses cleanly and pays nothing, yielding surplus $0$.
   - **Overbidding ($b > v$):** If you overbid above $r$ ($v < r < b$), you win the item but must pay $r > v$, suffering a **net loss** ($v - r < 0$). If you overbid below $r$ ($v < b < r$), you still lose. Overbidding never improves your surplus; it only introduces the catastrophic risk of winning at an unprofitable price!

> **The Vickrey Separation Principle:**  
> *Your bid determines whether you win; the rival's bid determines what you pay.*

---

## 6. First-Price Auction: The Bid-Shading Optimization Trade-off

In a First-Price auction, the winner pays their **own bid**. Bidding your true value ($b = v$) guarantees zero surplus upon winning ($v - v = 0$). Bidders must strategically **shade their bids**.

### The Fundamental Trade-off:
- **Bid Higher ($b \uparrow$):** Increases the probability of winning $\Pr(\text{Win}) = F(b)^{n-1}$, but leaves a smaller profit margin conditional on winning $(v - b)$.
- **Bid Lower ($b \downarrow$):** Captures a larger profit margin $(v - b)$ if you win, but increases the probability that a rival outbids you.

### Risk-Neutral Symmetric Bayesian Nash Equilibrium:
Under $n$ symmetric, risk-neutral bidders with private valuations distributed uniformly on $[0, V_{\max}]$:

$$b^*(v) = \frac{n - 1}{n} v$$

| Number of Bidders ($n$) | Equilibrium Bid $b^*(v)$ | Strategic Interpretation |
| :---: | :---: | :--- |
| **$n = 2$** | $b^*(v) = \frac{1}{2} v = 0.50 v$ | Heavy shading; low competitive pressure allows capturing 50% margin. |
| **$n = 3$** | $b^*(v) = \frac{2}{3} v \approx 0.67 v$ | Moderate shading; rival competition disciplines discounts. |
| **$n = 4$** | $b^*(v) = \frac{3}{4} v = 0.75 v$ | High competition; bidders bid 75% of value. |
| **$n \to \infty$** | $b^*(v) \to v$ | Perfectly competitive limit; bid shading vanishes. |

### The Impact of Risk Aversion:
If bidders are **risk-averse** (represented by utility $u(w) = w^\alpha$ with $0 < \alpha < 1$):
$$b^*(v) = \frac{n - 1}{n - 1 + \alpha} v > \frac{n - 1}{n} v$$
Risk-averse executives **shade less aggressively** (bid higher) because the fear of losing entirely outweighs the desire for extra profit margin.

---

## 7. The Revenue Equivalence Theorem: Benchmark & Caveats

### The Theorem (Vickrey 1961, Riley & Samuelson 1981):
> Under four benchmark conditions, **all four canonical auction formats** (First-Price, Second-Price, English, Dutch) yield the **exact same expected seller revenue**!

$$\mathbb{E}[\text{Seller Revenue}] = \frac{n - 1}{n + 1} V_{\max}$$

### Intuition:
Suppose four bidders value an asset at 10, 9, 8, and 7.
- In a Second-Price auction, truthful bidding causes the bidder with valuation 10 to win and pay **9**.
- In a First-Price auction, the winner pays their own bid, but shades it. Under equilibrium shading, the expected bid of the highest-valuation bidder equals **9**.
Strategic bid adjustment perfectly offsets the apparent difference in payment rules on average!

### The 4 Strict Assumptions (When Revenue Equivalence Breaks):
1. **Risk Neutrality:** If bidders are risk-averse, First-Price auctions yield strictly **higher revenue** than Second-Price auctions because fear of losing forces aggressive bidding.
2. **Symmetric Bidders:** If one bidder has a known structural advantage (e.g., an incumbent vs. an entrant), Second-Price auctions can suffer from entrant deterrence, while First-Price auctions may generate higher revenue.
3. **Independent Private Values (IPV):** In common-value settings, English auctions reveal rivals' signals dynamically, mitigating the Winner's Curse and yielding higher seller revenue than sealed-bid formats.
4. **Efficient Allocation to the Highest Valuation:** Reserve prices, bidder caps, and entry fees distort allocations.

---

## 8. The Winner's Curse in Common-Value Settings

In common-value auctions (e.g., mineral rights, real estate redevelopment, tech acquisitions), the asset has a shared true value $V$, but each bidder receives an imperfect private signal $s_i = V + \epsilon_i$.

### The Core Information Trap:
- If all bidders submit bids based on their naive unconditional estimate $\mathbb{E}[V | s_i]$, **the winner is the bidder who received the highest, most optimistic error $\max(\epsilon_i)$**!
- **Winning is informative:** The very fact that you won means that *every single competitor estimated the asset to be worth less than you did*.
- If you failed to discount for this adverse selection in advance, you will overpay:

$$\mathbb{E}[V \mid \text{Winning}] = \mathbb{E}[V \mid s_i > \max_{j \neq i} s_j] < \mathbb{E}[V \mid s_i]$$

> **Executive Rule:**  
> *Rational bidding requires conditioning your bid not on your unconditional estimate today, but on the hypothetical scenario that your estimate turns out to be the highest among all competitors.*

---

## 9. Modern Strategic Applications

### 1. Platform Proxy Bidding (eBay Style):
Bidders enter their maximum willingness to pay ($v$). The automated proxy agent raises the standing bid by the minimum required increment whenever a competitor bids, stopping strictly at the stated ceiling. This operationalizes an English ascending auction with minimal monitoring costs.

### 2. Digital Search Advertising (Google Ads & GSP):
Search engines allocate sponsored ad positions using **Generalized Second Price (GSP)** auctions. Advertisers submit maximum bids per click, which are multiplied by a Quality Score (CTR and relevance). The winner pays the minimum bid necessary to defeat the advertiser ranked directly below them.

### 3. Spectrum Auctions:
Governments allocate radio spectrum blocks characterized by **complementarities** (neighbouring geographic regions are more valuable together) and **substitutabilities** (overlapping frequencies cause technical redundancy). Designing spectrum auctions requires combinatorial clock package mechanics.

### 4. Procurement & Reverse Auctions:
In corporate procurement, one buyer solicits bids from multiple suppliers. The lowest bidder wins.
- **Two-Dimensional Scoring:** Because low-cost suppliers often carry higher bankruptcy, delivery, or quality failure risks, enterprise buyers deploy formulaic scoring:
$$\text{Total Score} = w_{\text{price}} \cdot \text{PriceScore} + w_{\text{quality}} \cdot \text{QualityScore}$$

---

## 10. Checklist for Auction Strategy & Analysis (Slide 25)

When preparing to bid in or design an auction, execute this 6-step diagnostic checklist:

1. **Define the Environment:** What object or package is being allocated? Who are the eligible competitors?
2. **Classify Values:** Is this a private-value setting (own use/cost) or a common-value setting (shared resale/production asset)?
3. **Inspect the Rules:** Are bids open or sealed? What is the allocation rule? What is the payment rule (own bid vs. second price)?
4. **Check Information Flows:** What information is revealed before, during, and after bidding?
5. **Derive the Strategic Incentive:** Should you bid truthfully (Second-Price / English) or shade your bid (First-Price / Dutch)?
6. **Adjust for the Winner's Curse & Quality:** If common values exist, shade for adverse selection. If procurement, state verifiable minimum quality standards.

---

## 11. Exit Ticket Synthesis & Key Formulas

- **Second-Price Truthful Bidding:** $b^*(v) = v$ (Weakly dominant in private values).
- **First-Price Bid Shading:** $b^*(v) = \frac{n-1}{n} v$ (Under risk neutrality and uniform $[0, V_{\max}]$).
- **Revenue Equivalence Benchmark:** $\mathbb{E}[\text{Revenue}] = \frac{n-1}{n+1} V_{\max}$ across all four canonical formats under IPV.
- **Winner's Curse Correction:** $\text{Bid} = \mathbb{E}[V \mid s_i = \max_{j} s_j]$.


---

# Course Recap: Auctions II — Mechanism Design, Collusion & Ad Auctions (Class 9)

**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Course Level:** Executive Master & MBA  
**Academic Term:** Semester 2026–27 Term 1  
**Motto:** *"How Smart Auction Design Stops Companies from Overpaying or Cheating."*  
**Instructor:** Prof. Chiu Yu Ko  

---

## 1. Executive Summary & The Transition from Class 8 to Class 9

| Dimension | Class 8: Auctions I (Bidding Fundamentals) | Class 9: Auctions II (Mechanism Design & Market Failures) |
| :--- | :--- | :--- |
| **Perspective** | **The Bidder's Strategy:** Given fixed rules, how should I shade or reveal my valuation? | **The Designer's / Seller's Strategy:** How do I construct rules to prevent market failure and maximize revenue? |
| **Core Market Failures** | Misjudging bid shading; naive bidding in second-price vs first-price | **The Winner's Curse** (overpaying) & **Collusion / Bid-Rigging** (cheating) |
| **Mechanisms Explored** | 4 Canonical Single-Item Formats (FPSB, SPSB, English, Dutch) | Reserve Prices, Cartel Breakers, GSP (Search Ads), Combinatorial Spectrum (SMRA) |
| **Core Principle** | *Bids map into allocations and payments.* | *Smart mechanism design aligns private incentives with market efficiency.* |

In Class 8, we analyzed how rational bidders behave within given auction environments. Class 9 shifts to the perspective of the **Mechanism Designer** (the corporate procurement director, the government treasury selling spectrum, or the digital ad platform monetizing billions of search queries). 

When designing high-stakes allocation systems, standard textbook assumptions frequently break down:
1. **Common-value uncertainty** leads naive winners to bankruptcy (**The Winner's Curse**).
2. **Coordinated bidders** secretly form cartels to suppress prices (**Bid-Rigging Rings**).
3. **Multi-unit allocations** (like Google search ads) violate single-item truthful bidding rules.

Smart auction design engineers the rules of the game so that competition thrives, cartels collapse from within, and assets are allocated to their highest-value uses.

---

## 2. Market Failure #1: The Winner's Curse & Information Revelation

### The Core Problem in Common-Value Assets
In common-value auctions (oil drilling leases, commercial real estate redevelopment, mineral exploration, corporate takeover targets, 5G spectrum), the asset has a shared underlying economic value $V^*$, but no bidder knows it with certainty. Instead, each bidder receives an imperfect, noisy private estimate:
$s_i = V^* + \epsilon_i$
where $\epsilon_i$ represents idiosyncratic estimation error.

```
       Underlying True Asset Value V* = $100M
         ┌───────────────────┬───────────────────┐
         ▼                   ▼                   ▼
    Bidder 1 Signal     Bidder 2 Signal     Bidder 3 Signal
       s₁ = $85M           s₂ = $98M           s₃ = $125M (Highest!)
    (Underestimates)      (Close)          (Overly Optimistic Error)
                                                 │
                                                 ▼
                                     Wins Auction & Suffers
                                      The Winner's Curse!
```

### The Information Revelation Trade-off: Open Ascending vs. Sealed Bid
Why does the choice of auction format directly determine the severity of the Winner's Curse?

| Mechanism Format | Information Dynamics During Auction | Impact on Winner's Curse | Expected Seller Revenue |
| :--- | :--- | :--- | :--- |
| **Open Ascending (English)** | **Dynamic Information Aggregation:** As the price rises, bidders observe the exact prices at which competitors drop out. If a respected rival drops out early, remaining bidders revise their estimates downward before committing further capital. | **Mitigated:** Real-time dropout signals allow bidders to correct optimistic biases dynamically. | **Higher in Common Values:** Bidders bid more aggressively because the risk of catastrophic overestimation is lower (Milgrom-Weber Linkage Principle). |
| **Sealed-Bid (First-Price / Second-Price)** | **Zero Information Revelation:** Bidders must submit irrevocable bids in complete isolation, without observing any competitor signals or reactions. | **Severe:** Bidders must anticipate the adverse selection of winning purely through mathematical shading: $\mathbb{E}[V \mid s_i = \max_{j} s_j]$. | **Lower in Common Values:** Sophisticated bidders shade heavily to protect against the curse, reducing seller proceeds. |

> **The Milgrom-Weber Linkage Principle:**  
> *In common-value auctions, the more transparent the auction format and the more information revealed about rivals' signals during the bidding process, the higher the seller's expected revenue, because reducing bidders' estimation uncertainty mitigates the Winner's Curse.*

---

## 3. Market Failure #2: Collusion, Bid Rigging & Cartel Dynamics

While open ascending auctions cure the Winner's Curse, they introduce a lethal vulnerability: **they are the easiest auctions for buyer cartels to enforce!**

### How Bid-Rigging Rings Operate
In public infrastructure tenders, corporate procurement, and land auctions, competitors frequently form secret bidding cartels ("rings"):
1. **Designated Winner:** The cartel agrees in advance which member will win the asset at the lowest possible price.
2. **Complementary / Phantom Bids:** Other cartel members submit deliberately inflated bids (or do not bid) to create the illusion of competition.
3. **Internal Side-Payments (Knockout Auction):** Cartel members hold a secret internal pre-auction to divide the illicit surplus.

```
                     [ Secret Cartel Agreement ]
                     Target: Win Contract at $10M
                                  │
         ┌────────────────────────┴────────────────────────┐
         ▼                                                 ▼
   [ Open English Auction ]                      [ Sealed-Bid (FPSB) ]
- Bids and identities are visible              - Bids are confidential
- Cheating is immediately detected             - Cheating is invisible until award
- Cartel instantly punishes cheater            - Defector can bid $10.1M secretly
- RESULT: Cartel is Highly STABLE              - RESULT: Cartel COLLAPSES!
```

### The Open vs. Sealed Cartel Breakdown Dilemma
Why does switching from Open Ascending to Sealed-Bid First-Price destroy bidding rings?

#### 1. In an Open English Auction (Cartels Flourish):
- Suppose Firm A is designated to win at the low reserve price of $10M.
- If Firm B attempts to cheat by bidding $10.5M, **Firm A sees it immediately in real time**.
- Firm A immediately retaliates by bidding the price all the way up to Firm B's valuation, completely eliminating Firm B's profit.
- Because retaliation is immediate and costless to initiate, **no member dares to cheat**, making the cartel self-enforcing.

#### 2. In a Sealed-Bid First-Price Auction (Cartels Collapse):
- Cartel members agree: *"Everyone bid $10M; Firm A will submit $10.1M and win."*
- But the bids are submitted in sealed envelopes! Firm B faces an overwhelming temptation:
  - If Firm B secretly submits **$10.2M**, Firm B steals the entire $50M contract!
  - When the envelopes are opened, Firm B has already won. Firm A cannot retract or raise its bid retroactively.
- Because every cartel member anticipates that everyone else has this exact incentive to defect, **paranoia takes over and the cartel collapses into hyper-competitive bidding**.

> **Strategic Mechanism Rule:**  
> *When the primary market risk is the **Winner's Curse**, choose **Open Ascending Formats** (to aggregate information). When the primary market risk is **Collusion & Cartels**, choose **Sealed-Bid First-Price Formats** (to incentivize secret defection and break the ring).*

---

## 4. The Seller's Strategic Lever: Optimal Reserve Prices

Sellers are not passive price-takers. A vital tool in mechanism design is the **Reserve Price ($r$)**—the minimum price below which the seller refuses to transact.

### The Fundamental Trade-off:
- **Higher Reserve Price ($r \uparrow$):** Increases the clearing price whenever the asset sells, extracting more surplus from high-valuation buyers.
- **Lower Reserve Price ($r \downarrow$):** Increases the probability of sale, reducing the risk that the asset goes unsold and yields zero revenue.

```
    Expected Seller Revenue E[R(r)]
               ▲
               │                Optimal Reserve r*
               │                     ╭───╮
               │                   ╭─╯   ╰─╮
               │                 ╭─╯       ╰─╮
               │               ╭─╯           ╰─╮
               │             ╭─╯               ╰─╮  Unsold Risk
               │           ╭─╯                   ╰─╮ Dominates
               │         ╭─╯                       ╰─╮
               └─────────┴───────────────────────────┴────────►
                        r = 0 (No reserve)         r = V_max
```

### Mathematical Derivation of the Optimal Reserve Price:
Consider a single risk-neutral buyer whose private valuation $v$ is uniformly distributed on $[0, V_{\max}]$, with seller valuation $v_0 = 0$.
- The buyer will purchase if and only if $v \ge r$.
- The probability of sale is:
  $\Pr(\text{Sale}) = 1 - F(r) = 1 - \frac{r}{V_{\max}} = \frac{V_{\max} - r}{V_{\max}}$
- The seller's expected revenue is:
  $\mathbb{E}[R(r)] = r \cdot \Pr(\text{Sale}) = r \cdot \left(1 - \frac{r}{V_{\max}}\right) = r - \frac{r^2}{V_{\max}}$
- Taking the first-order condition with respect to $r$:
  $\frac{d\mathbb{E}[R]}{dr} = 1 - \frac{2r}{V_{\max}} = 0 \implies \mathbf{r^* = \frac{V_{\max}}{2}}$

### General Myerson Optimal Reserve Formula:
If the seller's own opportunity cost is $v_0$ and buyer valuations follow distribution $F(v)$ with density $f(v)$:
$r^* - \frac{1 - F(r^*)}{f(r^*)} = v_0$

#### Surprising Economic Insights:
1. **The optimal reserve price is strictly higher than the seller's valuation:** Even if the seller values an item at $v_0 = 0$, setting $r^* > 0$ is optimal because the price uplift on successful sales outweighs the probability of leaving the item unsold.
2. **The optimal reserve price is independent of the number of bidders ($n$):** In symmetric IPV environments, $r^*$ depends only on the distribution of valuations and the seller's cost, not on how many bidders enter!

---

## 5. Multi-Unit & Digital Ad Auctions: Generalized Second Price (GSP)

In the digital economy, the largest auctions in human history do not sell single antiques; they allocate **sponsored search engine advertising slots** (Google, Bing, Amazon) and programmatic display banners.

### The Generalized Second Price (GSP) Mechanism
In a search keyword query, there are $K$ ad positions with decreasing click-through rates (CTR):
$\alpha_1 > \alpha_2 > \dots > \alpha_K > 0$
- Advertisers submit per-click bids: $b_1 > b_2 > b_3 > \dots$
- **Allocation Rule:** The highest bidder receives Slot 1, the 2nd highest receives Slot 2, down to Slot $K$.
- **Payment Rule (Generalized Second Price):** Winning advertisers do NOT pay their own bid. Instead, each winning advertiser pays the bid of the competitor ranked immediately below them:
  - For any slot $i < K$, the price per click paid by the advertiser in Slot $i$ is:
    $p_i = b_{i+1} \quad (\text{per click})$
  - The advertiser allocated to the lowest slot $K$ pays the bid of the highest losing competitor ($b_{K+1}$), or the platform's reserve price ($r$) if no lower bidder exists.
  - In real-world ad auctions (e.g. Google Ads), bids are multiplied by Quality Score ($q_i$), and the actual cost-per-click charged is $p_i = \frac{b_{i+1} \cdot q_{i+1}}{q_i} + 0.01$.

### Why Truthful Bidding is NOT Dominant in GSP!
In a single-item Vickrey second-price auction, bidding your true valuation ($b=v$) is a dominant strategy. **In GSP, truthful bidding is NOT dominant!**

#### The Strategic Proof by Counterexample:
Suppose two ad slots are auctioned among three advertisers:
- **Slot 1:** $\alpha_1 = 200$ clicks/hour
- **Slot 2:** $\alpha_2 = 120$ clicks/hour
- **Valuations:** $v_A = 10$, $v_B = 8$, $v_C = 4$ ($/click).

```
Case 1: Truthful Bidding (b_A = $10, b_B = $8, b_C = $4)
- Firm A wins Slot 1: Pays b_B = $8/click.
  Profit_A = 200 clicks · ($10 - $8) = 200 · $2 = $400/hour.
- Firm B wins Slot 2: Pays b_C = $4/click.
  Profit_B = 120 clicks · ($8 - $4) = 120 · $4 = $480/hour.

Case 2: Firm A Strategically Shades Below Firm B (b_A = $7)
- Bids become: b_B = $8, b_A = $7, b_C = $4.
- Firm B wins Slot 1: Pays b_A = $7/click.
- Firm A intentionally drops into Slot 2: Pays b_C = $4/click!
  Profit_A = 120 clicks · ($10 - $4) = 120 · $6 = $720/hour!
```

> **The GSP Revelation:**  
> Since **$720 > $400**, Firm A earns nearly **double the profit** by strategically shading its bid below Firm B!  
> In multi-slot position auctions, an advertiser will deliberately concede top position if the price discount on lower positions exceeds the volume sacrifice.

### Locally Envy-Free (Symmetric) Nash Equilibrium in GSP
Because truthful bidding fails, search ad markets settle into a **Locally Envy-Free Equilibrium**, where no advertiser wishes to swap positions and payments with the advertiser ranked directly above or below them:
$\alpha_i (v_i - p_i) \ge \alpha_{i-1} (v_i - p_{i-1})$
$\alpha_i (v_i - p_i) \ge \alpha_{i+1} (v_i - p_{i+1})$

---

## 6. High-Stakes Spectrum Auctions: Simultaneous Multi-Round Ascending (SMRA)

When the US Federal Communications Commission (FCC) and European telecoms regulators auctioned billions of dollars in 3G, 4G, and 5G radio spectrum, single-item auctions failed due to **exposure risk**:
- Region A alone is worth $100M. Region B alone is worth $100M.
- Regions A and B together are worth **$300M** due to network roaming economies (super-additivity / complementarity).
- In sequential or sealed auctions, a carrier bidding aggressively on Region A might lose Region B, ending up with stranded capital and severe financial distress.

### The SMRA Mechanism (Milgrom-Wilson-McAfee):
1. **Simultaneous Bidding:** All spectrum licenses nationwide are open for bidding at the exact same time.
2. **Multiple Continuous Rounds:** Bidding proceeds in discrete rounds; after each round, standing high bids and identity codes are disclosed.
3. **Activity Rules:** To prevent bidders from "sniping" in final rounds, bidders must remain active across a minimum percentage of spectrum eligibility in every round or permanently lose eligibility.
4. **Combinatorial Clock Extensions:** Package bidding allows operators to place all-or-nothing bids on national bundles, eliminating exposure risk.

---

## 7. The 4-Question Auction Diagnostic Framework

Before designing or participating in any corporate allocation mechanism, execute this 4-step diagnostic checklist:

```
┌────────────────────────────────────────────────────────────────────────┐
│               EXECUTIVE AUCTION DESIGN DIAGNOSTIC MATRIX               │
├────────────────────────────┬───────────────────────────────────────────┤
│ 1. Information Structure   │ Is valuation Private (own cost) or        │
│                            │ Common (shared resale/reserves)?          │
├────────────────────────────┼───────────────────────────────────────────┤
│ 2. Core Market Risk        │ Is the bigger risk Winner's Curse         │
│                            │ (overpaying) or Cartel Collusion (fraud)? │
├────────────────────────────┼───────────────────────────────────────────┤
│ 3. Mechanism Selection     │ • If Winner's Curse: Use OPEN English     │
│                            │ • If Cartel / Collusion: Use SEALED FPSB  │
├────────────────────────────┼───────────────────────────────────────────┤
│ 4. Safeguards & Reserves   │ Set r* = V_max / 2; use activity rules,   │
│                            │ anonymous bidding IDs & multi-unit logic. │
└────────────────────────────┴───────────────────────────────────────────┘
```

---

## 8. Five Core Mathematical Takeaways for Class 9

1. **Common-Value Rationality:**  
   $\text{Optimal Bid } b^*(s_i) = \mathbb{E}[V \mid s_i = \max_{j} s_j] < s_i$
2. **Cartel Breakdown in Sealed Auctions:**  
   In sealed-bid first-price auctions, the defection gain $\Delta \Pi = V - b_{\text{cartel}} > 0$ is realized immediately with zero real-time retaliation, making bidding rings unstable.
3. **Optimal Reserve Price (Uniform IPV):**  
   $r^* = \frac{V_{\max} + v_0}{2}$
4. **GSP Position Payoff:**  
   $\Pi_i = \alpha_i (v_i - b_{i+1})$
   (Truthful bidding is strictly dominated when position click differentials create price-volume arbitrage).
5. **Milgrom-Weber Linkage Theorem:**  
   $\mathbb{E}[\text{Revenue}_{\text{English}}] \ge \mathbb{E}[\text{Revenue}_{\text{Second-Price}}] \ge \mathbb{E}[\text{Revenue}_{\text{First-Price}}]$
   under common values with affiliated signals.


---

# Course Recap: Bargaining & Negotiation — Surplus, Patience, and Deal Structure (Class 10)

**Course:** Business Game Theory & Strategic Negotiation  
**Instructor:** Prof. Chiu Yu Ko  
**Deck Size:** 31 Slides (19 Core Concepts + 12 Supplementary Deep Dives)

---

## 1. Executive Summary & Class 9 to Class 10 Transition

In **Class 9 (Auction Theory)**, the central design problem involved one seller and many potential buyers competing through structured allocation rules under private information. The mechanism chose the winner, and bidder strategy focused on bidding functions, winner's curse mitigation, and entry barriers.

In **Class 10 (Bargaining & Value Division)**, the strategic setting fundamentally shifts:
* **Identified Counterparties:** Rather than facing anonymous bidders, two or more identified parties sit across the table.
* **Cooperative Surplus Creation:** Value is realized if and only if an agreement is reached; failure yields disagreement payoffs (BATNAs).
* **Bilateral Distributional Conflict:** The game focuses on *how* cooperative gains are divided, which party captures the majority of the surplus, and how non-price deal structuring can expand the total pie.

---

## 2. Opening Thought Experiment: The HK$100M Division

Suppose a cutting-edge AI software developer and an enterprise banking consortium can jointly generate **HK$100M** of incremental economic value if they partner. If negotiations fail, both parties walk away with zero.
* *Question:* Should they simply split the money 50–50?
* *Strategic Insight:* While a 50–50 split feels intuitively "fair", real bargaining outcomes depend on:
  1. Outside options (BATNA / disagreement payoffs),
  2. Relative patience and cash runway (discount factor $\delta$),
  3. The institutional rules governing offers and counteroffers (who holds the proposal agenda).

---

## 3. Core Terminology & Formal Setup

| Strategic Variable | Symbol | Definition & Managerial Meaning |
| :--- | :---: | :--- |
| **Total Cooperative Surplus** | $F$ | Total economic value created if mutual agreement is executed. |
| **Disagreement Payoffs** | $d = (d_1, d_2)$ | Fallback payoffs received by Player 1 and Player 2 if talks collapse permanently. |
| **Net Cooperative Surplus** | $F - (d_1 + d_2)$ | Incremental gain created by cooperating over and above outside options. |
| **Discount Factor** | $\delta \in (0, 1)$ | Per-round patience measure ($\delta = \frac{1}{1 + r}$), reflecting time value of money, cost of delay, and risk of deal breakdown. |
| **Bargaining Weights** | $\alpha, 1 - \alpha$ | Relative institutional power, negotiation skill, or urgency. |

---

## 4. The Axiomatic Benchmark: Nash Bargaining Solution (1950)

In static cooperative game theory, John Nash proved that any division satisfying four axioms (**Pareto Efficiency**, **Symmetry**, **Invariance to Equivalent Utility Representations**, and **Independence of Irrelevant Alternatives**) uniquely maximizes the **Nash Product**:

$$\max_{x_1, x_2} (x_1 - d_1)^\alpha (x_2 - d_2)^{1 - \alpha} \quad \text{subject to } x_1 + x_2 = F, \; x_1 \ge d_1, \; x_2 \ge d_2$$

### Equal Bargaining Power ($\alpha = 0.5$)
When parties possess equal bargaining strength:
$$x_1^* = d_1 + \frac{F - d_1 - d_2}{2}, \qquad x_2^* = d_2 + \frac{F - d_1 - d_2}{2}$$

**Managerial Rule:** Each party first guarantees their disagreement payoff ($d_i$), and the remaining net surplus is split evenly 50–50.  
*Strategic Implication:* Improving your outside option ($d_1 \uparrow$) transfers value directly to you on a dollar-for-dollar basis from the baseline, while continuing to divide the remaining pie equally.

---

## 5. Non-Cooperative Dynamics: Finite Alternating Offers & Backward Induction

Static benchmarks do not explain *how* offers unfold in real time. We analyze alternating-offer games using **backward induction**:

### 1-Round Game: The Ultimatum Game ($T = 1$)
* Player 1 makes a single "take-it-or-leave-it" proposal.
* Player 2 accepts any $x_2 > 0$ because rejecting yields 0.
* **Equilibrium:** Player 1 captures the entire surplus: $(x_1^* = F, \; x_2^* = 0)$. Extreme first-mover power.

### 2-Round Game ($T = 2$)
* If Round 2 is reached, Player 2 makes the final proposal and captures $F$.
* In Round 1, Player 2 discounts this future value to $\delta_2 F$.
* Player 1 must offer Player 2 at least $\delta_2 F$ to secure acceptance in Round 1.
* **Round 1 Equilibrium:**
  $$x_1^* = F(1 - \delta_2), \qquad x_2^* = \delta_2 F$$
* *Insight:* Counteroffer power gives Player 2 significant leverage, especially when Player 2 is patient ($\delta_2 \to 1$).

### 3-Round Game ($T = 3$)
* Round 3 belongs to Player 1 ($F$).
* Round 2: Player 2 offers Player 1 $\delta_1 F$ and keeps $F(1 - \delta_1)$.
* Round 1: Player 1 offers Player 2 $\delta_2 [F(1 - \delta_1)]$ and keeps:
  $$x_1^* = F [1 - \delta_2(1 - \delta_1)] = F [1 - \delta_2 + \delta_1 \delta_2]$$
* If $\delta_1 = \delta_2 = \delta$, this yields $x_1^* = F(1 - \delta + \delta^2)$.

---

## 6. The Non-Cooperative Foundation: Rubinstein Bargaining (1982)

What if negotiations can continue indefinitely without an artificial deadline? Ariel Rubinstein solved the infinite-horizon alternating-offers game.

### The Stationarity Equations
In subgame perfect equilibrium with discount factors $\delta_1, \delta_2 \in (0, 1)$:
* Whenever Player 1 proposes, Player 1 must offer Player 2 their continuation payoff: $x_2^* = \delta_2 y_2^*$, where $y_2^*$ is Player 2's share when Player 2 proposes.
* By stationarity and subgame perfection:
  $$x_1^* = 1 - \delta_2 x_2^* \quad \text{and} \quad x_2^* = 1 - \delta_1 x_1^*$$

### Unique Subgame Perfect Equilibrium (SPE)
Solving the simultaneous equations yields:
$$x_1^* = \frac{1 - \delta_2}{1 - \delta_1 \delta_2}, \qquad x_2^* = \frac{\delta_2(1 - \delta_1)}{1 - \delta_1 \delta_2}$$

### Symmetric Patience Case ($\delta_1 = \delta_2 = \delta$)
$$x_1^* = \frac{1}{1 + \delta}, \qquad x_2^* = \frac{\delta}{1 + \delta}$$

### Two Profound Properties:
1. **Convergence to Nash 50–50:** As the delay between offer rounds shrinks to zero ($\delta \to 1$):
   $$\lim_{\delta \to 1} x_1^* = \frac{1}{2}, \qquad \lim_{\delta \to 1} x_2^* = \frac{1}{2}$$
   Rubinstein provided the micro-founded non-cooperative proof that Nash's 50–50 axiomatic split is the natural limit of frictionless alternating bargaining!
2. **First-Mover Advantage:** For any $\delta < 1$, $\frac{1}{1 + \delta} > \frac{\delta}{1 + \delta}$. The party who initiates the first credible proposal earns a structural premium that diminishes as rounds accelerate.

---

## 7. Package Trades Beyond a Fixed Pie

### The Single-Issue Trap
When parties negotiate over a single variable (e.g., price per share or wholesale rate), negotiations are zero-sum: every dollar gained by the buyer is a dollar lost by the seller.

### Multi-Attribute Surplus Expansion
Real agreements involve multidimensional packages where parties have asymmetric valuations and costs:
* **Territorial Exclusivity:** High value to the distributor, modest opportunity cost to the producer.
* **Payment Velocity:** Cash-strained startups place immense value on milestone advances, while liquid conglomerates incur negligible financing cost.
* **Co-Marketing Commitments & IP Licensing:** Create super-additive demand synergies.

By trading across issues, parties expand the frontier from $F_{\text{fixed}}$ to $F_{\text{expanded}}$, turning a bitter impasse into a value-maximizing win-win.

---

## 8. The Five-Part Negotiation Canvas

| Canvas Dimension | Analytical Question | Strategic Implementation |
| :--- | :--- | :--- |
| **1. Cooperative Surplus ($F$)** | What total value is unlocked if we work together? | Quantify joint synergies, cost savings, and incremental revenue. |
| **2. Static Benchmark** | What is the Nash 50–50 reference division? | Benchmark against BATNA floors: $d_i + \frac{F - d_1 - d_2}{2}$. |
| **3. Offer Process** | Who proposes first, and what are relative discount rates ($\delta_i$)? | Protect against countdown pressure; avoid showing urgency or tight cash runways. |
| **4. Deal Package** | Which non-price terms expand total value? | Bundle exclusivity, payment speed, governance rights, and IP usage. |
| **5. Assumptions & Safeguards** | What uncertainties threaten deal performance? | Implement earnout clauses, escrow accounts, milestone audits, and liquidated damages. |

---

## 9. Comprehensive Case Study: Fintech Startup vs. Regional Bank

* **Context:** A Hong Kong fintech developer (Player 1) with an innovative cross-border payment gateway negotiates an equity investment and commercial distribution license with a tier-1 regional commercial bank (Player 2).
* **The Valuation Dilemma:** Total joint economic value is estimated at HK$100M.
* **Asymmetric Patience:**
  * The Fintech has only 3 months of operating cash runway remaining ($\delta_1 = 0.50$).
  * The Bank holds billions in reserves and suffers no liquidity urgency ($\delta_2 = 0.95$).
* **Rubinstein Division:**
  $$x_1^* = \frac{1 - 0.95}{1 - (0.50 \times 0.95)} = \frac{0.05}{0.525} \approx 9.5\% \quad (\text{HK\$9.5M})$$
  $$x_2^* \approx 90.5\% \quad (\text{HK\$90.5M})$$
  Because the startup cannot afford to walk away or prolong negotiations, the bank extracts over 90% of the joint surplus.
* **The Deal Restructuring Solution:**
  Instead of selling common equity under distressed runway pressure, the founder proposes:
  1. **Bridge Loan with Warrants:** Immediate HK$10M working capital line to extend runway ($\delta_1 \uparrow 0.90$).
  2. **Staged Milestones:** Valuation pegged to transaction volume targets over 18 months.
  3. **Non-Exclusive Regional Rights:** Founder retains rights to license in ASEAN and Europe.

---

## 10. Supplementary Technical Distinctions (Slides 21–31)

### BATNA vs. Disagreement Point vs. Reservation Price vs. Aspiration
* **BATNA (Best Alternative to a Negotiated Agreement):** The specific real-world course of action taken if no deal is made (e.g., partnering with a secondary bank).
* **Disagreement Point ($d$):** The quantified net present value utility of that BATNA in game-theoretic payoff terms.
* **Reservation Price ($RP$):** The absolute walk-away threshold (the worst deal acceptable before triggering BATNA).
* **Aspiration Level:** The ambitious yet realistic target outcome used to anchor opening proposals.

### Zone of Possible Agreement (ZOPA)
A deal is possible if and only if Buyer's Reservation Price ($RP_B$) exceeds Seller's Reservation Price ($RP_S$):
$$\text{ZOPA} = [RP_S, \; RP_B]$$
If $RP_S > RP_B$, the ZOPA is empty ($\emptyset$), and no contract can be signed without restructuring parameters.

### Five Common Negotiation Pitfalls
1. **The Fixed-Pie Bias:** Assuming the other party's gain is strictly your loss.
2. **Revealing Impatience:** Allowing the counterparty to discover your financing deadline or weak cash runway.
3. **Failing to Improve BATNA:** Entering negotiations before cultivating credible outside options.
4. **Anchor Neglect:** Allowing the other side's extreme opening offer to frame the perceived ZOPA.
5. **Contractual Blindness:** Neglecting post-agreement execution risks and omitting protective milestone safeguards.


---

# Class 11: Asymmetric Information — Adverse Selection, Moral Hazard, Signalling, and Screening

**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Instructor:** Prof. Chiu Yu Ko  
**Deck Size:** 28 Slides (20 Main Slides + 8 Supplementary Slides)

---

## 1. Executive Summary & Transition from Class 10 to Class 11

In **Class 10 (Bargaining & Negotiation)**, counterparties knew the structure of the surplus, their outside options, and patience levels, and focused on dividing value via offers and packages. 

In **Class 11 (Asymmetric Information)**, we uncover a deeper friction that precedes value division: **what if one side knows something relevant that the other side cannot observe?**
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

---

# Course Conclusion & Executive Synthesis (Class 12)
**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Scope:** Unifying Classes 1–12 into a Cohesive Boardroom Operating System  
**Core Maxim:** *"Diagnose the strategic architecture before selecting the model—and audit how every remedy changes incentives elsewhere."*

---

## 1. Executive Summary: The Three-Phase Course Arc (Classes 1–12)

Across Classes 1 through 12, every competitive dilemma, pricing dispute, capacity race, auction tender, negotiation, and incentive contract maps onto one unified executive progression:

1. **Phase I — Map the Game (Classes 1–4):** Establish the formal anatomy of strategic interaction (*Players, Actions, Payoffs, Timing, and Information*). Diagnose before modeling (C1), identify dominant strategies and Prisoner's Dilemma traps (C2), solve sequential game trees via backward induction and credibility tests (C3), and analyze simultaneous best responses, IESDS, pure Nash equilibria, and Cournot vs. Bertrand oligopoly (C4).
2. **Phase II — Shape Behavior (Classes 5–7):** Alter rival expectations when baseline pure-strategy equilibria cycle or destroy value. Deploy deliberate unpredictability via the Cross-Player Indifference Principle (C5), invest in prior, observable, costly-to-reverse commitments $K$ to turn threats into deterrence (C6), and harness the shadow of the future $\delta \ge \delta^* = \frac{T-R}{T-P}$ with calibrated forgiveness in noisy repeated markets (C7).
3. **Phase III — Design Deals & Information (Classes 8–11):** Engineer the economic rules of allocation, value division, and trust. Select optimal bidding strategies and avoid the Winner's Curse (C8), design Myerson reserves, anti-collusion sealed tenders, GSP ad rules, and SMRA spectrum bundles (C9), divide bilateral cooperative surplus via BATNA, Rubinstein patience $\delta$, and multi-issue packages (C10), and resolve ex-ante Adverse Selection vs. ex-post Moral Hazard via costly signalling, screening menus, and balanced monitoring (C11).
4. **Capstone Integration (Class 12):** Connect multi-stage strategic problems across phases, run Second-Order Incentive Audits, redesign broken games via PARTS, and execute disciplined open-book case analyses.

---

## 2. Five-Gate Master Game-Selection Diagnostic Tree

Before writing a single equation, pass every business problem through five sequential gates:

```
Gate 1 · Timing?       --> Simultaneous (Normal-Form Matrix) vs. Sequential (Extensive-Form Tree + Backward Induction)
Gate 2 · Horizon?      --> One-Shot vs. Indefinitely Repeated (Discount Factor δ vs. Trigger Threshold δ*)
Gate 3 · Stability?    --> Dominance / IESDS / Pure Nash vs. Cycling Best Responses (Mixed Indifference p*, q*)
Gate 4 · Mechanism?    --> Competitive Bidding (FPA / Vickrey / GSP / SMRA) vs. Bilateral Split (Nash / Rubinstein)
Gate 5 · Information?  --> Symmetric Facts vs. Ex-Ante Hidden Type (Adverse Selection) vs. Ex-Post Hidden Action (Moral Hazard)
```

---

## 3. Master Formula & Equilibrium Ledger (Classes 1–12)

| Class | Core Domain | Governing Formula / Condition | Managerial Discipline |
| :---: | :--- | :--- | :--- |
| **C1** | Foundations & Diagnosis | $p^* = \frac{\text{Loss}}{\text{Gain} + \text{Loss}}$ (break-even rival passivity) | Diagnose timing and rival reactions before trusting standalone DCF. |
| **C2** | Intro & Dilemmas | $u_i(D, s_{-i}) > u_i(C, s_{-i}) \implies (D, D)$ | Escaping price-war traps requires changing payoffs or horizon. |
| **C3** | Sequential Trees | $\max_{a_1} u_1(a_1, BR_2(a_1))$ via Backward Induction | Ignore empty bluff threats that fail the rival's subgame payoff check. |
| **C4** | Simultaneous & Oligopoly | $s_i^* \in BR_i(s_{-i}^*)$; $P_{\text{Mon}} > P_{\text{Cournot}} > P_{\text{Bertrand}} = MC$ | Prune dominated options via IESDS; differentiate to evade Bertrand collapse. |
| **C5** | Mixed Strategies | $E[u_{-i}(A \mid p^*)] = E[u_{-i}(B \mid p^*)]$ | Solve YOUR mix probability using the OTHER player's payoffs. |
| **C6** | Strategic Commitment | $u_{\text{Fight}}(K) > u_{\text{Accom}}(K)$ and $\pi_{\text{Deter}} - K > \pi_{\text{Share}}$ | Commitment works only if prior, observable, irreversible, and net-positive. |
| **C7** | Repeated Games | $\delta \ge \delta^* = \frac{T - R}{T - P}$; asymmetric $\delta \ge \max(\delta_1^*, \delta_2^*)$ | Weakest-link patience bounds tacit collusion; noisy signals need forgiveness. |
| **C8** | Auctions I | $b^*_{SPA}(v) = v$; $b^*_{FPA}(v) = \frac{n-1}{n}v$; $\mathbb{E}[R] = \frac{n-1}{n+1}V_{\max}$ | Shade in First-Price; bid true value in Vickrey; condition common-value bids. |
| **C9** | Auctions II & Ads | Myerson reserve $r^* = \frac{V_{\max} + v_0}{2}$; GSP envy-free band | Sealed FPA destabilizes bidding rings; SMRA mitigates bundle exposure. |
| **C10** | Bargaining & Deals | $x_1^* = d_1 + \alpha(F - d_1 - d_2)$; Rubinstein $x_1^* = \frac{1-\delta_2}{1-\delta_1\delta_2}$ | Split NET surplus above BATNA; lengthen runway; bundle multi-issue trades. |
| **C11** | Asymmetric Information | Spence Separating IC: $c_H \le p_H - p_L \le c_L$ | Separate hidden type (before) vs. hidden action (after); audit side effects. |
| **C12** | Executive Synthesis | Stage-by-stage equilibrium + Second-Order Incentive Audit | Verify that solving one stage does not trigger distortion in the next. |

---

## 4. The 12-Class Assumption-Reversal Table

Every game-theoretic recommendation is conditional. Memorize the exact structural shift that flips each model's conclusion:

| Class | Baseline Prediction | Critical Assumption That Flips the Conclusion |
| :---: | :--- | :--- |
| **C1** | Standalone DCF endorses price cut / entry | Rival observes move and has a strictly dominant retaliatory response |
| **C2** | Both firms defect in Prisoner's Dilemma | Capacity limits, brand differentiation, or loyalty raise $R > T$ |
| **C3** | Early mover captures First-Mover Advantage | High demand/tech uncertainty makes waiting & learning outweigh preemption |
| **C4** | Bertrand duopoly collapses price to $MC$ | Capacity constraints (Kreps–Scheinkman), switching costs, or horizontal differentiation |
| **C5** | Raising your Monday payoff increases your Monday mix | Cross-player indifference: YOUR mix $p^*$ stays unchanged; RIVAL defends Monday harder |
| **C6** | Capacity commitment $K$ profitably deters entry | Demand collapse lowers $\pi_M - K < \pi_{\text{Share}}$, or irrational entry triggers costly war |
| **C7** | Grim Trigger sustains collusion for $\delta \ge 1/3$ | 1-period detection lag jumps threshold to $\delta \ge \sqrt{1/3} \approx 0.577$; noise triggers accidental wars |
| **C8** | Revenue Equivalence across FPA, SPA, English, Dutch | Risk aversion (FPA > SPA), affiliated common values (English > FPA via Linkage Principle), or asymmetry |
| **C9** | Truthful bidding is dominant in Second-Price auctions | Multi-slot GSP breaks truthfulness; shading into Slot 2 can raise advertiser surplus |
| **C10** | Outside offer $d_1$ always raises Rubinstein share | Outside-Option Principle: $d_1$ has **zero effect** unless $d_1$ exceeds endogenous Rubinstein payout |
| **C11** | Costly warranty separates high quality from low quality | If $c_L < \Delta P$, weak types profitably imitate (pooling); zero deductible triggers buyer moral hazard |
| **C12** | Optimizing one stage maximizes firm value | Cross-stage spillovers (e.g., aggressive auction overbidding shrinks post-win runway $\delta$ in supplier bargaining) |

---

## 5. Worked Cross-Course Capstone: Enterprise AI Cloud Launch

An enterprise AI vendor (**ApexAI**) prepares to launch an industrial copilot platform across three coupled strategic stages:

1. **Stage 1 — Overcoming Buyer Skepticism (Class 11, Spence Signalling):**  
   ApexAI has engineered a low-outage architecture ($q_H = 10\%$ SLA breach probability), while cheap wrapper clones fail $q_L = 55\%$ of the time. Enterprise buyers value verified high reliability at $p_H = \$30\text{M}$ and low reliability at $p_L = \$12\text{M}$ (premium $\Delta P = \$18\text{M}$). ApexAI proposes a binding **$\$40\text{M}$ Downtime Penalty SLA**:
   - ApexAI expected liability: $c_H = 0.10 \times \$40\text{M} = \$4\text{M}$ (net gain $+\$14\text{M}$).
   - Wrapper clone expected liability: $c_L = 0.55 \times \$40\text{M} = \$22\text{M}$ (net loss $-\$4\text{M}$).
   - **Check:** $\$4\text{M} \le \$18\text{M} \le \$22\text{M}$ holds cleanly $\implies$ **Separating Equilibrium**.

2. **Stage 2 — Post-Launch Cloud Duopoly Discipline (Class 7, Repeated Games):**  
   Once separated, ApexAI competes quarterly against one enterprise rival with stage payoffs $R = \$12\text{M}$ (Maintain), $T = \$15\text{M}$ (Undercut), $P = \$8\text{M}$ (Price War), and industry discount factor $\delta = 0.72$:
   - Standard Grim Trigger: $\delta^* = \frac{15 - 12}{15 - 8} = \frac{3}{7} \approx 0.429 \le 0.72$ (sustainable).
   - **Stress Test (Noisy Churn $\to$ Forgiving 2-Quarter Punishment $L = 2$):** Cooperation survives a bounded 2-quarter price war iff $T - R \le (\delta + \delta^2)(R - P) \implies 3 \le 4(\delta + \delta^2) \implies \delta^2 + \delta - 0.75 \ge 0 \implies \delta \ge 0.50$. Since $0.72 > 0.50$, ApexAI should adopt a forgiving 2-quarter punishment instead of brittle eternal Grim Trigger!

3. **Stage 3 — Second-Order Incentive Audit (Classes 11 & 12):**  
   A zero-deductible $\$40\text{M}$ SLA creates **Ex-Post Buyer Moral Hazard** — enterprise IT teams may push unvalidated custom prompts onto production clusters, lifting outage claims from $10\%$ to $30\%$ (tripling ApexAI's cost from $\$4\text{M}$ to $\$12\text{M}$).  
   **Contractual Fix:** Add telemetry-verified root-cause attribution (excluding client-side misconfiguration) plus a **$\$4\text{M}$ SLA deductible** (net payout $W_{\text{net}} = \$36\text{M}$). Re-verify separation:
   $$c_H' = 0.10 \times \$36\text{M} = \$3.6\text{M} \le \$18\text{M} \le c_L' = 0.55 \times \$36\text{M} = \$19.8\text{M}$$
   Separation stays intact while buyer carelessness is neutralized.

---

## 6. Changing the Game: The PARTS Value-Net Quick Reference

When solving the existing game produces an unattractive equilibrium, apply Brandenburger & Nalebuff's **PARTS** levers to redesign the structure:

| PARTS Lever | Core Question | Course Toolkit Link |
| :--- | :--- | :--- |
| **P — Players** | Should we invite a complementor, pay a strong bidder to enter, or deter a rival? | Entry deterrence (C6), bidder recruitment (C9), BATNA rivals (C10) |
| **A — Added Values** | How can we widen our unique value contribution or shrink a rival's? | Differentiation to escape Bertrand (C4), verified quality signals (C11) |
| **R — Rules** | Can we rewrite auction payment rules, contract clauses, or SLA terms? | FPA vs. Vickrey, Myerson reserves, SMRA (C8–C9), screening menus (C11) |
| **T — Tactics** | How do we shape rival perceptions through credibility or surprise? | Mixed unpredictability (C5), irreversible commitment $K$ (C6), signalling (C11) |
| **S — Scope** | Should we link separate markets, periods, or negotiation issues together? | Multi-period repetition (C7), multi-issue package bargaining (C10) |

---

## 7. Five Cross-Course Integration Principles

1. **Commitment Without Credibility Fails (C3 + C6):** Never announce aggressive capacity or pricing threats unless a visible, costly-to-reverse action shifts your future marginal payoff curve.
2. **Patience $\delta$ Rules Both Markets and Deal Tables (C7 + C10):** The same discount factor $\delta$ that stabilizes long-run tacit discipline in repeated duopolies governs whether you capture $10\%$ or $90\%$ of bilateral M&A surplus.
3. **Price Changes Participation and Information (C8 + C9 + C11):** In common-value auctions (Winner's Curse) and hidden-quality markets (Lemons), winning or lowering price shifts the conditional quality of who stays in the pool.
4. **Transparency Cuts Both Ways (C7 + C8 + C9):** Open ascending auctions aggregate information (reducing the Winner's Curse) yet help bidding rings police defectors; fast price transparency stabilizes repeated pricing yet lowers surprise.
5. **Every Remedy Creates a Secondary Incentive (C6 + C7 + C11):** High collateral excludes asset-poor good borrowers; generous warranties trigger buyer carelessness; strict output bonuses invite metric gaming. Always complete a Second-Order Incentive Audit before signing off.

---

## 8. Open-Book Final Exam Execution Playbook

1. **First 60 Seconds — Five-Gate Triage:** Circle timing (matrix vs. tree), horizon (one-shot vs. repeated), equilibrium type (pure vs. mixed), mechanism (auction vs. bargain), and information gap (hidden type vs. hidden action) before touching your calculator.
2. **Mandatory Algebraic Self-Checks:**
   - *Mixed strategies (C5):* Confirm $0 < p^*, q^* < 1$ and substitute back to verify equal expected payoffs.
   - *Commitment (C6):* Check **both** post-entry credibility ($u_{\text{Fight}} > u_{\text{Accom}}$) **and** net profitability ($\pi_{\text{Deter}} - K > \pi_{\text{Share}}$).
   - *Repeated games (C7):* Check every asymmetric player separately ($\delta \ge \max(\delta_1^*, \delta_2^*)$).
   - *Bargaining (C10):* Subtract BATNAs before splitting ($d_1 + \alpha(F - d_1 - d_2)$) and verify whether outside options bind in Rubinstein.
   - *Signalling (C11):* Check **both** inequalities of $c_H \le \Delta P \le c_L$ — never check only the high type!
3. **The 5-Line Executive Memo Closing Standard:**  
   *(1) Strategic Architecture $\to$ (2) Baseline Equilibrium Failure $\to$ (3) Quantified Recommended Mechanism $\to$ (4) Second-Order Incentive Safeguard $\to$ (5) Exact Parameter Flip / Boundary Condition.*
