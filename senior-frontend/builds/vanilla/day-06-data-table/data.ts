/** Sample data for the page (not used by the tests). */
const cities = ['Bengaluru', 'Mumbai', 'Delhi', 'Pune', 'Hyderabad', 'Chennai', 'Kolkata', 'Jaipur'];
const names = ['Aarav', 'Diya', 'Kabir', 'Isha', 'Vihaan', 'Anaya', 'Arjun', 'Meera', 'Rohan', 'Saanvi'];

export const sampleRows = Array.from({ length: 95 }, (_, i) => ({
  id: i + 1,
  name: `${names[i % names.length]} ${String.fromCharCode(65 + (i % 26))}.`,
  city: cities[(i * 7) % cities.length],
  orders: (i * 37) % 120,
}));
