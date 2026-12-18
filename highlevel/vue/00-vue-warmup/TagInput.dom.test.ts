import { render, screen } from '@testing-library/vue';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { defineComponent, h, ref } from 'vue';
import TagInput from './TagInput.vue';

function setup(initial: string[] = [], props: Record<string, unknown> = {}) {
  const model = ref<string[]>(initial);
  const limits: number[] = [];
  const Host = defineComponent(() => () =>
    h(TagInput, {
      label: 'Tags',
      ...props,
      modelValue: model.value,
      'onUpdate:modelValue': (v: string[]) => (model.value = v),
      onLimit: (max: number) => limits.push(max),
    }),
  );
  render(Host);
  const user = userEvent.setup();
  const input = screen.getByLabelText('Tags');
  return { model, limits, user, input };
}

const chips = () => screen.queryAllByRole('listitem').map((li) => li.textContent?.replace('×', '').trim());

describe('TagInput', () => {
  it('links the label to the input and shows existing tags', () => {
    setup(['vip', 'hot lead']);
    expect(screen.getByLabelText('Tags').tagName).toBe('INPUT');
    expect(chips()).toEqual(['vip', 'hot lead']);
  });

  it('adds a trimmed tag on Enter, clears the input and keeps focus', async () => {
    const { user, input, model } = setup();
    await user.type(input, '  vip  {Enter}');
    expect(model.value).toEqual(['vip']);
    expect(input).toHaveValue('');
    expect(input).toHaveFocus();
    expect(chips()).toEqual(['vip']);
  });

  it('adds on comma too, and ignores blank text', async () => {
    const { user, input, model } = setup();
    await user.type(input, 'a,   {Enter}b,');
    expect(model.value).toEqual(['a', 'b']);
  });

  it('does not add duplicates (ignoring case) and says so', async () => {
    const { user, input, model } = setup(['VIP']);
    await user.type(input, 'vip{Enter}');
    expect(model.value).toEqual(['VIP']);
    expect(screen.getByRole('status')).toHaveTextContent(/already added/i);
  });

  it('shows a counter and emits limit instead of adding past max', async () => {
    const { user, input, model, limits } = setup(['a', 'b'], { max: 2 });
    expect(screen.getByText('2 / 2')).toBeInTheDocument();
    await user.type(input, 'c{Enter}');
    expect(model.value).toEqual(['a', 'b']);
    expect(limits).toEqual([2]);
  });

  it('defaults max to 5', () => {
    setup(['a']);
    expect(screen.getByText('1 / 5')).toBeInTheDocument();
  });

  it('Backspace in an empty input removes the last tag', async () => {
    const { user, input, model } = setup(['a', 'b']);
    await user.click(input);
    await user.keyboard('{Backspace}');
    expect(model.value).toEqual(['a']);
  });

  it('Backspace while typing only deletes text', async () => {
    const { user, input, model } = setup(['a']);
    await user.type(input, 'xy{Backspace}');
    expect(input).toHaveValue('x');
    expect(model.value).toEqual(['a']);
  });

  it('removes a tag with its × button and moves focus to the input', async () => {
    const { user, input, model } = setup(['a', 'b', 'c']);
    await user.click(screen.getByRole('button', { name: 'Remove b' }));
    expect(model.value).toEqual(['a', 'c']);
    expect(input).toHaveFocus();
  });

  it('never mutates the array it was given', async () => {
    const original = ['a'];
    const { user, input, model } = setup(original);
    await user.type(input, 'b{Enter}');
    await user.click(screen.getByRole('button', { name: 'Remove a' }));
    expect(original).toEqual(['a']);
    expect(model.value).toEqual(['b']);
  });
});
