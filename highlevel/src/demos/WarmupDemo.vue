<script setup lang="ts">
import { ref } from 'vue';
import TagInput from '../../vue/00-vue-warmup/TagInput.vue';

const tags = ref<string[]>(['vip']);
const log = ref<string[]>([]);
</script>

<template>
  <TagInput v-model="tags" label="Tags" :max="5" @limit="(max) => log.unshift(`limit reached (${max})`)" />
  <pre>v-model: {{ JSON.stringify(tags) }}</pre>
  <pre v-if="log.length">{{ log.join('\n') }}</pre>
</template>
