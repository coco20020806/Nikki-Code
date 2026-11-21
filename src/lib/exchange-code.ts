// 兑换码可以包含标点和其他可见符号，但空白及不可见控制字符不是码的一部分。
const EXCHANGE_CODE_REGEX = /^[^\s\p{C}]+$/u

export const EXCHANGE_CODE_RULE_HINT = '兑换码支持字母、数字、中文及符号；含符号时保存前需确认（不可包含空格或不可见字符）'

export function isValidExchangeCode(codeText: string): boolean {
  return EXCHANGE_CODE_REGEX.test(codeText)
}
