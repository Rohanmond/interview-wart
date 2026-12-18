<script setup lang="ts">
import { onMounted, ref, shallowRef } from 'vue';
import type { CustomFieldDef, Opportunity } from '../../mock-api/types';
import CustomFieldsForm from '../../vue/03-custom-fields/CustomFieldsForm.vue';

const fields = shallowRef<CustomFieldDef[]>([]);
const deal = ref<Opportunity | null>(null);
const values = ref<Record<string, unknown>>({});
const message = ref('');

onMounted(async () => {
  const [f, d] = await Promise.all([
    fetch('/api/custom-fields?model=opportunity').then((r) => r.json()),
    fetch('/api/opportunities/o_small_1').then((r) => r.json()),
  ]);
  fields.value = f.fields;
  deal.value = d.opportunity;
  values.value = { ...d.opportunity.customFields };
});

async function save(changes: Record<string, unknown>) {
  if (!deal.value) return;
  const res = await fetch(`/api/opportunities/${deal.value.id}`, {
    method: 'PATCH',
    headers: { 'content-type': 'application/json' },
    body: JSON.stringify({ version: deal.value.version, customFields: changes }),
  });
  const body = await res.json();
  if (res.ok) {
    deal.value = body.opportunity;
    message.value = `Saved ${Object.keys(changes).join(', ')} (version ${body.opportunity.version})`;
  } else {
    message.value = `Save failed: ${body.error.message}`;
  }
}
</script>

<template>
  <p v-if="deal" class="hint">Editing custom fields of "{{ deal.name }}". The schema comes from GET /api/custom-fields (note the 'rating' type).</p>
  <CustomFieldsForm v-if="fields.length" v-model="values" :fields="fields" @save="save" />
  <p role="status">{{ message }}</p>
</template>
