const product = (id, title, price, oldPrice, category, image, discount = '') =>
  ({ id, title, price, oldPrice, category, discount, image })

const img = name => `/assets/store/products/${name}`

const coupleImages = [
  'IMG-20251106-WA0005.jpg', 'IMG-20251106-WA0009.jpg', 'IMG-20251106-WA0010.jpg',
  'IMG-20251106-WA0012.jpg', 'IMG-20251106-WA0013.jpg', 'IMG-20251106-WA0014.jpg',
  'IMG-20251106-WA0015.jpg', 'IMG-20251106-WA0016.jpg', 'IMG-20251106-WA0017.jpg',
  'IMG-20251106-WA0018.jpg', 'IMG-20251106-WA0019.jpg', 'IMG-20251106-WA0023.jpg',
  'IMG-20251106-WA0025.jpg', 'IMG-20251106-WA0026.jpg', 'IMG-20251106-WA0027.jpg',
  'IMG-20251106-WA0030.jpg', 'IMG-20251106-WA0031.jpg', 'IMG-20251106-WA0032.jpg',
  'IMG-20251106-WA0033.jpg', 'IMG-20251106-WA0034.jpg', 'IMG-20251106-WA0035.jpg',
  'IMG-20251106-WA0036.jpg', 'IMG-20251106-WA0038.jpg', 'IMG-20251106-WA0039.jpg',
  'IMG-20251106-WA0040.jpg', 'IMG-20251106-WA0044.jpg', 'IMG-20251106-WA0045.jpg',
  'IMG-20251106-WA0048.jpg', 'IMG-20251106-WA0049.jpg', 'IMG-20251106-WA0050.jpg',
  'IMG-20251106-WA0051.jpg', 'IMG-20251106-WA0054.jpg', 'IMG-20251106-WA0057.jpg',
  'IMG-20251106-WA0058.jpg', 'IMG-20251106-WA0063.jpg', 'IMG-20251106-WA0064.jpg',
  'IMG-20251106-WA0065.jpg', 'IMG-20251106-WA0066.jpg', 'IMG-20251106-WA0067.jpg',
  'IMG-20251106-WA0068.jpg', 'IMG-20251106-WA0069.jpg', 'IMG-20251106-WA0070.jpg',
  'IMG-20251106-WA0071.jpg', 'IMG-20251106-WA0072.jpg', 'IMG-20251106-WA0073.jpg',
  'IMG-20251106-WA0074.jpg', 'IMG-20251106-WA0075.jpg', 'IMG-20251106-WA0076.jpg',
  'IMG-20251106-WA0077.jpg', 'IMG-20251106-WA0078.jpg', 'IMG-20251106-WA0079.jpg',
  'IMG-20251106-WA0080.jpg', 'IMG-20251106-WA0081.jpg', 'IMG-20251106-WA0083.jpg',
  'IMG-20251106-WA0084.jpg', 'IMG-20251106-WA0085.jpg', 'IMG-20251106-WA0086.jpg',
  'IMG-20251106-WA0087.jpg', 'IMG-20251106-WA0089.jpg', 'IMG-20251106-WA0090.jpg',
  'IMG-20251106-WA0091.jpg', 'IMG-20251106-WA0092.jpg',
  'couple1.jpg', 'couple2.jpg', 'couple3.jpg', 'couple4.jpg', 'couple5.jpg', 'couple6.jpg',
  'couple7.jpg', 'couple8.jpg', 'couple9.jpg', 'couple10.jpg', 'couple11.jpg', 'couple12.jpg',
  'p1.jpg', 'p2.jpg', 'p3.jpg', 'saree2.jpg', 'saree3.jpg', 'top.jpg', 'tunic.jpg',
  'womendress (2).jpg', 'womenkurta2.jpg', 'womenkurta3.jpg', 'womenskirt.jpg'
]

const kidsImages = [
  'IMG-20251007-WA0003.jpg', 'IMG-20251007-WA0004.jpg', 'IMG-20251007-WA0006.jpg',
  'IMG-20251007-WA0007.jpg', 'IMG-20251007-WA0011.jpg', 'IMG-20251007-WA0012.jpg',
  'IMG-20251007-WA0014.jpg', 'IMG-20251007-WA0015.jpg', 'IMG-20251007-WA0018.jpg',
  'IMG-20251007-WA0019.jpg', 'IMG-20251007-WA0020.jpg',
  'IMG-20251105-WA0004.jpg', 'IMG-20251105-WA0007.jpg', 'IMG-20251105-WA0008.jpg',
  'IMG-20251105-WA0011.jpg',
  'kids1.jpg', 'kids2.jpg', 'kids3.jpg', 'kids4.jpg', 'kids5.jpg', 'kids6.jpg',
  'kids7.jpg', 'kids8.jpg', 'kids9.jpg', 'kids10.jpg', 'kids11.jpg', 'kids12.jpg',
  'kurta1.jpg', 'kurta3.jpg', 'menset.jpg', 'menshirt.jpg', 'menshirt2.jpg',
  'mensjacket.jpg', 'menspants.jpg', 'mentee.jpg', 'product4.jpg'
]

const makeCollection = (images, category, prefix, startPrice, title) =>
  images.map((file, index) => {
    const price = startPrice + (index % 5) * 100
    const oldPrice = price + 400
    return product(
      `${prefix}-${index + 1}`,
      `${title} ${index + 1}`,
      price,
      oldPrice,
      category,
      img(file),
      `-${Math.round((1 - price / oldPrice) * 100)}%`
    )
  })

export const products = [
  ...makeCollection(['beg.jpeg', 'beg2.jpeg', 'beg3.jpeg', 'beg4.jpeg'], 'Bags', 'bag', 799, 'Handcrafted Bag'),
  ...makeCollection(coupleImages, 'Couple Wear', 'couple', 1699, 'Couple Collection'),
  ...makeCollection(kidsImages, 'Kids Wear', 'kids', 899, 'Kids Collection'),
  product('jewelry-1', 'Elegant Jewelry Edit', 999, 1499, 'Jewelry', '/assets/store/categories/jewelry.jpg', '-33%'),
  product('accessories-1', 'Everyday Accessories Edit', 799, 1199, 'Accessories', '/assets/store/categories/accessories.jpg', '-33%'),
]
