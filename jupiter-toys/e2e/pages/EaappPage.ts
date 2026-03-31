import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class EaappPage extends BasePage {
  // Login page selectors
  private readonly usernameInput: Locator = this.page.locator('#UserName');
  private readonly passwordInput: Locator = this.page.locator('#Password');
  private readonly loginButton: Locator = this.page.getByRole('button', { name: /sign in/i });
  private readonly logoutButton: Locator = this.page.getByRole('link', { name: /logout/i });

  // Employee page selectors
  private readonly addUserButton: Locator = this.page.locator('a.btn-create');
  private readonly userTable: Locator = this.page.locator('table.table');
  private readonly userRows: Locator = this.page.locator('table tbody tr');

  // Employee form selectors
  private readonly nameInput: Locator = this.page.locator('#Name');
  private readonly ageInput: Locator = this.page.locator('#Age');
  private readonly salaryInput: Locator = this.page.locator('#Salary');
  private readonly durationWorkedInput: Locator = this.page.locator('#DurationWorked');
  private readonly gradeSelect: Locator = this.page.locator('#Grade');
  private readonly emailInput: Locator = this.page.locator('#Email');
  private readonly submitButton: Locator = this.page.getByRole('button', { name: /create employee/i });
  private readonly successMessage: Locator = this.page.locator('.alert-success, .success-message');

  constructor(page: Page) {
    super(page);
  }

  async navigateToApp(url: string = 'http://eaapp.somee.com/Account/Login'): Promise<void> {
    await this.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async isLoggedIn(): Promise<boolean> {
    try {
      const logout = this.page.getByRole('link', { name: /logout/i }).or(this.page.getByRole('button', { name: /logout/i }));
      await logout.waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  async navigateToEmployeeList(): Promise<void> {
    await this.goto('http://eaapp.somee.com/Employee');
    await this.page.waitForLoadState('networkidle');
  }

  async clickAddUserButton(): Promise<void> {
    await this.addUserButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async fillUserForm(userData: {
    name?: string;
    age?: number;
    salary?: number;
    durationWorked?: number;
    grade?: string;
    email?: string;
  }): Promise<void> {
    if (userData.name) {
      await this.nameInput.fill(userData.name);
    }
    if (userData.age !== undefined) {
      await this.ageInput.fill(userData.age.toString());
    }
    if (userData.salary !== undefined) {
      await this.salaryInput.fill(userData.salary.toString());
    }
    if (userData.durationWorked !== undefined) {
      await this.durationWorkedInput.fill(userData.durationWorked.toString());
    }
    if (userData.grade) {
      await this.gradeSelect.selectOption(userData.grade);
    }
    if (userData.email) {
      await this.emailInput.fill(userData.email);
    }
  }

  async submitUserForm(): Promise<void> {
    await this.submitButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  async getSuccessMessageText(): Promise<string | null> {
    try {
      const successMessage = await this.page.locator('.alert-success, .success-message').first().textContent();
      return successMessage;
    } catch {
      return null;
    }
  }

  async getUserTableRows(): Promise<number> {
    return await this.userRows.count();
  }

  async isUserInTable(userName: string): Promise<boolean> {
    try {
      const rows = await this.userRows.count();
      for (let i = 0; i < rows; i++) {
        const row = this.userRows.nth(i);
        const text = await row.textContent();
        if (text?.includes(userName)) {
          return true;
        }
      }
      return false;
    } catch {
      return false;
    }
  }

  async deleteEmployeeByName(employeeName: string): Promise<void> {
    const rows = await this.userRows.count();
    for (let i = 0; i < rows; i++) {
      const row = this.userRows.nth(i);
      const text = await row.textContent();
      if (text?.includes(employeeName)) {
        // Click delete button in this row
        await row.locator('a[href*="/Employee/Delete"]').click();
        await this.page.waitForLoadState('networkidle');
        
        // Confirm deletion if there's a confirmation dialog
        const confirmButton = this.page.getByRole('button', { name: /delete|confirm|yes/i }).first();
        try {
          await confirmButton.waitFor({ timeout: 2000 });
          await confirmButton.click();
          await this.page.waitForLoadState('networkidle');
        } catch {
          // No confirmation dialog
        }
        return;
      }
    }
  }

  async deleteUser(username: string): Promise<void> {
    const rows = await this.userRows.count();
    for (let i = 0; i < rows; i++) {
      const row = this.userRows.nth(i);
      const text = await row.textContent();
      if (text?.includes(username)) {
        const deleteBtn = row.getByRole('button', { name: /delete/i });
        await deleteBtn.click();
        // Handle confirmation dialog if present
        const confirmButton = this.page.getByRole('button', { name: /confirm|yes|delete|ok/i });
        try {
          await confirmButton.click({ timeout: 2000 });
        } catch {
          // No confirmation dialog
        }
        await this.page.waitForLoadState('networkidle');
        return;
      }
    }
  }

  async verifyUserDeleted(username: string): Promise<boolean> {
    return !(await this.isUserInTable(username));
  }
}
