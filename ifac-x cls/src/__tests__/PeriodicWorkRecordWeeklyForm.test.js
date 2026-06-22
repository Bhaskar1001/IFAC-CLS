/**
 * Unit tests for PeriodicWorkRecordWeeklyForm component
 * Jira: TEST-6 (Periodic Work Record - Weekly, CLS-101)
 */

import React from 'react';
import { render, screen, fireEvent, waitFor, within } from '@testing-library/react';
import '@testing-library/jest-dom';
import { MemoryRouter } from 'react-router-dom';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import PeriodicWorkRecordWeeklyForm from '../pages/cls/PeriodicWorkRecordWeekly/PeriodicWorkRecordWeeklyForm';

jest.mock('../api/repositories/periodicWorkRecordWeeklyRepository', () => ({
  generateDocNo: jest.fn().mockResolvedValue({ documentNo: 'WAC/PWR/2025/06/000001' }),
  fetchUserAreas: jest.fn().mockResolvedValue([
    { id: 1, userAreaCode: 'UA001', userAreaName: 'Test Area', hasWeeklySchedule: true },
  ]),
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
  useLocation: jest.fn(() => ({ state: null, pathname: '/periodicworkrecordweekly/form' })),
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

describe('PeriodicWorkRecordWeeklyForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('AC1: Document No. field is rendered and is disabled', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => {
      const docInput = screen.getByLabelText(/document no/i);
      expect(docInput).toBeInTheDocument();
      expect(docInput).toBeDisabled();
    });
  });

  it('AC2: Year select contains options 2020, 2021, 2022', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    const yearCombobox = screen.getByRole('combobox', { name: /year/i });
    fireEvent.mouseDown(yearCombobox);
    await waitFor(() => {
      expect(screen.getByRole('option', { name: '2020' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: '2021' })).toBeInTheDocument();
      expect(screen.getByRole('option', { name: '2022' })).toBeInTheDocument();
    });
  });

  it('AC3: Month select contains all 12 months (January through December)', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    const monthCombobox = screen.getByRole('combobox', { name: /month/i });
    fireEvent.mouseDown(monthCombobox);
    const expectedMonths = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    await waitFor(() => {
      expectedMonths.forEach((month) => {
        expect(screen.getByRole('option', { name: month })).toBeInTheDocument();
      });
    });
  });

  it('AC4: Periodic Work Type field shows "Weekly" and is disabled', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    const periodicWorkTypeInput = screen.getByLabelText(/periodic work type/i);
    expect(periodicWorkTypeInput).toHaveValue('Weekly');
    expect(periodicWorkTypeInput).toBeDisabled();
  });

  it('AC5: Fetch button is present in the DOM', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /^fetch$/i })).toBeInTheDocument();
  });

  it('AC6: Save button is present in the DOM', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /^save$/i })).toBeInTheDocument();
  });

  it('AC7: "Save & Add New" button is present in the DOM', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    expect(screen.getByRole('button', { name: /save & add new/i })).toBeInTheDocument();
  });

  it('AC8: Reset button clears Year and Month selections', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /year/i }));
    await waitFor(() => expect(screen.getByRole('option', { name: '2022' })).toBeInTheDocument());
    fireEvent.click(screen.getByRole('option', { name: '2022' }));
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /month/i }));
    await waitFor(() => expect(screen.getByRole('option', { name: 'March' })).toBeInTheDocument());
    fireEvent.click(screen.getByRole('option', { name: 'March' }));
    fireEvent.click(screen.getByRole('button', { name: /^reset$/i }));
    await waitFor(() => {
      const yearSelect = screen.getByRole('combobox', { name: /year/i });
      expect(yearSelect.textContent).not.toMatch(/2020|2021|2022/);
    });
  });

  it('AC9: Status select per row defaults to "Done" after fetching user areas', async () => {
    const repo = require('../api/repositories/periodicWorkRecordWeeklyRepository');
    repo.fetchUserAreas.mockResolvedValueOnce([{ id: 1, userAreaCode: 'UA001', userAreaName: 'Test Area', hasWeeklySchedule: true }]);
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /year/i }));
    await waitFor(() => screen.getByRole('option', { name: '2022' }));
    fireEvent.click(screen.getByRole('option', { name: '2022' }));
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /month/i }));
    await waitFor(() => screen.getByRole('option', { name: 'June' }));
    fireEvent.click(screen.getByRole('option', { name: 'June' }));
    fireEvent.click(screen.getByRole('button', { name: /^fetch$/i }));
    await waitFor(() => expect(screen.getByText('PWR Details')).toBeInTheDocument());
    const statusSelects = screen.getAllByRole('combobox');
    const doneStatuses = statusSelects.filter((el) => el.textContent === 'Done');
    expect(doneStatuses.length).toBeGreaterThan(0);
  });

  it('AC10: "Add Exceptions" button is present in the grid after fetching user areas', async () => {
    const repo = require('../api/repositories/periodicWorkRecordWeeklyRepository');
    repo.fetchUserAreas.mockResolvedValueOnce([{ id: 1, userAreaCode: 'UA001', userAreaName: 'Test Area', hasWeeklySchedule: true }]);
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /year/i }));
    await waitFor(() => screen.getByRole('option', { name: '2022' }));
    fireEvent.click(screen.getByRole('option', { name: '2022' }));
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /month/i }));
    await waitFor(() => screen.getByRole('option', { name: 'June' }));
    fireEvent.click(screen.getByRole('option', { name: 'June' }));
    fireEvent.click(screen.getByRole('button', { name: /^fetch$/i }));
    await waitFor(() => expect(screen.getByRole('button', { name: /add exceptions/i })).toBeInTheDocument());
  });

  it('AC11: All 7 scope column headers A1 through A7 are visible in the PWR grid after fetch', async () => {
    const repo = require('../api/repositories/periodicWorkRecordWeeklyRepository');
    repo.fetchUserAreas.mockResolvedValueOnce([{ id: 1, userAreaCode: 'UA001', userAreaName: 'Test Area', hasWeeklySchedule: true }]);
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /year/i }));
    await waitFor(() => screen.getByRole('option', { name: '2022' }));
    fireEvent.click(screen.getByRole('option', { name: '2022' }));
    fireEvent.mouseDown(screen.getByRole('combobox', { name: /month/i }));
    await waitFor(() => screen.getByRole('option', { name: 'June' }));
    fireEvent.click(screen.getByRole('option', { name: 'June' }));
    fireEvent.click(screen.getByRole('button', { name: /^fetch$/i }));
    await waitFor(() => expect(screen.getByText('PWR Details')).toBeInTheDocument());
    ['A1', 'A2', 'A3', 'A4', 'A5', 'A6', 'A7'].forEach((key) => {
      expect(screen.getAllByText(key).length).toBeGreaterThan(0);
    });
  });

  it('AC20: File Type dropdown in the Attachments section is present', async () => {
    renderWithProviders(<PeriodicWorkRecordWeeklyForm />);
    await waitFor(() => expect(screen.getByLabelText(/document no/i)).toBeInTheDocument());
    expect(screen.getByText('Attachments')).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: /file type/i })).toBeInTheDocument();
  });
});
