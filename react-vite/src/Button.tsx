/**
 * EXERCISE: Stateless Function Component
 *
 * This Button is a STATELESS component.
 *  - It does NOT own any state.
 *  - It does NOT use hooks.
 *  - It only renders what the parent passes in via `props`.
 *
 * This is the opposite of the class component in App.tsx.
 * The parent (App) tells the Button what to show and what to do on click.
 */

// TODO 1: Describe the props this Button accepts.
// Hint: we need two things from the parent:
//   - `label`: the text to show inside the button (string)
//   - `onClick`: a function to run when the button is clicked
// eslint-disable-next-line @typescript-eslint/no-empty-object-type
type ButtonProps = {
  // label: ???
  // onClick: ???
}

function Button(props: ButtonProps) {
  // TODO 2: Return a <button> JSX element that:
  //   - Shows `props.label` as its text
  //   - Calls `props.onClick` when the user clicks it
  //
  // Replace the `null` below with your JSX.
  console.log(props)
  return null
}

export default Button
