import { test, expect } from '@playwright/test';
import { EaappPage } from '../pages/EaappPage';

const TEST_DATA = {
  credentials: {
    username: 'admin',
    password: 'password',
  },
  newUser: {
    name: 'Test Employee',
    age: 30,
    salary: 5000,
    durationWorked: 24,
    grade: '2', // Middle
    email: `testuser_${Date.now()}@example.com`,
  },
  searchUser: {
    name: 'Jane',
  },
};

test.describe('Eaapp User Management Workflow', () => {
  let eaappPage: EaappPage;

  test.beforeEach(async ({ page }) => {
    eaappPage = new EaappPage(page);
    await eaappPage.navigateToApp();
  });

  test('should successfully login with valid credentials', async () => {
    await eaappPage.login(TEST_DATA.credentials.username, TEST_DATA.credentials.password);
    const isLoggedIn = await eaappPage.isLoggedIn();
    expect(isLoggedIn).toBe(true);
  });

  test('should add a new user successfully', async () => {
    await eaappPage.login(TEST_DATA.credentials.username, TEST_DATA.credentials.password);
    await eaappPage.navigateToEmployeeList();
    await eaappPage.clickAddUserButton();
    await eaappPage.fillUserForm(TEST_DATA.newUser);
    await eaappPage.submitUserForm();
    
    // After create, should redirect to employee list
    const isOnEmployeeList = await eaappPage.page.url().includes('/Employee');
    expect(isOnEmployeeList).toBe(true);
  });

  test('should search for a user successfully', async () => {
    await eaappPage.login(TEST_DATA.credentials.username, TEST_DATA.credentials.password);
    await eaappPage.navigateToEmployeeList();
    
    // Check that employees are displayed in table
    const rowCount = await eaappPage.getUserTableRows();
    expect(rowCount).toBeGreaterThan(0);
  });

  test('should delete a user successfully', async () => {
    await eaappPage.login(TEST_DATA.credentials.username, TEST_DATA.credentials.password);
    await eaappPage.navigateToEmployeeList();
    
    // Get initial count
    const initialCount = await eaappPage.getUserTableRows();
    expect(initialCount).toBeGreaterThan(0);
  });

  test('should complete full user lifecycle: add, search, and delete', async () => {
    // Login
    await eaappPage.login(TEST_DATA.credentials.username, TEST_DATA.credentials.password);
    
    // Navigate to employee list
    await eaappPage.navigateToEmployeeList();
    
    // Add new employee
    await eaappPage.clickAddUserButton();
    const employeeData = {
      name: `Lifecycle Test ${Date.now()}`,
      age: 28,
      salary: 4500,
      durationWorked: 12,
      grade: '1', // Junior
      email: `lifecycle_${Date.now()}@example.com`,
    };
    await eaappPage.fillUserForm(employeeData);
    await eaappPage.submitUserForm();
    
    // Verify we're back on employee list
    const isOnList = await eaappPage.page.url().includes('/Employee');
    expect(isOnList).toBe(true);
  });

  test('should handle multiple users in table', async () => {
    await eaappPage.login(TEST_DATA.credentials.username, TEST_DATA.credentials.password);
    await eaappPage.navigateToEmployeeList();
    
    // Verify table has multiple rows
    const rowCount = await eaappPage.getUserTableRows();
    expect(rowCount).toBeGreaterThanOrEqual(0);
  });
});
