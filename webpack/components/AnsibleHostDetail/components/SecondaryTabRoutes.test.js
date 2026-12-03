import React from 'react';
import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import SecondaryTabRoutes from './SecondaryTabRoutes';
import { route } from '../helpers';

jest.mock('./AnsibleVariableOverrides', () => () => null);
jest.mock('./RolesTab', () => () => <div>Roles view</div>);
jest.mock('./JobsTab', () => () => null);
jest.mock('./AnsibleHostInventory', () => () => <div>Inventory view</div>);

describe('SecondaryTabRoutes', () => {
  const renderInventory = response =>
    render(
      <MemoryRouter initialEntries={[route('inventory')]}>
        <SecondaryTabRoutes response={response} router={{}} history={{}} />
      </MemoryRouter>
    );

  it('redirects to roles when inventory is not allowed', () => {
    renderInventory({ id: 5 });

    expect(screen.getByText('Roles view')).toBeInTheDocument();
    expect(screen.queryByText('Inventory view')).not.toBeInTheDocument();
  });

  it('renders inventory when inventory is allowed', () => {
    renderInventory({ id: 5, permissions: { view_ansible_inventory: true } });

    expect(screen.getByText('Inventory view')).toBeInTheDocument();
  });
});
