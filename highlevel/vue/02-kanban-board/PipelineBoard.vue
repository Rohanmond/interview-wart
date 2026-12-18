<script setup lang="ts">
// Spec: README.md in this folder. Rules 1–10 are what the tests check.
import { useBoardStore } from './store';
import { formatINR, type BoardApi, type Opportunity, type Stage } from './types';

const props = defineProps<{ stages: Stage[]; opportunities: Opportunity[]; api: BoardApi }>();
const store = useBoardStore();

// TODO(Rohan): load the store from props, drag-and-drop handlers, keyboard pick/move/drop, live region, refocus.
</script>

<template>
  <div class="board">
    <!-- TODO(Rohan): a <section> per column (h2 + "N deals · ₹total" + <ul> of cards), an alert, a live region -->
  </div>
</template>
