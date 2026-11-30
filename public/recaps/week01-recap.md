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
