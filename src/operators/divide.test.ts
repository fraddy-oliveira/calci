import { expect } from 'chai';

import { div } from '../calci';

describe('integer division', () => {
  it('keeps every digit when both operands and the quotient exceed 20 digits', () => {
    expect(div(
      '196453646810827361745534324063328892513060',
      '204958404558505895812',
    )).to.equal('958504957305857494505');
  });

  it('truncates the quotient toward zero', () => {
    expect(div('100000000000000000001', '100000000000000000000')).to.equal('1');
    expect(div(-7, 2)).to.equal('-3');
    expect(div(7, -2)).to.equal('-3');
    expect(div('-7', '-2')).to.equal('3');
  });

  it('normalizes signs and leading zeros, including zero quotients', () => {
    expect(div('  +00042 ', '-006')).to.equal('-7');
    expect(div(0, -4)).to.equal('0');
    expect(div(-1, 2)).to.equal('0');
  });

  it('rejects division by zero and non-integer input', () => {
    expect(() => div(1, '-000')).to.throw(RangeError);
    expect(() => div('1.5', 2)).to.throw('Illegal number');
    expect(() => div('123', 'xyz')).to.throw('Illegal number');
  });
});
