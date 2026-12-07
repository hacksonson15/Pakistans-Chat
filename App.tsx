/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export default function App() {
  return (
    <main className="w-screen h-dvh bg-[#080b18] overflow-hidden">
      <iframe
        src="/pakistans-chat/index.html"
        title="Pakistans Chat"
        allow="microphone; fullscreen"
        className="w-full h-full border-0 block"
      />
    </main>
  );
}
