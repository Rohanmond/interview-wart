// Given: wires your vanilla component to the mock API.
import { fetchSuggestions } from '../../src/builds/day-01-autocomplete/api';
import { createAutocomplete } from './autocomplete';

createAutocomplete(document.getElementById('app')!, {
  label: 'Search bikes, cities and tech',
  fetchSuggestions,
  onSelect: (v) => {
    document.getElementById('selected')!.textContent = v;
  },
});
