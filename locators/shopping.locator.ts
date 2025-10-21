export const ShoppingLocator = {
  selectItemShopping: (item: string) => `//div[@data-test='inventory-item-name' and contains(., "${item}")]`,
  btnAddToCart: '#add-to-cart',
  btnBackToProducts: '#back-to-products',
  btnRemove : "#remove"
};