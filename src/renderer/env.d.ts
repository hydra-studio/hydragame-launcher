export {}
declare global {
  interface Window {
    launcher: { minimize(): void; close(): void }
  }
}
