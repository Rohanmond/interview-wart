<script setup lang="ts">
// Spec: README.md in this folder. React → Vue table at the top of it.
import { ref } from 'vue';

const props = withDefaults(defineProps<{ label: string; max?: number }>(), { max: 5 });
const tags = defineModel<string[]>({ default: () => [] });
const emit = defineEmits<{ limit: [max: number] }>();

const draft = ref('');

// TODO(Rohan): count, add on Enter/comma, duplicates message, limit, Backspace, remove + refocus.
</script>

<template>
  <div class="tag-input">
    <!-- TODO(Rohan): label linked to the input, the list of chips, the counter, the status message -->
    <input v-model="draft" />
  </div>
</template>
