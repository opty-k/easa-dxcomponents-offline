// import { expect, test } from '@jest/globals';
import { render, screen, fireEvent } from '@testing-library/react';
import { composeStories } from '@storybook/react';
import '@testing-library/jest-dom';

import * as DemoStories from './demo.stories';

const { BasePegaExtOfflineCascadingCheckbox } = composeStories(DemoStories);

test('renders PegaExtOfflineCascadingCheckbox', async () => {
  render(<BasePegaExtOfflineCascadingCheckbox />);
  expect(await screen.findByText('Boolean caption')).toBeVisible();
  expect(await screen.findByText('Boolean label')).toBeVisible();
  expect(await screen.findByText('Test helper text')).toBeVisible();
  const checkboxElement = screen.getByRole('checkbox');
  expect(checkboxElement).toBeChecked();
  fireEvent.click(checkboxElement);
  expect(checkboxElement).not.toBeChecked();
});
