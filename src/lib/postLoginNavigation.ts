/** Sign-in ends at the public homepage; choosing a mode is a separate action. */
export function navigateAfterSignIn(navigate: (path: string, options: { replace: boolean }) => void) {
  navigate("/", { replace: true });
}