import { amountText, monthKey, monthName } from '../containers/WalletPage/walletFormat';

describe('wallet amounts and months', () => {
  it('always shows two decimals with Latin digits, without the sign', () => {
    expect(amountText(1234.5)).toBe('1,234.50');
    expect(amountText(-80)).toBe('80.00');
  });
  it('groups movements by month', () => {
    expect(monthKey('2026-11-19T10:00:00')).toBe('2026-11');
    expect(monthName('2026-11')).toBe('نوفمبر 2026');
  });
});

// A debt paid from the wallet (owner 2026-12-02): one line that leaves the balance as it was. On the
// statement it is on both sides (out of the wallet, off the debt), so opening + credit − debit = closing.
import { creditOf, debitOf, effectOf, KIND_NAMES } from '../containers/WalletPage/walletFormat';

describe('a line and the balance', () => {
  const row = (direction: 'in' | 'out' | 'none') => ({ id: '1', at: '2026-11-29T16:43:00Z', description: '', amount: 40, direction, kind: 'payment' as const, balance: 0 });
  it('in adds, out takes away, a debt paid from the wallet changes nothing', () => {
    expect([effectOf(row('in')), effectOf(row('out')), effectOf(row('none'))]).toEqual([40, -40, 0]);
  });
  it('on the statement: debit, credit, or both for a debt paid from the wallet', () => {
    expect([debitOf(row('out')), creditOf(row('out'))]).toEqual([40, 0]);
    expect([debitOf(row('in')), creditOf(row('in'))]).toEqual([0, 40]);
    expect([debitOf(row('none')), creditOf(row('none'))]).toEqual([40, 40]);
  });
  it('is named for the customer', () => {
    expect(KIND_NAMES.walletDebtPayment).toBe('سداد من المحفظة');
  });
});
