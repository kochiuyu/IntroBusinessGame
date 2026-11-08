# Week 9: Bargaining and Negotiation — Surplus, Patience, and Deal Structure

**Course:** Business Game Theory & Strategic Negotiation (CUHK Business School)  
**Instructor:** Prof. Chiu Yu Ko  
**Deck Size:** 31 Slides (19 Core Concepts + 12 Supplementary Deep Dives)

---

## 1. Executive Summary & Week 8 to Week 9 Transition

In **Week 8 (Auction Theory)**, the central design problem involved one seller and many potential buyers competing through structured allocation rules under private information. The mechanism chose the winner, and bidder strategy focused on bidding functions, winner's curse mitigation, and entry barriers.

In **Week 9 (Bargaining & Value Division)**, the strategic setting fundamentally shifts:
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
