# Exercise: Stateful vs Stateless Components

**Time limit:** ~30 minutes
**Level:** Beginner
**Topic:** The difference between a **class component** (stateful) and a **function component** (stateless) in React.

> ⚠️ **Hooks are not allowed in this exercise.** Do NOT use `useState`, `useEffect`, or any other hook. The whole point is to see how React worked *before* hooks existed, so you can feel the difference later.

---

## 🎯 Goal

Build a small **Counter** app with three buttons:

- `+` &nbsp;→ increases the count by 1
- `-` &nbsp;→ decreases the count by 1
- `Reset` &nbsp;→ sets the count back to 0

The current count must be displayed on screen.

**Final result should look something like:**

```
Counter
Count: 3
[ + ]  [ - ]  [ Reset ]
```

---

## 🧠 The Big Idea

| Component     | File          | Type                        | Owns state? | Uses props? |
| ------------- | ------------- | --------------------------- | ----------- | ----------- |
| `App`         | `src/App.tsx` | **Class** (stateful)        | ✅ Yes       | —           |
| `Button`      | `src/Button.tsx` | **Function** (stateless) | ❌ No        | ✅ Yes       |

- **`App`** is the **smart** component. It remembers the current count and knows how to change it.
- **`Button`** is a **dumb** component. It has no memory of its own — it just renders whatever label it's given and calls whatever function it's told to call when clicked.
- The SAME `Button` component is reused THREE times with different props. That is the power of stateless components: they are reusable.

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Then open the URL Vite prints in the terminal.

---

## 📝 Your Tasks

Open the two files below and follow the numbered `TODO` comments inside them.

### 1. `src/Button.tsx` — the stateless component

Start here. This is the easier one.

- [ ] **TODO 1** — Define the `ButtonProps` type with two fields:
  - `label: string` — the text shown on the button
  - `onClick: () => void` — the function to call when clicked
- [ ] **TODO 2** — Return a `<button>` JSX element that:
  - Shows `props.label` as its text
  - Calls `props.onClick` on click

✅ **Check yourself:** The `Button` component should have NO `this`, NO `state`, and NO `setState`. It is just a function that takes props and returns JSX.

### 2. `src/App.tsx` — the stateful class component

- [ ] **TODO 1** — Describe the state shape. `AppState` should have one field: `count: number`.
- [ ] **TODO 2** — Initialize `state = { count: 0 }`.
- [ ] **TODO 3** — Implement `handleIncrement` using `this.setState(...)` to add 1 to count.
- [ ] **TODO 4** — Implement `handleDecrement` to subtract 1 from count.
- [ ] **TODO 5** — Implement `handleReset` to set count back to 0.
- [ ] **TODO 6** — Display `this.state.count` inside the `<p>Count: ...</p>`.
- [ ] **TODO 7** — Render three `<Button />` elements inside `<div className="actions">`, each wired to one of the handlers above.

✅ **Check yourself:** `App` extends `Component`. It uses `this.state` to read and `this.setState(...)` to write. It NEVER mutates `this.state` directly.

---

## 💡 Helpful Reminders

**Reading state in a class component:**
```tsx
this.state.count
```

**Updating state in a class component (the ONLY correct way):**
```tsx
this.setState({ count: this.state.count + 1 })
```
Never do `this.state.count = this.state.count + 1` — React will not re-render.

**Passing a method as a prop:**
```tsx
<Button label="+" onClick={this.handleIncrement} />
```
Notice there are **no parentheses** after `handleIncrement`. You are passing the function itself, not calling it.

---

## ✅ Done when…

1. You can click `+`, `-`, and `Reset` and the number on screen updates correctly.
2. The `Button` component file contains **no state and no hooks**.
3. The `App` component is a **`class`** that `extends Component`.
4. You reused the SAME `Button` component three times with different `label` and `onClick` props.

---

## 🤔 Reflection (answer in your head or with a classmate)

1. Where does the `count` value actually live?
2. If you click `+`, which component re-renders? Does `Button` re-render?
3. Could the `Button` component remember which one was clicked most recently? Why or why not?
4. What would break if you wrote `this.state.count = this.state.count + 1` instead of `this.setState(...)`?
