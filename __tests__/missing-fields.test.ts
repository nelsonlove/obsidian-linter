import {rules} from '../src/rules';
import {DropdownOption} from '../src/option';
import '../src/rules-registry';

describe('Check missing fields', () => {
  for (const rule of rules) {
    it(rule.getName(), () => {
      expect(rule.getName()).toBeTruthy();
      expect(rule.getDescription()).toBeTruthy();
      expect(rule.examples.length).toBeGreaterThan(0);
    });
  }
});

// A dropdown shows the label from the `enums.<value>` locale key, and getDisplayValue() gives an
// empty string when that key is missing, so the dropdown would show a blank entry.
describe('Check dropdown values have a display label', () => {
  for (const rule of rules) {
    const dropdowns = rule.options.filter((option): option is DropdownOption => option instanceof DropdownOption);
    if (dropdowns.length === 0) {
      continue;
    }

    it(rule.getName(), () => {
      for (const dropdown of dropdowns) {
        for (const record of dropdown.options) {
          expect(record.getDisplayValue()).toBeTruthy();
        }
      }
    });
  }
});
