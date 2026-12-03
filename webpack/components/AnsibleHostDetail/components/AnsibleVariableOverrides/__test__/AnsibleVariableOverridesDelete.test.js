import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';

import {
  withRedux,
  withMockedProvider,
  tick,
  historyMock,
} from '../../../../../testHelper';
import {
  deleteMocks,
  mocks,
  hostId,
  hostAttrs,
} from './AnsibleVariableOverrides.fixtures';

import * as toasts from '../../../../../toastHelper';

import AnsibleVariableOverrides from '../';

const TestComponent = withRedux(withMockedProvider(AnsibleVariableOverrides));

describe('AnsibleVariableOverrides', () => {
  it('should open and close delete modal', async () => {
    render(
      <TestComponent
        mocks={mocks}
        hostId={hostId}
        hostAttrs={hostAttrs}
        history={historyMock}
      />
    );
    await waitFor(tick);
    userEvent.click(screen.getAllByRole('button', { name: 'Kebab toggle' })[0]);
    userEvent.click(screen.getByRole('menuitem', { name: 'Delete' }));
    await waitFor(tick);
    expect(
      screen.getByText('Delete Ansible variable override')
    ).toBeInTheDocument();
    userEvent.click(screen.getByRole('button', { name: 'Cancel' }));
    await waitFor(tick);
    expect(
      screen.queryByText('Delete Ansible variable override')
    ).not.toBeInTheDocument();
  });
  it('should delete override', async () => {
    const showToast = jest.fn();
    jest.spyOn(toasts, 'showToast').mockImplementation(showToast);
    render(
      <TestComponent
        mocks={mocks.concat(deleteMocks)}
        hostId={hostId}
        hostAttrs={hostAttrs}
        history={historyMock}
      />
    );
    await waitFor(tick);
    expect(screen.queryByText('21')).toBeInTheDocument();
    userEvent.click(screen.getAllByRole('button', { name: 'Kebab toggle' })[0]);
    userEvent.click(screen.getByRole('menuitem', { name: 'Delete' }));
    await waitFor(tick);
    userEvent.click(screen.getByRole('button', { name: 'Confirm' }));
    await waitFor(tick);
    expect(showToast).toHaveBeenCalledWith({
      type: 'success',
      message: 'Ansible variable override was successfully deleted.',
    });
    await waitFor(tick);
    expect(screen.queryByText('21')).not.toBeInTheDocument();
    expect(screen.queryByText('101')).toBeInTheDocument();
  });
});
