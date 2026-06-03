import { onMounted, onUnmounted } from 'vue';
import type { UIToSandboxMessage, SandboxToUIMessage } from '../../modules/messages';

type MessageHandler = (message: SandboxToUIMessage) => void;

const listeners = new Set<MessageHandler>();

/**
 * Sends a typed message from the UI to the sandbox.
 */
export function sendMessage(message: UIToSandboxMessage): void {
  parent.postMessage({ pluginMessage: message }, '*');
}

/**
 * Composable for communicating between the Plugin UI and the Plugin Sandbox.
 * Provides a typed `sendMessage` function and reactive `onMessage` listener.
 */
export function usePluginMessage(handler?: MessageHandler) {
  // Register handler if provided
  if (handler) {
    onMounted(() => {
      listeners.add(handler);
    });

    onUnmounted(() => {
      listeners.delete(handler);
    });
  }

  return { sendMessage };
}

// Global message listener — dispatches to all registered handlers
if (typeof window !== 'undefined') {
  window.addEventListener('message', (event: MessageEvent) => {
    const message = event.data?.pluginMessage as SandboxToUIMessage | undefined;
    if (message && message.type) {
      for (const handler of listeners) {
        handler(message);
      }
    }
  });
}
