# horse-racing
# 🐎 Horse Racing Game - Test Assignment (Front-End Case Study)

## 🎯 Project Goal

Create an **interactive horse racing game**.

---

## 📌 Requirements

1. **Technologies**: allowed to use **Vue.js**
2. **Horse list generation**:
   - From **1 to 20** randomly generated horses
3. **Race schedule generation**:
   - Clicking the **"Generate"** button creates a schedule of **6 rounds**
4. **Race start**:
   - Clicking the **"Start"** button launches the races — **one round at a time**
5. **Results display**:
   - The results of each race should appear in the **"Results"** field — **sequentially**, after each round finishes
6. **Horse movement animation**
7. **Code style**:
   - Code must be **clean and scalable**, as in a production-level project

---

## 📏 Rules and Conditions

1. There must be **20 horses** in total
2. Each horse has a **unique color**
3. Each horse has a **condition score** from `1` to `100`
4. Each round features **10 random horses** from the available 20
5. There are **6 rounds**, each with a different track length:
   - **Round 1**: 1200 meters  
   - **Round 2**: 1400 meters  
   - **Round 3**: 1600 meters  
   - **Round 4**: 1800 meters  
   - **Round 5**: 2000 meters  
   - **Round 6**: 2200 meters

---

## ⚙️ Technical Expectations

1. **Vuex Store** — use for game state management
2. **Component-based approach** — the application structure should be organized using Vue components

---

## 💡 Additional Notes

- This task is an opportunity to demonstrate your approach to:
  - Component structure
  - Code organization
  - State management in complex logic

- Write **clear, well-organized code** that is scalable in the future

- **Questions are welcome** — don’t hesitate to ask if something is unclear!

---

## 🎁 Bonus

- Unit tests
- E2E tests

---

## 📜 Extra Assumptions (Inferred from Missing Details)

The races will be implemented using a **tick-based system**, where each tick:

- Rolls a dice to determine whether a horse loses some condition or gains a condition bonus
- Calculates the distance covered based on the horse’s condition, with a degree of randomness

## Project Setup

```sh
bun install
```

### Compile and Hot-Reload for Development

```sh
bun dev
```

### Type-Check, Compile and Minify for Production

```sh
bun run build
```

### Run Unit Tests with [Vitest](https://vitest.dev/)

```sh
bun test:unit
```

### Lint with [ESLint](https://eslint.org/)

```sh
bun lint
```
