export function homepage() {
  document.querySelector('#app').innerHTML = `
 <h1 class="text-4xl font-bold">GodShoe</h1>
<p class="mt-2 text-slate-600">ถ้าคุณชอบรองเท้าถูกและแท้เลือกร้านเรา</p>
<a href="/products"
class="mt-6 inline-block rounded-lg bg-green-600 px-6 py-3 text-white">
ดูสินค้าทั้งหมด
</a>
`
}