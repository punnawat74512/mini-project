document.querySelector('#app').innerHTML = `
<h1 class="text-4xl font-bold">[ชื่อร้าน]</h1>
<p class="mt-2 text-slate-600">[คําโปรยของร้าน]</p>
<a href="/products"
class="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 text-white">
ดูสินค้าทั้งหมด
</a>
`
import './style.css'
import { homepage } from './pages/home.js'
import { productspage } from './pages/products.js'
import { cartpage } from './pages/cart.js'
import { adminpage } from './pages/admin.js'
function render() {
const path = window.location.pathname
console.log(path)
if (path === '/') {
  homepage()
} else if (path === '/products') {
productspage()
} else if (path === '/cart') {
cartpage()
} else if (path === '/admin') {
adminpage()
} else {
document.querySelector('#app').innerHTML = `
<h1 class="text-3xl font-bold">ไม่พบหน้านี้</h1>
<a href="/" class="mt-4 inline-block underline">กลับหน้าแรก</a>
`
}
}
render()