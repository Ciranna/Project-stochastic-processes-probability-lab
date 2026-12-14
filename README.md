# Homework 10 — Stochastic Processes & Probability Inequalities Lab

An interactive, browser-based educational lab implementing the three tasks of Homework 10. Written in vanilla JavaScript with Vite and automated Vitest checks.

## Assignment coverage

### 1. Geometric Brownian Motion and Ornstein–Uhlenbeck processes

- Simulate multiple independent trajectories over the same time grid.
- **GBM:** `dS = μS dt + σS dW`; exact sampled transition `S(t+Δt) = S(t) exp[(μ−σ²/2)Δt + σ√Δt Z]`.
- **OU:** `dX = θ(m−X)dt + σdW`, `θ>0`; exact sampled transition `X(t+Δt) = m + (X(t)−m)e^(−θΔt) + σ√[(1−e^(−2θΔt))/(2θ)] Z`.
- Compare sample terminal means/variances against theoretical values, and explore positivity, dispersion, and mean reversion.
- Each model uses independent Gaussian shocks; the charts have independent vertical axes, so compare qualitative behavior rather than raw line height.

### 2. Multinomial-to-Poisson limit

- Model a three-category multinomial experiment with category probabilities `(λ/n, (1−λ/n)/2, (1−λ/n)/2)`, where `0 ≤ λ ≤ n`.
- The first category count has marginal distribution `Binomial(n, λ/n)`.
- Compare its exact probability mass function with `Poisson(λ)` and visualize the shrinking distance as `n` increases with `λ` fixed.
- Includes a fixed-`k` proof of convergence in distribution and a conservative total-variation comparison with Le Cam's upper bound.
- **Scope:** the app illustrates convergence of one multinomial category's *marginal* count; it does not simulate the full joint count vector.

### 3. Markov's and Chebyshev's inequalities

- Markov: for `X ≥ 0`, `E[X] < ∞`, and `a > 0`, `P(X ≥ a) ≤ E[X]/a`.
- Chebyshev: for finite variance and `ε > 0`, `P(|X−E[X]| ≥ ε) ≤ Var(X)/ε²`.
- Contains formal indicator-based proofs, discrete sum and continuous integral arguments, and an interactive comparison of exact probabilities against theoretical upper bounds.
- Example distributions include a discrete three-point law, a continuous uniform law, and an exponential law.
- Bounds may exceed one; the plot caps them at one while reporting the uncapped theoretical result.

## Requirements

- Node.js 22 (used by the GitHub Actions workflow)
- npm

## Run locally

```bash
npm ci
npm audit
npm test
npm run build
npm run dev
```

Open the local address displayed by Vite (normally `http://localhost:5173/`).

## Automated tests

Three test suites cover the stochastic process transitions and moments, Poisson-limit computations, and the inequality examples/edge cases. The submitted project was reported to pass **56 tests** with Vitest 5.1.2. The GitHub Actions workflow reruns the tests and build on every push to `main`.

## Deploy on GitHub Pages

1. Create a GitHub repository, for example `Project-stochastic-processes-probability-lab`.
2. Push this project to its `main` branch.
3. In the repository, open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
4. Open **Actions** to watch the **Deploy Homework 10 to GitHub Pages** workflow.
5. When deployment succeeds, use the URL shown under **Settings → Pages**. For the example repository owned by `Ciranna`, it would normally be `https://ciranna.github.io/Project-stochastic-processes-probability-lab/`.

`vite.config.js` sets `base: './'`, allowing the built assets to resolve under the repository's Pages subpath. No repository secrets are required for the standard GitHub Pages workflow.

## Project structure

```text
src/main.js                 UI, interactive controls, SVG visualizations
src/style.css               Styles
src/processes.js            GBM and OU simulation and moments
src/poissonLimit.js         Binomial/Poisson PMFs and convergence metrics
src/inequalities.js         Probability and inequality calculations
tests/                      Three Vitest suites
vite.config.js              Relative asset base for Pages
.github/workflows/deploy.yml GitHub Pages CI/CD
```

## Mathematical and simulation notes

The exact transitions remove one-step time-discretization bias in the sampled laws; the continuous paths between time-grid points are not rendered. Empirical moments fluctuate because simulations use finitely many independent trajectories. The Poisson comparison is a limiting argument, not an equality at finite `n`. Markov and Chebyshev are valid upper bounds and can be loose.

## Security

Development dependencies are checked with `npm audit --audit-level=moderate` during CI. Vitest was updated to 5.1.2 following a local audit; the user reported zero vulnerabilities, 56/56 passing tests, and a successful production build.
