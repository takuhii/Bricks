<template>
  <div class="tag-manager" />
</template>

<script lang="ts" setup>
import { onMounted, watch, computed } from 'vue';

export type TagManagerProvider = 'gtm' | 'custom';

export interface TagManagerProps {
  /** Tag manager provider type */
  provider?: TagManagerProvider;
  /** Container/tracking ID for the provider */
  containerId: string;
  /** Environment setting (e.g. 'live', 'staging', preview env ID) */
  environment?: string;
  /** CSP nonce for secure script execution */
  nonce?: string;
  /** Custom script URL — used when provider is 'custom' */
  scriptUrl?: string;
  /** Custom script template — use {{containerId}} and {{environment}} as placeholders */
  scriptTemplate?: string;
}

const props = withDefaults(defineProps<TagManagerProps>(), {
  provider: 'gtm',
  environment: 'live',
});

const dataAttributeName = computed(() => `data-tm-id`);

const buildGtmScript = (): string => {
  const envParams =
    props.environment !== 'live'
      ? `+'&gtm_preview=${props.environment}&gtm_cookies_win=x'`
      : '';

  return `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl${envParams};f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${props.containerId}');`;
};

const buildCustomScript = (): string => {
  if (props.scriptTemplate) {
    return props.scriptTemplate
      .replace(/\{\{containerId\}\}/g, props.containerId)
      .replace(/\{\{environment\}\}/g, props.environment ?? 'live');
  }
  return '';
};

const getScriptContent = (): string => {
  switch (props.provider) {
    case 'gtm':
      return buildGtmScript();
    case 'custom':
      return buildCustomScript();
    default:
      return buildGtmScript();
  }
};

const injectScript = () => {
  // Remove existing script for this container
  const existing = document.querySelector(
    `script[${dataAttributeName.value}="${props.containerId}"]`
  );
  if (existing) {
    existing.remove();
  }

  const content = getScriptContent();
  if (!content) return;

  const script = document.createElement('script');
  script.type = 'text/javascript';
  script.setAttribute(dataAttributeName.value, props.containerId);

  if (props.nonce) {
    script.nonce = props.nonce;
  }

  if (props.provider === 'custom' && props.scriptUrl) {
    script.src = props.scriptUrl;
    script.async = true;
  } else {
    script.innerHTML = content;
  }

  document.head.appendChild(script);
};

onMounted(() => {
  injectScript();
});

watch(
  [
    () => props.provider,
    () => props.containerId,
    () => props.environment,
    () => props.nonce,
    () => props.scriptUrl,
  ],
  () => {
    injectScript();
  }
);
</script>
