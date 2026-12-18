<script setup lang="ts">
// Spec: README.md in this folder (Part 2). Rules 1–16 are what the tests check.
import { ref } from 'vue';
import type { Contact } from './api';

const props = withDefaults(
  defineProps<{
    search: (query: string, signal: AbortSignal) => Promise<Contact[]>;
    label: string;
    debounceMs?: number;
    minChars?: number;
    placeholder?: string;
  }>(),
  { debounceMs: 300, minChars: 2, placeholder: 'Search contacts…' },
);
const selected = defineModel<Contact | null>({ default: null });

const query = ref('');

// TODO(Rohan): status, results, activeIndex, isOpen; debounced watch; abort + stale guard; cache;
// keyboard; select / clear; click outside; cleanup on unmount.
</script>

<template>
  <div class="contact-select">
    <!-- TODO(Rohan): label, combobox input, clear button, listbox with options, status / alert -->
    <input v-model="query" :placeholder="placeholder" />
  </div>
</template>
