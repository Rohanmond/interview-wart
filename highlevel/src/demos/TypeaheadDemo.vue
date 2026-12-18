<script setup lang="ts">
import { ref } from 'vue';
import { searchContacts, type Contact } from '../../vue/01-typeahead-select/api';
import ContactSelect from '../../vue/01-typeahead-select/ContactSelect.vue';

const contact = ref<Contact | null>(null);
const search = (q: string, signal: AbortSignal) => searchContacts(q, { signal }).then((r) => r.contacts);
</script>

<template>
  <p class="hint">Try: type "pr" fast (1-char queries are slow on purpose), "boom" (500), "zzz" (empty). Watch the Network tab: old requests should show as cancelled.</p>
  <ContactSelect v-model="contact" label="Contact" :search="search" />
  <pre>v-model: {{ contact ? JSON.stringify(contact, null, 2) : 'null' }}</pre>
</template>
