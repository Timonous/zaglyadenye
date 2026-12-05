export const community = 'https://vk.ru/homeupgrade'
export const market = 'https://vk.ru/market-99462177'
export const productUrl = (id) => `${market}?w=product-99462177_${id}`
export const artwork = (name) => `${import.meta.env.BASE_URL}works/${name}.jpg`

export const feature = {
  id: 12629217,
  title: 'Нимфа',
  material: 'Акрил, холст',
  size: '50 × 70 см',
  uv: { file: 'nymph-1', width: 773, height: 1085, alt: 'Цветочный портрет «Нимфа» с синим и розовым свечением под ультрафиолетом' },
  daylight: { file: 'nymph-2', width: 819, height: 1152, alt: 'Цветочный портрет «Нимфа» при обычном свете' },
}

export const paintings = [
  { id: 12629206, title: 'Гоа', file: 'goa-1', width: 699, height: 1044, material: 'Акрил, МДФ', alt: 'Радужное солнце над морем и фиолетовыми облаками' },
  { id: 12629210, title: 'Царь гриб', file: 'mushroom-1', width: 868, height: 1156, material: 'Акрил, МДФ', alt: 'Синяя фигура с грибами на троне в неоново-зелёной арке' },
  { id: 12629317, title: '12 месяцев', file: 'months-1', width: 1080, height: 1098, material: 'Акрил, фанера', alt: 'Силуэты в хороводе на фоне светящегося зелёного орнамента' },
]
