# Course Recap: Auctions II — Mechanism Design, Collusion & Ad Auctions (Week 8)

**Course:** Game Theory for Business Strategy (商業策略博弈論)  
**Course Level:** Executive Master & MBA  
**Academic Term:** Semester 2026–27 Term 1  
**Motto:** *"How Smart Auction Design Stops Companies from Overpaying or Cheating."*  
**Instructor:** Prof. Chiu Yu Ko, CUHK Business School  

---

## 1. Executive Summary & The Transition from Week 7 to Week 8

| Dimension | Week 7: Auctions I (Bidding Fundamentals) | Week 8: Auctions II (Mechanism Design & Market Failures) |
| :--- | :--- | :--- |
| **Perspective** | **The Bidder's Strategy:** Given fixed rules, how should I shade or reveal my valuation? | **The Designer's / Seller's Strategy:** How do I construct rules to prevent market failure and maximize revenue? |
| **Core Market Failures** | Misjudging bid shading; naive bidding in second-price vs first-price | **The Winner's Curse** (overpaying) & **Collusion / Bid-Rigging** (cheating) |
| **Mechanisms Explored** | 4 Canonical Single-Item Formats (FPSB, SPSB, English, Dutch) | Reserve Prices, Cartel Breakers, GSP (Search Ads), Combinatorial Spectrum (SMRA) |
| **Core Principle** | *Bids map into allocations and payments.* | *Smart mechanism design aligns private incentives with market efficiency.* |

In Week 7, we analyzed how rational bidders behave within given auction environments. Week 8 shifts to the perspective of the **Mechanism Designer** (the corporate procurement director, the government treasury selling spectrum, or the digital ad platform monetizing billions of search queries). 

When designing high-stakes allocation systems, standard textbook assumptions frequently break down:
1. **Common-value uncertainty** leads naive winners to bankruptcy (**The Winner's Curse**).
2. **Coordinated bidders** secretly form cartels to suppress prices (**Bid-Rigging Rings**).
3. **Multi-unit allocations** (like Google search ads) violate single-item truthful bidding rules.

Smart auction design engineers the rules of the game so that competition thrives, cartels collapse from within, and assets are allocated to their highest-value uses.

---

## 2. Market Failure #1: The Winner's Curse & Information Revelation

### The Core Problem in Common-Value Assets
In common-value auctions (oil drilling leases, commercial real estate redevelopment, mineral exploration, corporate takeover targets, 5G spectrum), the asset has a shared underlying economic value $V^*$, but no bidder knows it with certainty. Instead, each bidder receives an imperfect, noisy private estimate:
$$s_i = V^* + \epsilon_i$$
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
  $$\Pr(\text{Sale}) = 1 - F(r) = 1 - \frac{r}{V_{\max}} = \frac{V_{\max} - r}{V_{\max}}$$
- The seller's expected revenue is:
  $$\mathbb{E}[R(r)] = r \cdot \Pr(\text{Sale}) = r \cdot \left(1 - \frac{r}{V_{\max}}\right) = r - \frac{r^2}{V_{\max}}$$
- Taking the first-order condition with respect to $r$:
  $$\frac{d\mathbb{E}[R]}{dr} = 1 - \frac{2r}{V_{\max}} = 0 \implies \mathbf{r^* = \frac{V_{\max}}{2}}$$

### General Myerson Optimal Reserve Formula:
If the seller's own opportunity cost is $v_0$ and buyer valuations follow distribution $F(v)$ with density $f(v)$:
$$r^* - \frac{1 - F(r^*)}{f(r^*)} = v_0$$

#### Surprising Economic Insights:
1. **The optimal reserve price is strictly higher than the seller's valuation:** Even if the seller values an item at $v_0 = 0$, setting $r^* > 0$ is optimal because the price uplift on successful sales outweighs the probability of leaving the item unsold.
2. **The optimal reserve price is independent of the number of bidders ($n$):** In symmetric IPV environments, $r^*$ depends only on the distribution of valuations and the seller's cost, not on how many bidders enter!

---

## 5. Multi-Unit & Digital Ad Auctions: Generalized Second Price (GSP)

In the digital economy, the largest auctions in human history do not sell single antiques; they allocate **sponsored search engine advertising slots** (Google, Bing, Amazon) and programmatic display banners.

### The Generalized Second Price (GSP) Mechanism
In a search keyword query, there are $K$ ad positions with decreasing click-through rates (CTR):
$$\alpha_1 > \alpha_2 > \dots > \alpha_K > 0$$
- Advertisers submit per-click bids: $b_1 > b_2 > b_3 > \dots$
- **Allocation Rule:** The highest bidder receives Slot 1, the 2nd highest receives Slot 2, down to Slot $K$.
- **Payment Rule (Generalized Second Price):** Winning advertisers do NOT pay their own bid. Instead, each winning advertiser pays the bid of the competitor ranked immediately below them:
  - For any slot $i < K$, the price per click paid by the advertiser in Slot $i$ is:
    $$p_i = b_{i+1} \quad (\text{per click})$$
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
$$\alpha_i (v_i - p_i) \ge \alpha_{i-1} (v_i - p_{i-1})$$
$$\alpha_i (v_i - p_i) \ge \alpha_{i+1} (v_i - p_{i+1})$$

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

## 8. Five Core Mathematical Takeaways for Week 8

1. **Common-Value Rationality:**  
   $$\text{Optimal Bid } b^*(s_i) = \mathbb{E}[V \mid s_i = \max_{j} s_j] < s_i$$
2. **Cartel Breakdown in Sealed Auctions:**  
   In sealed-bid first-price auctions, the defection gain $\Delta \Pi = V - b_{\text{cartel}} > 0$ is realized immediately with zero real-time retaliation, making bidding rings unstable.
3. **Optimal Reserve Price (Uniform IPV):**  
   $$r^* = \frac{V_{\max} + v_0}{2}$$
4. **GSP Position Payoff:**  
   $$\Pi_i = \alpha_i (v_i - b_{i+1})$$
   (Truthful bidding is strictly dominated when position click differentials create price-volume arbitrage).
5. **Milgrom-Weber Linkage Theorem:**  
   $$\mathbb{E}[\text{Revenue}_{\text{English}}] \ge \mathbb{E}[\text{Revenue}_{\text{Second-Price}}] \ge \mathbb{E}[\text{Revenue}_{\text{First-Price}}]$$
   under common values with affiliated signals.
