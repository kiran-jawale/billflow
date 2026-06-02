export const calculateItemTotal = (
  qty,
  rate
) => {
  return Number(qty) * Number(rate)
}

export const calculateInvoiceTotal = (
  items = []
) => {
  return items.reduce((total, item) => {
    return total + (
      Number(item.qty) * Number(item.rate)
    )
  }, 0)
}