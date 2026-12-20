import { BasePage } from './BasePage';

export class CheckoutPage extends BasePage {
  readonly firstName = this.byTestId('firstName');
  readonly lastName = this.byTestId('lastName');
  readonly postalCode = this.byTestId('postalCode');
  readonly continueButton = this.byTestId('continue');
  readonly finishButton = this.byTestId('finish');
  readonly error = this.byTestId('error');
  readonly itemTotal = this.page.locator('.summary_subtotal_label');
  readonly completeHeader = this.page.locator('.complete-header');

  async fillDetails(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.postalCode.fill(postalCode);
  }

  async continue(): Promise<void> {
    await this.continueButton.click();
  }

  async finish(): Promise<void> {
    await this.finishButton.click();
  }
}
