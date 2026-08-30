export const categories = [
  {
    id: 'couple-wear',
    title: 'Couple Wear',
    subtitle: 'Coordinated looks, together',
    image: '/assets/store/products/couple5.jpg',
    link: '/shop?category=Couple%20Wear',
  },
  {
    id: 'kids-wear',
    title: 'Kids Wear',
    subtitle: 'Little looks, big style',
    image: '/assets/store/products/kids4.jpg',
    link: '/shop?category=Kids%20Wear',
  },
  {
    id: 'jewelry',
    title: 'Jewelry',
    subtitle: 'Elegant finishing details',
    image: '/assets/store/categories/jewelry.jpg',
    link: '/shop?category=Jewelry',
  },
  {
    id: 'bags',
    title: 'Bags',
    subtitle: 'Crafted to carry your style',
    image: '/assets/store/products/beg.jpeg',
    link: '/shop?category=Bags',
  },
  {
    id: 'accessories',
    title: 'Accessories',
    subtitle: 'The finishing touch',
    image: '/assets/store/categories/accessories.jpg',
    link: '/shop?category=Accessories',
  },
]

export const subCategories = Object.fromEntries(
  categories.map(({ title }) => [title, []])
)
