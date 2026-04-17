import { Component } from 'react'
import Button from './Button'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

/**
 * EXERCISE: Stateful vs Stateless Components
 *
 * Goal: build a Counter app.
 *  - `App` is a STATEFUL class component. It owns the `count` state
 *    and the logic for changing it.
 *  - `Button` (in Button.tsx) is a STATELESS function component.
 *    It has NO state of its own — it only renders what it gets from props.
 *
 * Rules:
 *  - Do NOT use hooks (useState, etc.) in this exercise.
 *  - Only `App` is allowed to hold state.
 *  - `Button` must be reusable for all three actions below.
 *
 * Expected behavior:
 *  - A "+" button that increments count by 1
 *  - A "-" button that decrements count by 1
 *  - A "Reset" button that sets count back to 0
 *  - The current count is displayed on screen
 */

// TODO 1: Describe the shape of this component's state.
// Hint: we only need one field — a number called `count`.
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type AppState = {
  // count: ???
}

class App extends Component<object, AppState> {
  // TODO 2: Initialize state so that `count` starts at 0.
  state: AppState = {
    // count: ???,
  }

  // TODO 3: Write a method that increments `count` by 1.
  // Remember: use `this.setState(...)`. Never mutate `this.state` directly.
  handleIncrement = () => {
    // your code here
  }

  // TODO 4: Write a method that decrements `count` by 1.
  handleDecrement = () => {
    // your code here
  }

  // TODO 5: Write a method that resets `count` back to 0.
  handleReset = () => {
    // your code here
  }

  render() {
    return (
      <>
        <section id="center">
          <div className="hero">
            <img src={heroImg} className="base" width="170" height="179" alt="" />
            <img src={reactLogo} className="framework" alt="React logo" />
            <img src={viteLogo} className="vite" alt="Vite logo" />
          </div>

          <div>
            <h1>Counter</h1>
            {/* TODO 6: Display the current count from state.
                Example output: "Count: 0" */}
            <p>Count: {/* your code here */}</p>
          </div>

          {/* TODO 7: Render THREE <Button /> components below.
              Each one should receive:
                - a `label` prop  (what text to show)
                - an `onClick` prop (which method to call)

              Example:
                <Button label="+" onClick={this.handleIncrement} />
          */}
          <div className="actions">
            {/* your code here */}
          </div>
        </section>
      </>
    )
  }
}

export default App
