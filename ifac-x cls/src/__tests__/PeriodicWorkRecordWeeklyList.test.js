/**
 * Unit tests for PeriodicWorkRecordWeeklyList component
 * Jira: TEST-6 (Periodic Work Record - Weekly, CLS-101)
 */

import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import PeriodicWorkRecordWeeklyList from '../pages/cls/PeriodicWorkRecordWeekly/PeriodicWorkRecordWeeklyList';

jest.mock('../api/repositories/periodicWorkRecordWeeklyRepository', () => ({
  generateDocNo: jest.fn().mockResolvedValue({ documentNo: 'WAC/PWR/2025/06/000001' }),
  fetchUserAreas: jest.fn().mockResolvedValue([]),
  getPWRWeeklyList: jest.fn().mockResolvedValue({ data: [] }),
  savePWRWeekly: jest.fn().mockResolvedValue({ status: 200 }),
  saveExceptions: jest.fn().mockResolvedValue({ status: 200 }),
  saveAttachment: jest.fn().mockResolvedValue({ status: 200 }),
  downloadAttachment: jest.fn().mockResolvedValue({ data: new Blob() }),
  exportData: jest.fn().mockResolvedValue({ data: new Blob() }),
}));

jest.mock('react-router-dom', () => ({
  ...jest.requireActual('react-router-dom'),
  useNavigate: jest.fn(() => jest.fn()),
}));

const mockStore = configureStore({
  reducer: {
    theme: () => ({ mode: 'light' }),
  },
});

const renderWithProviders = (ui) =>
  render(
    <Provider store={mockStore}>
      <MemoryRouter>{ui}</MemoryRouter>
    </Provider>
  );

describe('PeriodicWorkRecordWeeklyList', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('AC12: Search Filter dropdown contains "All" and "Any" options', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    const filterCombobox = screen.getByRole('combobox', { name: /^filter$/i });
    fireEvent.mouseDown(filterCombobox);
    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'All' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Any' })).toBeInTheDocument();
    });
  });

  it('AC13: Search Criteria dropdown contains Document No., Year, and Month options', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    const criteriaCombobox = screen.getByRole('combobox', { name: /search criteria/i });
    fireEvent.mouseDown(criteriaCombobox);
    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Document No.' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Year' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Month' })).toBeInTheDocument();
    });
  });

  it('AC14: Search Condition dropdown contains at least 5 condition options', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    const conditionCombobox = screen.getByRole('combobox', { name: /condition/i });
    fireEvent.mouseDown(conditionCombobox);
    await waitFor(() => {
      expect(screen.getByRole('option', { name: 'Contains' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Equal' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Not Equal' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Begins With' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: 'Does Not Begin With' })).toBeInTheDocument();
    });
  });

  it('AC15: Search Value text input is present in the search row', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    expect(screen.getByLabelText(/search value/i)).toBeInTheDocument();
  });

  it('AC16: "+" button adds a new search row when clicked', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    let criteriaDropdowns = screen.getAllByRole('combobox', { name: /search criteria/i });
    expect(criteriaDropdowns).toHaveLength(1);
    const addButton = screen.getByTitle('Add search row');
    fireEvent.click(addButton);
    await waitFor(() => {
      criteriaDropdowns = screen.getAllByRole('combobox', { name: /search criteria/i });
      expect(criteriaDropdowns).toHaveLength(2);
    });
  });

  it('AC17: "-" button is present when more than one search row exists', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    fireEvent.click(screen.getByTitle('Add search row'));
    await waitFor(() => {
      const removeButtons = screen.getAllByTitle('Remove search row');
      expect(removeButtons.length).toBeGreaterThan(0);
    });
  });

  it('AC18: Reload button is present in the toolbar', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /reload/i })).toBeInTheDocument();
  });

  it('AC19: Export to Excel button is present in the toolbar', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /export to excel/i })).toBeInTheDocument();
  });

  it('AC19: Export to CSV button is present in the toolbar', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyList />);
    await waitFor(() => expect(screen.getByText('Search Filter')).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /export to csv/i })).toBeInTheDocument();
  });
});
