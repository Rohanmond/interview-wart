<script setup lang="ts">
// Spec: README.md in this folder. Rules 1–12 are what the tests check.
import { ref, type Component } from 'vue';
import type { CustomFieldDef } from '../../mock-api/types';

const props = withDefaults(defineProps<{ fields: CustomFieldDef[]; renderers?: Record<string, Component> }>(), {
  renderers: () => ({}),
});
const values = defineModel<Record<string, unknown>>({ default: () => ({}) });
const emit = defineEmits<{ save: [changes: Record<string, unknown>] }>();

const errors = ref<Record<string, string>>({});

// TODO(Rohan): a registry (type → component), baseline + dirty, validate(), blur + submit, save only changes, reset.
</script>

<template>
  <form novalidate>
    <!-- TODO(Rohan): one labelled control per field via <component :is>, errors, Reset + Save buttons -->
  </form>
</template>
